const model = require('../../models/db-connection');

/**
 * Get admin information for the database based on the provided email ID.
 * 
 * @param {String} email_Id
 * @returns {Object} of admin information or null
 */
const findOneAdminInfo = async (email_Id) => {
  try {

    // Initialize database models
    const db = await model.initializeModels();

    // Db query to get admin information based on email ID
    const response = await db.adminLoginInfo.findOne({
      'where':{
        'email_id':email_Id.toLowerCase()
      }
    });
    
    return response;
  } catch (error) {
    throw error;
  }
};

module.exports = {findOneAdminInfo};