
const common = require('./send-otp');
const store = require('../../utils/handyman/store-document');
const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/store-handyman-details')
/**
 * This service is used to Maintain registration between both Saleor and Normal Db
 * @param {String} firstName
 * @param {String} lastName
 * @param {String} email
 * @param {String} hashedPassword
 * @returns {Object} Message and token after registration
 */
const register = async (handymanInfo, handymanfileDetails) => {
  // Initialize database models
  const db = await model.initializeModels();
  // Start a transaction
  const transaction = await db.sequelize.transaction();
  try {
    if (handymanInfo.password === handymanInfo.confirmPassword) {

      console.log(handymanfileDetails);

      const storeHandymanDetailResponse = await handyman.storeHandymanDetails(handymanInfo, db, transaction);
      console.log(storeHandymanDetailResponse, 23443);


      // const storeDocumentResponse = await store.storeGovernmentIdDocuments(handymanfileDetails, db, transaction);

      // if (saleorId) {

      //   // Function to Register User Data in User info table
      //   const registerationResponse = await user.registerUserInDB(firstName, lastName, email, hashedPassword, saleorId );

      //   // Retrieve the needed details to send otp
      //   const user_id = registerationResponse?.user_id;
      //   const userVerificationStatus = registerationResponse?.is_verified;

      //   // Sent OTP to email
      //   const response = await common.generateAndSendOTP(email, user_id, userVerificationStatus, process.env.EMAIL_VERIFICATION_TEMPLATEID);
      //   return response;

      // } else return {message, status};

    } else throw {'message':'Password and confirm password are not same', 'status':400};
  } catch (error) {
    // Throwing error
    throw error;
  }

};

module.exports = {register};