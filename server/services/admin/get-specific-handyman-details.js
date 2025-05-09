const common = require('../stripe/get-credit-card-details');
const utils = require('../../utils/admin/get-specific-handyman-details');

/**
 * Get specific handyman details 
 * 
 * @param {number} handyman_id - ID of the handyman.
 * @param {object} options - Optional parameters to customize the details fetched (e.g., reviews, credit card details).
 * @returns {object} - A structured object containing specific handyman information
 */
const getSpecificHandymanDetails = async (handyman_id, options = {}) => {
  try {
    // The `getSpecificHandymanDetailsQuery` function is called to fetch the complete details of a handyman based on their `handyman_id`, with optional filters via `options`.
    const handymanInfo = await utils.getSpecificHandymanDetailsQuery(handyman_id, options);
    
    // If no handyman record is found, return 404 Not Found
    if (!handymanInfo) throw {'status':404, 'message':'Handyman not found'};

    // Check if the handyman's status is "Approved"
    const isApproved = handymanInfo.status === 'Approved';

    /** 
     * Constructs the formattedHandymanDetails object containing handyman's basic information, 
     * associated addresses, language proficiencies, identity details, services, 
     * service areas, and review history. If no data is available, it returns an empty array or null.
     */
    const formattedHandymanDetails = {
      'PersonalInfo':handymanInfo ? {
        'handyman_id':handymanInfo.handyman_id,
        'first_name':handymanInfo.first_name,
        'last_name':handymanInfo.last_name,
        'email':handymanInfo.email_id,
        'contact_number':handymanInfo.contact_number,
        'alternate_contact_number':handymanInfo.alternate_contact_number,
        'status':handymanInfo.status,
        'profile_picture_path':handymanInfo.profile_picture_path,
        'year_of_experience':handymanInfo.year_of_experience,
        'type':handymanInfo.type,
        'business_name':handymanInfo.business_name,
        'business_type':handymanInfo.business_type,
        'createdAt':handymanInfo.createdAt,
        'updatedAt':handymanInfo.updatedAt
      } : null,
      
      // Ensure 'addresses' is an array; fallback to empty array if it's undefined or not an array
      'address':handymanInfo?.addresses || [],
      'language_Proficiency':handymanInfo?.languageProficiencies || [],
      'identity_Details':handymanInfo?.identityDetails || null,
      'service_Details':handymanInfo?.services
        ? handymanInfo.services.map(service => ({
          'service_id':service.service_id,
          'category_id':service.category_id,
          'is_active':service.is_active
        }))
        : [],
      'service_Area':handymanInfo?.serviceAreas || [],
      'review_History':handymanInfo?.reviewComments || []
    };    

    // Additional fields for Approved Handyman
    if (isApproved) {
      formattedHandymanDetails.work_Hours = handymanInfo.workHours;
      formattedHandymanDetails.certificate_Details = handymanInfo.certificates;
      formattedHandymanDetails.portfolio = handymanInfo.portfolio;
      formattedHandymanDetails.insurance_Details = handymanInfo.insurances;

      // Map through services to extract handymanPricing, then filter out any null or undefined values
      formattedHandymanDetails.pricing = handymanInfo.services?.map(service => service.handymanPricing).filter(Boolean);
      formattedHandymanDetails.work_Preference = handymanInfo.workPreference;
      formattedHandymanDetails.license_Details = handymanInfo.licenses;

      // Fetch stripe credit card details if requested in options
      if (options.includeCreditCard) formattedHandymanDetails.credit_Card_Details = await common.getCreditCardDetails(handyman_id);
    }

    return {'handymanDetails':formattedHandymanDetails};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while getting specific handyman details:', error);
    throw error;
  }
};

module.exports = {getSpecificHandymanDetails};
