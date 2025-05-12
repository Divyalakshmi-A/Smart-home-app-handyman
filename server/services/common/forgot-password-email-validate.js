const sendOtp = require('./send-otp');
const model = require('../../models/db-connection');

/**
 * Validate emailId and send otp
 * 
 * @param {string} emailId 
 * @returns {Promise<Object>} - A response object with a success message after Generate the otp.
 * @throws {Error} Throws an error if the operation fails.
 */
const validateEmail = async (email_id) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Check if the email_id is exists in handyman_info collection
    const handymanDetails = await db.handymanInfo.findOne({
      'where':{email_id},
      'attributes':['handyman_id', 'is_verified']
    });  

    /**
     * If the email_id is not exists means it can throw an error
     * otherwise call the generateAndSendOtp method to send otp to the validate email_id.
     */
    if (!handymanDetails) throw {'status':404, 'message':'Email id does not exist'};
    
    // If Authorization header and token are valid, proceed to generate and send OTP
    else {
      // Generate and send OTP to the given email using handyman details and template ID
      const otpResponse = await sendOtp.generateAndSendOTP(email_id, handymanDetails.handyman_id, handymanDetails.is_verified,  process.env.FORGOT_PASSWORD_TEMPLATEID);
      return otpResponse;
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error while validating email and sending OTP:', err);
    throw err;
  }
};

module.exports = {validateEmail};