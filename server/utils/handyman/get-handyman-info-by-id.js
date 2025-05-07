const model = require('../../models/db-connection');

/**
 * Get specific handyman details including Handyman info, identity, licenses, service, area, work hours, pricing, languages, portfolio, certifications, bank details ,insurances.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const getHandymanInfoById = async (handyman_id) => {
  try {
    const db = await model.initializeModels();
  
    /**
     * Query to retrieve handyman details.
     * 'where': Filters the handyman based on ID, verified status, and active status.
     * 'attributes': Selects specific fields to fetch.
     * 'include': Fetches related data from associated tables.
     * 'as': Aliases are used for proper reference to associated tables.
     */
    const handymanInfo = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id, 'is_verified':true, 'is_active':true},
      'attributes':['first_name', 'last_name', 'email_id', 'password', 'contact_number', 'about_me', 'alternate_contact_number', 'is_verified', 
        'status', 'rejection_comment', 'profile_picture_path', 'year_of_experience', 'about_me',
        'fcm_id', 'type', 'is_background_check', 'business_name', 'business_type', 'referral_code', 'is_active'
      ],
      'include':[
        {
          'model':db.handymanAddress,
          'as':'addresses',
          'attributes':['address_id', 'address_line1', 'address_line2', 'state', 'city', 'postal_code', 'country', 'land_mark']
        },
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
          'attributes':['license_id', 'license_number', 'license_issued_date', 'license_expiry_date', 'license_file_path', 'reviewed_status', 'rejection_comment'],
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
          'where':{'is_active':true},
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
          'attributes':['portfolio_id', 'title', 'description', 'createdAt', 'updatedAt'],
          'separate':true,  
          'order':[['createdAt', 'DESC']],
          'include':[
            {
              'model':db.portfolioMedia,
              'as':'portfolioMedia',
              'attributes':['portfolio_media_id', 'file_path'],
              'required':false
            }
          ],
          'required':false
        },        
        {
          'model':db.handymanWorkHours,
          'as':'workHours',
          'attributes':['work_id', 'handyman_id', 'day_of_week', 'start_time', 'end_time', 'is_available'],
          'required':false
        },
        {
          'model':db.creditCardDetails,
          'as':'creditCardDetails',
          'attributes':['is_available'],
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
          'attributes':['certificate_id', 'certification_number', 'certificate_issued_date', 'certificate_expiry_date',  'certificate_file_path',  'reviewed_status', 'reviewed_status', 'rejection_comment'],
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
          'attributes':['insurance_id', 'policy_number', 'insurance_type_id', 'liability_proof_path', 'issued_date', 'expiry_date', 'is_verified'],
          'required':false
        },
        {
          'model':db.reviewComments,
          'as':'reviewComments',
          'attributes':['review_id', 'comment', 'type', 'resubmitted_at', 'createdAt', 'updatedAt'],
          'required':false
        }
      ]
    });
    return handymanInfo;
  } catch (error) {
    throw error;
  }
};

module.exports = {getHandymanInfoById};
