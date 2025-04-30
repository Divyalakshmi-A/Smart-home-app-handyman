const common = require('../stripe/get-credit-card-details');
const utils = require('../../utils/admin/get-specific-handyman-details');

/**
 * Get specific handyman details 
 * 
 * @param {number} handyman_id - ID of the handyman.
 * @returns {object} - A structured object containing an specific Hanyman information
 */
const getSpecificHandymanDetails = async (handyman_id) => {
  try {

    // The `getSpecificHandymanDetailsQuery` function is called to fetch the complete details of a handyman based on their `handyman_id`.
    const handymanInfo = await utils.getSpecificHandymanDetailsQuery(handyman_id);
    
    // If no handyman record is found, return 404 Not Found response
    if (!handymanInfo) throw {'status':404, 'message':'Handyman not found'};

    // Check if the handyman's status is "Approved"
    const isApproved = handymanInfo.status === 'Approved';

    /** Constructs the response object containing handyman's basic information, 
     * associated addresses, language proficiencies, identity details, services, 
     * service areas, and review history. If no data is available, it returns an empty array or null.
     */
    const response = {
      'basicInfo':handymanInfo ? {
        'handyman_id':handymanInfo.handyman_id,
        'first_name':handymanInfo.first_name,
        'last_name':handymanInfo.last_name,
        'email':handymanInfo.email_id,
        'phone':handymanInfo.contact_number,
        'alternate_phone':handymanInfo.alternate_contact_number,
        'status':handymanInfo.status,
        'profile_picture_path':handymanInfo.profile_picture_path,
        'year_of_experience':handymanInfo.year_of_experience,
        'type':handymanInfo.type,
        ...(handymanInfo.type === 'business' && {
          'business_name':handymanInfo.business_name,
          'business_type':handymanInfo.business_type
        }),
        'createdAt':handymanInfo.createdAt,
        'updatedAt':handymanInfo.updatedAt
      } : null,
      'address':Array.isArray(handymanInfo?.addresses) ? handymanInfo.addresses : [],
      'languageProficiency':Array.isArray(handymanInfo?.languageProficiencies) ? handymanInfo.languageProficiencies : [],
      'identityDetails':handymanInfo?.identityDetails || null,
      'serviceDetails':Array.isArray(handymanInfo?.services)
        ? handymanInfo.services.map(service => ({
          'service_id':service.service_id,
          'category_id':service.category_id,
          'is_active':service.is_active
        }))
        : [],
      'serviceArea':Array.isArray(handymanInfo?.serviceAreas) ? handymanInfo.serviceAreas : [],
      'reviewHistory':Array.isArray(handymanInfo?.reviewComments) ? handymanInfo.reviewComments : []
    };

    // Additional fields for Approved Handyman
    if (isApproved) {
      response.workHours = handymanInfo.workHours;
      response.certificateDetails = handymanInfo.certificates;
      response.portfolio = handymanInfo.portfolio;
      response.insuranceDetails = handymanInfo.insurances;
      response.pricing = handymanInfo.services?.map(service => service.handymanPricing).filter(Boolean);
      response.workPreference = handymanInfo.workPreference;
      response.licenseDetails = handymanInfo.licenses;

      // Fetch stripe credit card details
      const creditCardDetails = await common.getCreditCardDetails(handyman_id);
      response.creditDetails = creditCardDetails;
    }
    
    return {'handymanDetails':response};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching handyman profile:', error);
    throw error;
  }
};

module.exports = {getSpecificHandymanDetails};
