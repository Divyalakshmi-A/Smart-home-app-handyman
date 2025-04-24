const handyman = require('../../utils/common/change-password');
const utils = require('../../utils/common/hash-password');
const checkhandyman = require('./get-handyman-detail');

/**
 * Change the handyman's password in DB
 * 
 * @param {Integer} handyman_id 
 * @param {String} newPassword 
 * @param {String} confirmPassword 
 * @returns {Promise<Object>} - A response object with a success message after changing the password in DB
 * @throws {Error} Throws an error if the operation fails.
 */
const changePassword = async (handyman_id, newPassword, confirmPassword) => {
  try {

    // Check whether handyman is available in db
    const handymanInfo = await checkhandyman.getHandymanInfoByHandymanId(handyman_id);
    if (handymanInfo){

      // Check both password are same
      if (newPassword === confirmPassword) {
      
        // Calling this function to Hash the Password before Storing
        const hashedPassword = await utils.hashPassword(newPassword);
  
        // Using this function to change handyman's password in DB
        const passwordUpdateResult = await handyman.changePasswordInDB(handyman_id, hashedPassword);
        
        return passwordUpdateResult;
      } else throw {'message':'Password and confirm password are not same', 'status':400};
    } else throw {'message':'handyman not found', 'status':404};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while changing handyman password:', error);
    throw error;
  }
};

module.exports = {changePassword};