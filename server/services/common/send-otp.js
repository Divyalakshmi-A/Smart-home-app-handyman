const jwt = require('jsonwebtoken');

const mail = require('../mail/send-mail');
const mailContent = require('../mail/mail-content');
const hashOTP = require('../../utils/common/hash-password');

/**
 * Function to generate and send OTP through mail
 * @param {string} email_id - The handyman's email address.
 * @param {string} handyman_id - The handyman's ID.
 * @param {string} is_verified - Indicates whether the handyman's email is verified.
 * @param {string} templateId - The email template ID for sending the OTP.
 * @param {boolean} isAnsweredTheQuestions - If the handyman attended the preference question it turns false otherwise it turns true
 * @returns {object} A response object containing a message and a token.
 */
const generateAndSendOTP = async (email_id, handyman_id, is_verified, templateId, isAnsweredTheQuestions) => {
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

      // Create a JWT token with the OTP, handyman ID, email ID  and verification status
      const tokenData = {handyman_id, is_verified, 'otp':hashedOTP, email_id, 'is_new_handyman':isAnsweredTheQuestions ? false :true};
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
