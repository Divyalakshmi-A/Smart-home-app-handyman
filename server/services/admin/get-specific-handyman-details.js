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
    // Fetch specific handyman details
    const handymanInfo = await utils.getSpecificHandymanDetailsQuery(handyman_id);

    // If handyman is not found throw error 
    if (!handymanInfo) throw {'status':404, 'message':'Handyman not found'};

    // Check if handyman status is 'Approved'
    const isApproved = handymanInfo.status === 'Approved';

    const handymanDetails = {
      'handyman_id':handymanInfo.handyman_id,
      'first_name':handymanInfo.first_name,
      'last_name':handymanInfo.last_name,
      'email_id':handymanInfo.email_id,
      'contact_number':handymanInfo.contact_number,
      'alternate_contact_number':handymanInfo.alternate_contact_number,
      'status':handymanInfo.status,
      'about_me':handymanInfo.about_me,
      'referral_code':handymanInfo.referral_code,
      'profile_picture_path':handymanInfo.profile_picture_path,
      'year_of_experience':handymanInfo.year_of_experience,
      'type':handymanInfo.type,
      'business_name':handymanInfo.business_name,
      'business_type':handymanInfo.business_type,
      'createdAt':handymanInfo.createdAt,
      'updatedAt':handymanInfo.updatedAt,
      'address':handymanInfo.addresses || [],
      'language_proficiencies':handymanInfo.languageproficiencies || [],
      'identity_details':handymanInfo.identitydetails || [],
      'service_Details':handymanInfo?.services
        ? handymanInfo.services.map(service => ({
          'service_id':service.service_id,
          'category_id':service.category_id,
          'is_active':service.is_active,
          'category_name':service.category,
          'file_path':service.file_path
        }))
        : [],
      'service_areas':handymanInfo.serviceareas || [],
      'review_comments':handymanInfo.reviewcomments || []
    };

    // If status is Pending, return only handyman details
    if (!isApproved) return {'handymanDetails':handymanDetails};

    // If status is Approved, return both handyman details and approved handyman details
    const approvedHandymanDetails = {
      ...handymanDetails,
      'work_Hours':handymanInfo.workhours || [],
      'work_Preference':handymanInfo.workpreference || null,
      'certificate_Details':handymanInfo.certificates || [],
      'portfolio_Details':handymanInfo.portfolio || [],
      'insurance_Details':handymanInfo.insurances || [],
      'license_Details':handymanInfo.licenses || [],
      'handyman_pricing':(handymanInfo.services || [])
        .map(service => service.handymanPricing)
        .filter(Boolean),
      'credit_Card_Details':await common.getCreditCardDetails(handyman_id)
    };
    
    return {'handymanDetails':approvedHandymanDetails};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while getting specific handyman details:', error);
    throw error;
  }
};

module.exports = {getSpecificHandymanDetails};