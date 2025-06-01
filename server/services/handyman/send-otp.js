const jwt = require('jsonwebtoken');

const mail = require('../mail/send-mail');
const mailContent = require('../mail/mail-content');
const hashOTP = require('../../utils/common/hash-password');

/**
 * Function to generate and send OTP through mail
 * @param {string} email_id - The handyman's email address.
 * @param {string} handyman_id - The handyman's ID.
 * @param {string} is_verified - Indicates whether the user's email is verified.
 * @param {string} templateId - The email template ID for sending the OTP.
 * @returns {object} A response object containing a message and a token.
 */
const generateAndSendOTP = async (email_id, handyman_id, is_verified, templateId) => {
  try {
    // Generate OTP -- numeric 4-digit
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    // Create mail content (from, to, body)
    const OtpMailContent = await mailContent.createOTPMailContent(otp, email_id, templateId);


    // Send the OTP in the mail using the mail service
    const mailResponse = await mail.sendMail(OtpMailContent);

    if (mailResponse) {
      // Hash the OTP for security
      const hashedOTP = await hashOTP.hashPassword(otp);

      // Create a JWT token with the OTP, user ID, email ID, role and verification status
      const tokenData = {handyman_id, is_verified, 'otp':hashedOTP, email_id, 'role':'Handyman'};
      const token = jwt.sign(tokenData, process.env.JWT_SECRET);

      // Return success response with token
      return {'message':'OTP sent successfully', token};
    } else throw {'message':'There is an error in sending the OTP. Please try again.', 'status':500};

  } catch (error) {
    throw error;
  }
};

module.exports = {
  generateAndSendOTP
};
