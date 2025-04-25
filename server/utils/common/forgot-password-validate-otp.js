const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

/**
 * Validate otp 
 * 
 * @param {string} token  
 * @param {string} handymanEnteredOtp 
 * @returns {Promise<Object>} - A response object with a success message and token.
 * @throws {Error} Throws an error if the operation fails.
 */
const validateOtp = async (token, handymanEnteredOtp) => {
  try {
    // Verify the token and get system-generated-otp and handymanId
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);

    // Compare handyman-entered-otp with system-generated-otp and return response
    if (await bcrypt.compare(handymanEnteredOtp.toString(), decodedData.otp)) {
      const tokenData = {
        'handyman_id':decodedData.handyman_id,
        'email_id':decodedData.email_id,
        'is_OTPVerfied':true
      };
      // Generate JWT token
      const token = jwt.sign(tokenData, process.env.JWT_SECRET);
      return {'message':'OTP verification successfully', 'token':token};
    } else throw {'status':400, 'message':'Please enter the correct OTP.'};
  } catch (error) {
    throw error;
  }
};

module.exports ={validateOtp};