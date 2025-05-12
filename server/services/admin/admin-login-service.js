const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const utils = require('../../utils/admin/get-admin-login-info');

/**
 * validate admin credentials and generating a JWT token.
 * - Get the Admin information using the provided email ID.
 * - Compare the provided password with the stored hashed password using bcrypt.
 * - If the password is valid, generate a JWT token with admin ID and email ID.
 * - Return a success response with the token.
 * - If the password is invalid, throw an error.
 * 
 * @param {String} email_Id 
 * @param {String} password 
 * @return {Promise<Object>} A response object containing a message and a JWT token if successful.
 * @throws {Error} Throws an error if an unexpected issue occurs during login.
 */
const adminLogin = async (email_Id, password) => {
  try {
    
    // Get admin account information
    const adminInfo = await utils.findOneAdminInfo(email_Id);
    if (!adminInfo) {
      const adminInfoError = new Error('Admin not found, please enter valid email id.');
      adminInfoError.status = 404;
      adminInfoError.name = 'Not Found';
      throw adminInfoError;
    }

    // Check if the password is correct
    const isPasswordValid = await bcrypt.compare(password, adminInfo.password);
    if (!isPasswordValid) {
      const isPasswordValidError = new Error('Invalid password');
      isPasswordValidError.status = 401;
      isPasswordValidError.name = 'Unauthorized';
      throw isPasswordValidError;
    }

    // Generate a JWT token
    const tokenData = {
      'admin_id':adminInfo.admin_id,
      'email_id':email_Id,
      'role':'Admin'
    };
    const token = jwt.sign(tokenData, process.env.JWT_SECRET);

    // Return success response with token
    return {'message':'Successfully logged In.', token};
  } catch (error) {
    throw error;
  }
};

module.exports = {adminLogin};