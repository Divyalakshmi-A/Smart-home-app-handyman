const ISO6391 = require('iso-639-1');
const states = require('states-us').states;

/**
 * Get specific handyman details including personal info, address info, identity, licenses, 
 * service area, work hours, pricing, certifications, and bank details.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const formatHandymanInfo = (handymanInfo) => {

  /**
   * Retrieves the name of a language given its code
   * @param {string} languageCode - The code of the language to retrieve the name.
   * @returns {string} The name of the language if found, otherwise returns the language code.
   */
  const getLanguageName = (languageCode) => {
    return ISO6391.getName(languageCode) || languageCode;
  };

  /**
   * Retrieves the abbreviation(state_code) of a state based on state name
   * @param {string} stateName - The name of the state to retrieve the state code.
   * @returns {string} The state code of the state if found, otherwise returns null.
   */
  const getStateCode = (stateName) => {
    const statecode = states.find((state) => state.name.toLowerCase().trim() === stateName?.toLowerCase().trim());
    return statecode ? statecode.abbreviation : null;
  };
  
  /** 
   * Formats the handyman details into a structured object.
   * Returns all the details if the handyman's status is 'Approved'.
   * Includes handymanInfo, addressDetails, identityDetails, licenses, services, 'service_areas', language_proficiencies, portfolio,
   * workHours, pricing, bank details, certificates, insurance.
   * If the status is 'pending' shows only handymanInfo, identityDetails, licenses, services,
   * 'service_areas', language_proficiencies.
   */
  const handymanData = {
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
    'addressDetails':{
      'address_id':handymanInfo?.addresses?.address_id || null, 
      'address_line1':handymanInfo?.addresses?.address_line1 || null,
      'address_line2':handymanInfo?.addresses?.address_line2 || null, 
      'state':handymanInfo?.addresses?.state || null,
      'city':handymanInfo?.addresses?.city || null,
      'postal_code':handymanInfo?.addresses?.postal_code || null,
      'country':handymanInfo?.addresses?.country || null,
      'land_mark':handymanInfo?.addresses?.land_mark || null
    },
    'identityDetails':handymanInfo?.identityDetails?.identity_id || handymanInfo?.identityDetails?.identity_number || handymanInfo?.identityDetails?.issued_date || handymanInfo?.identityDetails?.expiry_date || handymanInfo?.identityDetails?.file_path || handymanInfo?.identityDetails?.identityType?.identity_type_id || handymanInfo?.identityDetails?.identityType?.identity_type
      ? { 
        'identity_id':handymanInfo?.identityDetails?.identity_id || null,
        'identity_number':handymanInfo?.identityDetails?.identity_number || null,
        'issued_date':handymanInfo?.identityDetails?.issued_date || null,
        'expiry_date':handymanInfo?.identityDetails?.expiry_date || null,
        'file_path':handymanInfo?.identityDetails?.file_path || null,
        'identity_type_id':handymanInfo?.identityDetails?.identityType?.identity_type_id || null,
        'identity_type':handymanInfo?.identityDetails?.identityType?.identity_type || null
      }
      : null,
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
      'base_charge':service?.handymanPricing?.base_charge || null,
      'base_charge_type':service?.handymanPricing?.base_charge_type || null
    })) || [],
    'service_areas':handymanInfo?.serviceAreas?.map((area) => ({
      'service_area_id':area?.service_area_id || null,
      'city':area?.city || null,
      'state':area?.state || null,
      'state_code':getStateCode(area?.state) || null
    })) || [],
    'language_proficiencies':handymanInfo?.languageProficiencies?.map((language) => ({
      'language_id':language?.handyman_language_id || null,
      'language_code':language?.language || null,
      'language_name':getLanguageName(language?.language) || null
    })) || []
  };

  const formatHandymanInfo = handymanInfo.status === 'Approved' 
    ? {...handymanData, 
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
      'credit_card_details':handymanInfo?.creditCardDetails?.credit_card_id || handymanInfo?.creditCardDetails?.card_id || handymanInfo?.creditCardDetails?.customer_id
        ? {
          'credit_card_id':handymanInfo?.creditCardDetails?.credit_card_id || null,
          'card_id':handymanInfo?.creditCardDetails?.card_id || null,
          'customer_id':handymanInfo?.creditCardDetails?.customer_id || null
        }
        : null,        
      'bankDetails':handymanInfo?.bankDetails?.bankDetail_id || handymanInfo?.bankDetails?.account_holder_name || handymanInfo?.bankDetails?.bank_name || handymanInfo?.bankDetails?.routing_number || handymanInfo?.bankDetails?.account_number || handymanInfo?.bankDetails?.account_type
        ? {
          'bankDetail_id':handymanInfo?.bankDetails?.bankDetail_id || null,
          'account_holder_name':handymanInfo?.bankDetails?.account_holder_name || null,
          'bank_name':handymanInfo?.bankDetails?.bank_name || null,
          'routing_number':handymanInfo?.bankDetails?.routing_number || null,
          'account_number':handymanInfo?.bankDetails?.account_number || null,
          'account_type':handymanInfo?.bankDetails?.account_type || null
        }
        : null,           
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
    : handymanData;

  return formatHandymanInfo;
};

module.exports = {formatHandymanInfo};
