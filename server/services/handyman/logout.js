// Import database model connection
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
    // Initialize database models (e.g., Sequelize models)
    const db = await model.initializeModels();

    // Delete the record matching handyman_id and fcm_id from the database
    await db.handymanFcmId.destroy({
      'where':{
        'handyman_id':handyman_id,
        'fcm_id':fcm_id
      }
    });

    // Return success message
    return {'message':'You have successfully logged Out'};
  } catch (error) {
    throw error;
  }
};

// Export the logout service function
module.exports = {logout};
