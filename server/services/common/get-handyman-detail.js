const dbModel = require('../../models/db-connection');

/**
 * Get handyman detail from handyman_info table
 * @param {Integer} handyman_id 
 * @returns {Object} Details of the handyman
 */
const getHandymanInfoByHandymanId = async (handyman_id) => {

  try {
    // Calling the Initialized Models
    const db = await dbModel.initializeModels();

    // Creating the database Query to get handyman information
    const handymanDetail = await db.handymanInfo.findOne({'where':{handyman_id}});

    if (!handymanDetail) throw {'message':'Handyman not found', 'status':404};

    return handymanDetail;
  } catch (error) {
    throw error;
  }
};

/**
 * Get handyman detail from handyman_info table
 * @param {Integer} email_id
 * @returns {Object} Details of the handyman
 */
const getHandymanInfoByEmailId = async (email_id) => {

  try {
    // Calling the Initialized Models
    const db = await dbModel.initializeModels();

    email_id = email_id.toLowerCase();

    // Creating the database Query to get handyman information
    const handymanDetail = await db.handymanInfo.findOne({'where':{email_id}});

    if (!handymanDetail) throw {'message':'Handyman not found', 'status':404};

    return handymanDetail;
  } catch (error) {
    throw error;
  }
};

module.exports = {getHandymanInfoByEmailId, getHandymanInfoByHandymanId};