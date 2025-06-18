const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const model = require('../../models/db-connection');
const sendOtp = require('./send-otp');

/**
 * Logs in a handyman by validating their credentials and generating a JWT token.
 *
 * @async
 * @function login
 * @param {string} email_id - The handyman's email address (case-insensitive).
 * @param {string} password - The handyman's plaintext password.
 * @param {string|null} [fcm_id=null] - (Optional) Firebase Cloud Messaging token for push notifications.
 * @returns {Promise<Object>} A response object containing a message and a JWT token if successful, or an error message.
 * @throws {Error} Throws an error if an unexpected issue occurs during login.
 */
const login = async (email_id, password, fcm_id=null) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Convert email_id to lowercase
    email_id = email_id.toLowerCase();

    // Find the user by email (case-insensitive)
    const handymanDetails = await db.handymanInfo.findOne({
      'where':{
        'email_id':email_id,
        'is_active':true
      }
    });

    // Return if the handymanInfo is not found
    if (!handymanDetails) throw {'message':'Handyman not found. Please enter a registered email Id.', 'status':404};

    // Verify the provided password matches the stored hashed password
    const isPasswordValid = await bcrypt.compare(password, handymanDetails?.password);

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

    /** 
     * Check if the fcm_id already exists for the given handyman in the handymanFcmId table.
     * This ensures that we don't insert a duplicate fcm_id for the handyman.
     * Searching by handyman_id to ensure it's for the correct handyman.
     * Searching by fcm_id to make sure the same token isn't inserted multiple times.
     */
    if (fcm_id) {
      const existing = await db.handymanFcmId.findOne({
        'where':{
          'handyman_id':handymanDetails.handyman_id,
          'fcm_id':fcm_id 
        }
      });
    
      /**
       * If no existing fcm_id is found for the handyman, create a new entry in the handymanFcmId table.
       * This is done to allow multiple devices to be registered with the same handyman.
       * The handyman_id to associate with the new fcm_id.
       * The fcm_id that needs to be associated with the handyman.
       */
      if (!existing) {
        await db.handymanFcmId.create({
          'handyman_id':handymanDetails.handyman_id, 
          'fcm_id':fcm_id 
        });
      }
    }   

    // Prepare data for token generation
    const tokenData = {
      'handyman_id':handymanDetails.handyman_id,
      'email_id':email_id,
      'is_verified':handymanDetails.is_verified,
      'role':'Handyman'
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
