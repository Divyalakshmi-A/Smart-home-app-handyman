const model = require('../../models/db-connection');

/**
 * Get handyman details from data base from email_id and handyman_id
 * 
 * @param {String} handyman_id 
 * @param {String} email_id 
 * @returns {Object} handyman details or null
 */
const getHandymanInfoById = async (handyman_id, email_id) => {
  try {

    // Initialize db models
    const db = await model.initializeModels();
    
    // Check if handyman data exists in the database
    const handymanDetails = await db.handymanInfo.findOne({
      'where':{
        'handyman_id':handyman_id,
        'email_id':email_id,
        'is_active':true
      }
    });

    return handymanDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getHandymanInfoById};