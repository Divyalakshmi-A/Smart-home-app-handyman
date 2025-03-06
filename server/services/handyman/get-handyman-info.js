const {getHandymanInfoById} = require('../../utils/handyman/get-handyman-info-by-id');
const {formatHandymanInfo} = require('../../utils/handyman/formats-handyman-info');

/**
 * Get specific handyman details including personal info, address info, identity, licenses, 
 * service area, work hours, portfolio, pricing, certifications, bank details , insurance.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const getHandymanInfo = async (handyman_id) => {
  try {

    // Fetch handyman information by ID
    const handymanInfo = await getHandymanInfoById(handyman_id);

    if (!handymanInfo) throw {'status':400, 'message':'Handyman not found'};

    const formattedHandymanInfo = formatHandymanInfo(handymanInfo);

    return formattedHandymanInfo;
  } catch (error) {
    throw error;
  }
};

module.exports = {getHandymanInfo};
   