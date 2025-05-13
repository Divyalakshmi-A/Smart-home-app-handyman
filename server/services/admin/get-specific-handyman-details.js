const common = require('../stripe/get-credit-card-details');
const utils = require('../../utils/admin/get-specific-handyman-details');

/**
 * Get specific handyman details 
 * 
 * @param {number} handyman_id - ID of the handyman.
 * @returns {object} - Filtered handyman info based on approval status.
 */
const getSpecificHandymanDetails = async (handyman_id) => {
  try {
    const handymanInfo = await utils.getSpecificHandymanDetailsQuery(handyman_id);

    
    if (!handymanInfo) {
      throw {'status':404, 'message':'Handyman not found'};
    }

    const isApproved = handymanInfo.status === 'Approved';

    if (!isApproved) {
      // If not approved, return only minimal or raw data
      return {'handymanDetails':handymanInfo};
    }

    // If approved, include only cleaned & required fields
    const formattedHandymanDetails = {
      'handyman_id':handymanInfo.handyman_id,
      'first_name':handymanInfo.first_name,
      'last_name':handymanInfo.last_name,
      'email_id':handymanInfo.email_id,
      'contact_number':handymanInfo.contact_number,
      'alternate_contact_number':handymanInfo.alternate_contact_number,
      'status':handymanInfo.status,
      'profile_picture_path':handymanInfo.profile_picture_path,
      'year_of_experience':handymanInfo.year_of_experience,
      'type':handymanInfo.type,
      'business_name':handymanInfo.business_name,
      'business_type':handymanInfo.business_type,
      'createdAt':handymanInfo.createdAt,
      'updatedAt':handymanInfo.updatedAt,
      'addresses':handymanInfo.addresses || [],
      'languageproficiencies':handymanInfo.languageproficiencies || [],
      'identitydetails':handymanInfo.identitydetails || [],
      'serviceareas':handymanInfo.serviceareas || [],
      'services':handymanInfo.services || [],
      'reviewcomments':handymanInfo.reviewcomments || [],
      'work_Hours':handymanInfo.workHours || [],
      'work_Preference':handymanInfo.workPreference || null,
      'certificate_Details':handymanInfo.certificates || [],
      'portfolio':handymanInfo.portfolio || [],
      'insurance_Details':handymanInfo.insurances || [],
      'license_Details':handymanInfo.licenses || [],
      'pricing':(handymanInfo.services || [])
        .map(service => service.handymanPricing)
        .filter(Boolean),
      'credit_Card_Details':await common.getCreditCardDetails(handyman_id)
    };

    return {'handymanDetails':formattedHandymanDetails};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while getting specific handyman details:', error);
    throw error;
  }
};

module.exports = {getSpecificHandymanDetails};
