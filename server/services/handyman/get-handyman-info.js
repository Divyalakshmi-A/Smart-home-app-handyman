const handyman = require('../../utils/handyman/get-handyman-info-by-id');

/**
 * Get specific handyman details including personal info, address info, identity, licenses, 
 * service area, work hours, portfolio, pricing, certifications, bank details , insurance.
 * @param {object} handyman_info - Handyman info contains the handyman details in handyman info.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const getHandymanInfo = async (handyman_info) => {
  try {
    // Fetch the handyman_id and status from handyman_info.
    const handyman_id = handyman_info.handyman_id;
    const status = handyman_info.status;

    let response;

    if (status==='Approved'){
      response = await handyman.getApprovedHandymanDetails(handyman_id);
      if (!response) throw {'status':400, 'message':'Handyman not found'};
    } else {
      response = await handyman.getHandymanDetails(handyman_id);
      if (!response) throw {'status':400, 'message':'Handyman not found'};
    }
  
    return response;
  } catch (error) {
    throw error;
  }
};

module.exports = {getHandymanInfo};