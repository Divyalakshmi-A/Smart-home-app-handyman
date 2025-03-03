const model = require('../../models/db-connection');

/**
 * Get specific handyman details including personal info, identity, licenses, service area, work hours, pricing, certifications, and bank details.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */

const getHandymanInfo = async (handyman_id) => {
  try {
    const db = await model.initializeModels();
    /**
     * Query to retrieve handyman details.
     * 'where': Filters the handyman based on ID, verified status, and active status.
     * 'attributes': Selects specific fields to fetch.
     * 'include': Fetches related data from associated tables.
     * 'as': Aliases are used for proper reference to associated tables.
     * The result is formatted into a structured object.
     * The handyman details include identity verification, licenses, work experience, service areas, work hours, pricing, and bank details.
     */

    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id, 'is_verified':true, 'is_active':true},
      'attributes':['first_name', 'last_name', 'email_id', 'password', 'contact_number', 'about_me', 'alternate_contact_number', 'is_verified', 
        'status', 'comment', 'profile_picture_path', 'year_of_experience', 'about_me',
        'fcm_id', 'type', 'is_background_check', 'business_name', 'business_type', 'referral_code', 'is_active'
      ],
      'include':[
        {
          'model':db.handymanIdentity,
          'as':'identityDetails',
          'attributes':['identity_id', 'identity_number', 'issued_date', 'expiry_date',  'file_path'],
          'include':[
            {
              'model':db.identityType,
              'as':'identityType',
              'attributes':['identity_type_id', 'identity_type'],
              'required':false
            }
          ] 
        },
        {
          'model':db.handymanLicense,
          'as':'licenses',
          'attributes':['license_id', 'license_number', 'license_issued_date', 'license_expiry_date', 'license_file_path',  'is_verified', 'comment'],
          'include':[
            {
              'model':db.licenseType,
              'as':'licenseType',
              'attributes':['license_type_id', 'license_type'],
              'required':false
            }
          ]
        },
        {
          'model':db.handymanServices,
          'as':'services',
          'attributes':['service_id', 'handyman_id', 'is_active'],
          'include':[
            {
              'model':db.serviceCategory,
              'as':'serviceCategory',
              'attributes':['category_id', 'category', 'file_path'],
              'required':false
            },
            {
              'model':db.handymanPricing,
              'as':'handymanPricing',
              'attributes':['price_id', 'base_charge', 'base_charge_type'],
              'required':false
            }
          ]
        },
        {
          'model':db.handymanServiceArea,
          'as':'serviceAreas',
          'attributes':['service_area_id', 'state', 'city'],
          'required':false
        },
        {
          'model':db.handymanLanguage,
          'as':'languageProficiencies',
          'attributes':['handyman_language_id', 'language'],
          'required':false
        },
        {
          'model':db.handymanPortfolio,
          'as':'portfolio',
          'attributes':['portfolio_id', 'title', 'description', 'file_path'],
          'required':false

        },
        {
          'model':db.handymanWorkHours,
          'as':'workHours',
          'attributes':['work_id', 'handyman_id', 'day_of_week', 'start_time', 'end_time', 'is_available'],
          'required':false
        },
        {
          'model':db.handymanWorkPreference,
          'as':'workPreference',
          'attributes':['work_preference_id', 'same_hours_every_day', 'same_hours_week_days', 'emergency_availability'],
          'required':false
        },
        {
          'model':db.creditCardDetails,
          'as':'creditCardDetails',
          'attributes':['credit_card_id', 'name_on_card', 'card_number', 'expiry_date',  'billing_zip_code', 'security_code', 'card_type'],
          'required':false
        },
        {
          'model':db.handymanBankDetails,
          'as':'bankDetails',
          'attributes':['bankDetail_id', 'account_holder_name', 'bank_name', 'routing_number', 'account_number', 'account_type'],
          'required':false
        },
        {
          'model':db.handymanCertificate,
          'as':'certificates',
          'attributes':['certificate_id', 'certification_number', 'certificate_issued_date', 'certificate_expiry_date',  'certificate_file_path',  'is_verified', 'comment'],
          'include':[
            {
              'model':db.certificationType,
              'as':'certificationType',
              'attributes':['certification_type_id', 'certification_type'],
              'required':false
            }
          ]
        },
        {
          'model':db.handymanInsurance,
          'as':'insurances',
          'attributes':['insurance_id', 'insurance_provider', 'policy_number', 'insurance_type_id', 'liability_proof_path', 'issued_date', 'expiry_date', 'is_verified'],
          'required':false
        }
      ]
    });

    // Throw an error if handyman is not found
    if (!handymanInfo) throw {'status':400, 'message':'Handyman not found'};
    /**
     * Formats the handyman details into a structured object.
     * Only returns details if the handyman's status is 'Approved'.
     * Includes handymanInfo, identityDetails,licenses,  services, 'service_areas',language_proficiencies,portfolio, work hours, pricing,bankdetils ,certificates ,insurance.
     * if the status is 'pending' shows only an  handymanInfo, identityDetails, licenses,  services, 'service_areas',language_proficiencies, .
     */

    const formatHandymanInfo = (handymanInfo) => {
      return {
        ...(handymanInfo?.status === 'Approved'
          ? {
            'handyman_info':{
              'first_name':handymanInfo?.first_name || null,
              'last_name':handymanInfo?.last_name || null,
              'email_id':handymanInfo?.email_id || null,
              'comment':handymanInfo?.comment || null,
              'contact_number':handymanInfo?.contact_number || null,
              'alternate_contact_number':handymanInfo?.alternate_contact_number || null,
              'profile_picture_path':handymanInfo?.profile_picture_path || null,
              'year_of_experience':handymanInfo?.year_of_experience || null,
              'about_me':handymanInfo?.about_me || null,
              'status':handymanInfo?.status || null,
              'business_name':handymanInfo?.business_name || null,
              'business_type':handymanInfo?.business_type || null,
              'referral_code':handymanInfo?.referral_code || null,
              'type':handymanInfo?.type || null
            },
            'identityDetails':{ 
              'identity_id':handymanInfo?.identityDetails?.identity_id || null,
              'identity_number':handymanInfo?.identityDetails?.identity_number || null,
              'issued_date':handymanInfo?.identityDetails?.issued_date || null,
              'expiry_date':handymanInfo?.identityDetails?.expiry_date || null,
              'file_path':handymanInfo?.identityDetails?.file_path || null,
              'identity_type_id':handymanInfo?.identityDetails?.identityType?.identity_type_id || null,
              'identity_type':handymanInfo?.identityDetails?.identityType?.identity_type || null
            },
            'licenses':handymanInfo?.licenses?.map((license) => ({
              'license_id':license?.license_id || null,
              'license_number':license?.license_number || null,
              'license_issued_date':license?.license_issued_date || null,
              'license_expiry_date':license?.license_expiry_date || null,
              'license_file_path':license?.license_file_path || null,
              'is_verified':license?.is_verified || false,
              'comment':license?.comment || null,
              'license_type_id':license?.licenseType ? license.licenseType.license_type_id : null,
              'license_type':license?.licenseType?.license_type || null
            })) || [],
            'services':handymanInfo?.services?.map((service) => ({
              'service_id':service?.service_id || null, 
              'is_active':service?.is_active || false,
              'category_id':service?.serviceCategory?.category_id || null,
              'category':service?.serviceCategory?.category || null,
              'file_path':service?.serviceCategory?.file_path || null,
              'price_id':service?.handymanPricing?.price_id || null,
              'base_charge':service?.handymanPricing?.base_charges || null,
              'base_charge_type':service?.handymanPricing?.base_charge_type || null
            })) || [],
            'service_areas':handymanInfo?.serviceAreas?.map((area) => ({
              'service_area_id':area?.service_area_id || null,
              'city':area?.city || null,
              'state':area?.state || null
            })) || [],
            'language_proficiencies':handymanInfo?.languageProficiencies?.map((language) => ({
              'language_id':language?.handyman_language_id || null,
              'language':language?.language || null
            })) || [],
            'portfolio':handymanInfo?.portfolio?.map((portfolio) => ({
              'portfolio_id':portfolio?.portfolio_id || null,
              'title':portfolio?.title || null,
              'description':portfolio?.description || null,
              'file_path':portfolio?.file_path || null
            })) || [],
            'work_hours':handymanInfo?.workHours?.map((work) => ({
              'work_id':work?.work_id || null,
              'handyman_id':work?.handyman_id || null,
              'day_of_week':work?.day_of_week || null,
              'start_time':work?.start_time || null,
              'end_time':work?.end_time || null,
              'is_available':work?.is_available || false
            })) || [],
            'work_preference':{
              'work_preference_id':handymanInfo?.workPreference?.work_preference_id || null,
              'same_hours_every_day':handymanInfo?.workPreference?.same_hours_every_day || false,
              'same_hours_week_days':handymanInfo?.workPreference?.same_hours_week_days || false,
              'emergency_availability':handymanInfo?.workPreference?.emergency_availability || false
            },
            'credit_card_details':{
              'credit_card_id':handymanInfo?.creditCardDetails?.credit_card_id || null,
              'name_on_card':handymanInfo?.creditCardDetails?.name_on_card || null,
              'card_number':handymanInfo?.creditCardDetails?.card_number || null,
              'expiry_date':handymanInfo?.creditCardDetails?.expiry_date || null,
              'billing_zip_code':handymanInfo?.creditCardDetails?.billing_zip_code || null,
              'security_code':handymanInfo?.creditCardDetails?.security_code || null,
              'card_type':handymanInfo?.creditCardDetails?.card_type || null  
            },        
            'bankDetails':{
              'bankDetail_id':handymanInfo?.bankDetails?.bankDetail_id || null,
              'account_holder_name':handymanInfo?.bankDetails?.account_holder_name || null,
              'bank_name':handymanInfo?.bankDetails?.bank_name || null,
              'routing_number':handymanInfo?.bankDetails?.routing_number || null,
              'account_number':handymanInfo?.bankDetails?.account_number || null,
              'account_type':handymanInfo?.bankDetails?.account_type || null
            },           
            'certificates':handymanInfo?.certificates?.map((cert) => ({
              'certificate_id':cert?.certificate_id || null,
              'certification_number':cert?.certification_number || null,
              'certificate_issued_date':cert?.certificate_issued_date || null,
              'certificate_expiry_date':cert?.certificate_expiry_date || null,
              'certificate_file_path':cert?.certificate_file_path || null,
              'is_verified':cert?.is_verified || false,
              'comment':cert?.comment || null,
              'certification_type_id':cert?.certificationType?.certification_type_id || null,
              'certification_type':cert?.certificationType?.certification_type || null
            })) || [],
            'insurance':handymanInfo?.insurances?.map((insurance) => ({
              'insurance_id':insurance?.insurance_id || null,
              'insurance_provider':insurance?.insurance_provider || null,
              'policy_number':insurance?.policy_number || null,
              'insurance_type_id':insurance?.insurance_type_id || null,
              'insurance_type':insurance?.insuranceType?.insurance_type || null,
              'liability_proof_path':insurance?.liability_proof_path || null,
              'issued_date':insurance?.issued_date || null,
              'expiry_date':insurance?.expiry_date || null,
              'is_verified':insurance?.is_verified || false,
              'comment':insurance?.comment || null
            })) || []
          }
          : {
            'handyman_info':{
              'first_name':handymanInfo?.first_name || null,
              'last_name':handymanInfo?.last_name || null,
              'email_id':handymanInfo?.email_id || null,
              'password':handymanInfo?.password || null,
              'comment':handymanInfo?.comment || null,
              'contact_number':handymanInfo?.contact_number || null,
              'alternate_contact_number':handymanInfo?.alternate_contact_number || null,
              'profile_picture_path':handymanInfo?.profile_picture_path || null,
              'year_of_experience':handymanInfo?.year_of_experience || null,
              'about_me':handymanInfo?.about_me || null,
              'status':handymanInfo?.status || null,
              'is_verified':handymanInfo?.is_verified || false,
              'is_background_check':handymanInfo?.is_background_check || false,
              'business_name':handymanInfo?.business_name || null,
              'business_type':handymanInfo?.business_type || null,
              'referral_code':handymanInfo?.referral_code || null,
              'fcm_id':handymanInfo?.fcm_id || null,
              'type':handymanInfo?.type || null,
              'is_active':handymanInfo?.is_active || false
            },
            'identityDetails':{ 
              'identity_id':handymanInfo?.identityDetails.identity_id || null,
              'identity_number':handymanInfo?.identityDetails.identity_number || null,
              'issued_date':handymanInfo?.identityDetails.issued_date || null,
              'expiry_date':handymanInfo?.identityDetails.expiry_date || null,
              'file_path':handymanInfo?.identityDetails.file_path || null,
              'identity_type_id':handymanInfo?.identityDetails?.identityType?.identity_type_id || null,
              'identity_type':handymanInfo?.identityDetails?.identityType?.identity_type || null
            },
            'licenses':handymanInfo?.licenses?.map((license) => ({
              'license_id':license?.license_id || null,
              'license_number':license?.license_number || null,
              'license_issued_date':license?.license_issued_date || null,
              'license_expiry_date':license?.license_expiry_date || null,
              'license_file_path':license?.license_file_path || null,
              'is_verified':license?.is_verified || false,
              'comment':license?.comment || null,
              'license_type_id':license?.licenseType ? license.licenseType.license_type_id : null,
              'license_type':license?.licenseType?.license_type || null
            })) || [],
            'services':handymanInfo?.services?.map((service) => ({
              'service_id':service?.service_id || null, 
              'is_active':service?.is_active || false,
              'category_id':service?.serviceCategory?.category_id || null,
              'category':service?.serviceCategory?.category || null,
              'file_path':service?.serviceCategory?.file_path || null
            })) || [],
            'service_pricing':{
              'price_id':handymanInfo?.price_id || null,
              'base_charge':handymanInfo?.base_charges || null  
            },
            'service_areas':handymanInfo?.serviceAreas?.map((area) => ({
              'service_area_id':area?.service_area_id || null,
              'city':area?.city || null,
              'state':area?.state || null
            })) || [],
            'language_proficiencies':handymanInfo?.languageProficiencies?.map((language) => ({
              'language_id':language?.handyman_language_id || null,
              'language':language?.language || null
            })) || []        
          }
        )
      };        
    };
    return formatHandymanInfo(handymanInfo);                     
  } catch (error) {
    throw error;
  }
};
    
module.exports = {getHandymanInfo};