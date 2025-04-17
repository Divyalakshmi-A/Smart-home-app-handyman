const model = require('../../models/db-connection');

/**
 * Get admin details from data base from email_id and admin_id
 * 
 * @param {String} admin_id 
 * @param {String} email_id 
 * @returns {Object} admin details or null
 */
const getAdminInfoById = async (admin_id, email_id) => {
  try {

    // Initialize models
    const db = await model.initializeModels();
    
    // Check if admin data exists in the database
    const adminDetails = await db.adminLoginInfo.findOne({
      'where':{
        'admin_id':admin_id,
        'email_id':email_id
      }
    });

    return adminDetails;
  } catch (error) {
    throw error;
  }
};

module.exports = {getAdminInfoById};