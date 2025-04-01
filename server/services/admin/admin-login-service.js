const utils = require('../../utils/admin/get-admin-info');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

/**
 * Signs in an admin by validating their credentials and generating a JWT token.
 * @param {String} email_id 
 * @param {String} password 
 * @return {String}
 */
const adminLogin = async (email_id, password) => {
  try {
    
    // Get admin account information
    const adminInfo = await utils.getAdminInfo(email_id);

    // Check if the password is correct
    const isPasswordValid = await bcrypt.compare(password, adminInfo.password);
    if (!isPasswordValid) throw {'message':'Invalid password', 'status':401};

    // Generate a JWT token
    const tokenData = {
      'admin_id':adminInfo.admin_id,
      'email_id':email_id
    };
    const token = jwt.sign(tokenData, process.env.JWT_SECRET);

    // Return success response with token
    return {'message':'Successfully logged In.', token};
  } catch (error) {
    throw error;
  }
};

module.exports = {adminLogin};