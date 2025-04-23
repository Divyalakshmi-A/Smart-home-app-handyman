const dbModel = require('../../models/db-connection');

/**
 * Change handyman's password in DB
 * 
 * @param {Integer} handyman_id 
 * @param {String} hashedPassword 
 * @returns {Promise<Object>} - A response object with a success message.
 * @throws {Error} Throws an error if the operation fails.
 */
const changePasswordInDB = async (handyman_id, hashedPassword) => {
  try {
    
    // Initializes database models and assigns the instance to db.
    const db = await dbModel.initializeModels();

    // Update the new password for the handyman
    await db.handymanInfo.update(
      {'password':hashedPassword},
      {
        'where':{
          handyman_id
        }
      }
    );

    return {'message':'Password updated successfully'};
  } catch (error) {
    throw error;
  }
};

module.exports = {changePasswordInDB};