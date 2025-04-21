const model = require('../../models/db-connection');

/**
 * Logout service for handyman
 * 
 * This function deletes the FCM token for a handyman from the `handymanFcmId` table.
 * Used when a handyman logs out and their push notification token should be removed.
 * 
 * @param {number|string} handyman_id => ID of the handyman
 * @param {string|null} fcm_id => FCM token to be removed (nullable)
 * @returns {Object} response => message indicating successful logout
 */
const logout = async (handyman_id, fcm_id) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();
 
    if (fcm_id) {
    // Check if a record exists with the given handyman_id and fcm_id
      const fcmRecord = await db.handymanFcmId.findOne({
        'where':{
          handyman_id,
          fcm_id
        }
      });
    
      // If no matching record found, throw unauthorized access error
      if (!fcmRecord) throw {'status':401, 'message':'Unauthorized access.Please check your login credentials and try again'};
        
      if (fcmRecord) {
      // Delete the record if it exists
        await db.handymanFcmId.destroy({
          'where':{
            handyman_id,
            fcm_id
          }
        });
      }
    }    

    // Return success message
    return {'message':'You have successfully logged Out'};
  } catch (error) {
    throw error;
  }
};

// Export the logout service function
module.exports = {logout};