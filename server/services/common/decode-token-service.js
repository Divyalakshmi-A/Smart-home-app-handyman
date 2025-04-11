const decodeTokenUtils = require('../../utils/common/decode-token');
const adminInfo = require('../../utils/admin/get-admin-info-by-id');

/**
 * Verify the JWT token and check the database based on role to verify the end user.
 * - Decode the token
 * - Check if the token is valid
 * - Case 1 - Admin - Check if the admin exists in the database
 * - default - Unauthorized access
 * 
 * @param {Object} headers 
 * @returns {Object} decoded token data
 */
const decodeTokenService = (headers) => {
  try {
    
    // Decode the token
    const decodedToken = decodeTokenUtils.decodeToken(headers);
    if (!decodedToken) {
      const tokenError = new Error('Token decoding failed');
      tokenError.status = 401;
      tokenError.name = 'TokenDecodingFailed';
      throw tokenError;
    }

    // Switch case to check the role of the end user
    // and verify their data existence in the database
    switch (decodedToken.role) {
    case 'Admin':

      // Check if the admin exists in the database
      const adminData = adminInfo.getAdminInfoById(decodedToken?.email_id, decodedToken?.admin_id);
      if (!adminData) {
        const adminDataError = new Error('Unauthorized access');
        adminDataError.status = 403;
        adminDataError.name = 'Forbidden';
        throw adminDataError;
      }
      return {
        'message':'Verification successful',
        'isValid':true,
        'role':decodedToken?.role
      };
    default:

      // Throwing error if the no role is found in the token
      const adminDataError = new Error('Unauthorized access');
      adminDataError.status = 403;
      adminDataError.name = 'Forbidden';
      throw adminDataError;
    }

  } catch (error) {
    throw error;
  }
};

module.exports = {decodeTokenService};