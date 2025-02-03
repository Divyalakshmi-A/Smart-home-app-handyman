const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const model = require('../../models/db-connection');
const sendOtp = require('./send-otp');

/**
 * Logs in a user by validating their credentials and generating a JWT token.
 *
 * @async
 * @function login
 * @param {string} email_id - The handyman's email address (case-insensitive).
 * @param {string} password - The handyman's plaintext password.
 * @returns {Promise<Object>} A response object containing a message and a JWT token if successful, or an error message.
 * @throws {Error} Throws an error if an unexpected issue occurs during login.
 */
const login = async (email_id, password) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Convert email_id to lowercase
    email_id = email_id.toLowerCase();

    // Find the user by email (case-insensitive)
    const handymanDetails = await db.handymanInfo.findOne({
      'where':{
        'email_id':email_id
      }
    });

    // Return if the user is not found
    if (!handymanDetails) throw {'message':'Handyman not found. Please enter a registered email Id.', 'status':404};

    console.log(handymanDetails,32);
    console.log(password,32);

    // Verify the provided password matches the stored hashed password
    const isPasswordValid = await bcrypt.compare(password, handymanDetails?.password);

    console.log(isPasswordValid);

    if (!isPasswordValid) throw {'message':'Invalid password', 'status':401};

    // Handle logic for unverified emails
    if (!handymanDetails.is_verified) {
      // Generate and send OTP to user's email for verification
      const otpResponse = await sendOtp.generateAndSendOTP(
        email_id,
        handymanDetails.handyman_id,
        handymanDetails.is_verified,
        process.env.EMAIL_VERIFICATION_TEMPLATEID
      );

      // Return OTP response if email is not verified
      return otpResponse;
    }


    // Prepare data for token generation
    const tokenData = {
      'user_id':handymanDetails.user_id,
      'email_id':email_id,
      'is_verified':handymanDetails.is_verified,
    };

    // Generate JWT token
    const token = jwt.sign(tokenData, process.env.JWT_SECRET);

    // Return success response with token
    return {'message':'You have successfully logged in.', token};

  } catch (error) {
    throw error;
  }
};

module.exports = {
  login
};
