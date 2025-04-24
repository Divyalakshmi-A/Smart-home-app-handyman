const dbModel = require('../../models/db-connection');

/**
 * Updates the handyman's password in the database
 * 
 * @param {Integer} handyman_id - ID of the handyman whose password needs to be updated
 * @param {String} hashedPassword - The new hashed password to be stored
 * @returns {Object} - Success message
 * @throws {Object} - Throws an error if any validation fails or a database operation encounters an issue.
 */
const changePasswordInDB = async (handyman_id, hashedPassword) => {
  try {
    // Initialize and retrieve database models
    const db = await dbModel.initializeModels();

    // Update the password field of the handyman record with the given handyman_id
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
    // eslint-disable-next-line no-console
    console.error('Error in changePasswordInDB while updating password:', error);
    throw error;
  }
};

module.exports = {changePasswordInDB};