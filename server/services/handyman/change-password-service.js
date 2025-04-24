const utils = require('../../utils/common/change-password');
const bcrypt = require('../../utils/common/hash-password');

/**
 * Service to handle password change logic for a handyman.
 * Validates old password, compares with database value, checks new & confirm password match,
 * hashes the new password, and updates it in the database.
 * 
 * @param {String} oldPassword - The current password entered by the handyman
 * @param {String} newPassword - The new password the handyman wants to set
 * @param {String} confirmPassword - The confirmation of the new password
 * @param {String} dbPassword - The current hashed password stored in the database
 * @param {Number} handymanId - ID of the handyman whose password is to be changed
 * @returns {Promise<Object>} - A response object with a success message and status.
 * @throws {Object} - Throws an error if any validation fails or a database operation encounters an issue.
 */
const changePasswordService = async (oldPassword, newPassword, confirmPassword, dbPassword, handymanId) => {
  try {
    // Compare the provided old password with the hashed password in the DB
    const isPasswordMatch = await bcrypt.comparePassword(oldPassword, dbPassword);

    // Ensure the new password is different from the old password
    if (newPassword !== oldPassword) {

      // Check if new password and confirm password match
      if (newPassword === confirmPassword) {

        // Proceed only if the old password entered matches the stored password
        if (isPasswordMatch) {

          // Hash the new password before storing it
          const hashedPassword = await bcrypt.hashPassword(newPassword);

          // Update the password in the database
          const response = await utils.changePasswordInDB(handymanId, hashedPassword);

          return response;
        } else throw {'status':401, 'message':'Enter the correct old password'};
      } else throw {'status':401, 'message':'New password and confirm password should be same'};
    } else 
      throw {'status':401, 'message':'New password cannot be the same as the old password'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while changing  handyman password:', error);
    throw error;
  }
};

module.exports = {changePasswordService};