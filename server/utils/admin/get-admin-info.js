const model = require('../../models/db-connection');

/**
 * Get admin information for the database based on the provided email ID.
 * 
 * @param {String} email_Id
 * @returns {Object} of admin information
 * @throws {Error} error object with message and status code
 */
const getAdminInfo = async (email_Id) => {
  try {

    // Initialize database models
    const db = await model.initializeModels();

    // Db query to get admin information based on email ID
    const response = await db.adminLoginInfo.findOne({
      'where':{
        'email_id':email_Id.toLowerCase()
      }
    });
    
    if (!response) throw {'message':'Admin not found, please enter valid email and password', 'status':404};
    else return response;
  } catch (error) {
    throw error;
  }
};

module.exports = {getAdminInfo};