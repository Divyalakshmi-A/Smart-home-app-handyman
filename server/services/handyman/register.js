const common = require('./send-otp');
const store = require('../../utils/handyman/store-document');
const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/store-handyman-details');
const address = require('../../utils/handyman/store-address-details');
const service = require('../../utils/handyman/store-service-provided-by-handyman');
const languagesKnown = require('../../utils/handyman/store-languages-known');
const licenses = require('../../utils/handyman/store-license-details');

/**
 * Handles the registration process for a handyman.
 * This service ensures data consistency between Saleor and the normal database.
 *
 * @param {Object} handymanInfo - Handyman registration details.
 * @param {string} handymanInfo.firstName - First name of the handyman.
 * @param {string} handymanInfo.lastName - Last name of the handyman.
 * @param {string} handymanInfo.emailId - Email address of the handyman.
 * @param {string} handymanInfo.password - Password for the account.
 * @param {string} handymanInfo.confirmPassword - Confirmation of the password.
 * @param {string} handymanInfo.mobileNumber - Handyman's mobile number.
 * @param {string} handymanInfo.addressLine1 - Address line 1.
 * @param {string} handymanInfo.city - City of residence.
 * @param {string} handymanInfo.state - State of residence.
 * @param {string} handymanInfo.postalCode - Postal code.
 * @param {Array<string>} handymanInfo.providingServices - List of service category IDs the handyman provides.
 * @param {string} handymanInfo.govtIdType - Type of government-issued ID.
 * @param {string} handymanInfo.govtIdNumber - Government-issued ID number.
 * @param {Array<string>} handymanInfo.languagesKnown - List of language IDs the handyman knows.
 * @param {string} handymanInfo.yearOfExperience - Years of experience in the profession.
 * @param {string} handymanInfo.country - Country of the handyman.
 * @param {Object} idProofDocuments - Government ID proof document.
 * @returns {Object} Response object containing a message and token after successful registration.
 * @throws {Object} Throws an error object if the registration fails.
 */
const register = async (handymanInfo, idProofDocuments, licenseProofDocuments) => {
  // Initialize database models
  const db = await model.initializeModels();

  // Start a transaction to ensure data consistency
  const transaction = await db.sequelize.transaction();
  try {
    // Validate password and confirm password
    if (handymanInfo.password === handymanInfo.confirmPassword) {
      // Store handyman basic details
      const storeHandymanDetailResponse = await handyman.storeHandymanDetails(handymanInfo, db, transaction);

      const handymanId = storeHandymanDetailResponse?.handyman_id;

      // Retrieve verification status to send OTP
      const verificationStatus = storeHandymanDetailResponse?.is_verified;

      // Store handyman address details
      await address.storeAddress(handymanInfo, handymanId, db, transaction);

      // Store services provided by the handyman
      await service.storeProvidingServices(handymanInfo, handymanId, db, transaction);

      // Store languages known by the handyman
      await languagesKnown.storeLanguagesKnown(handymanInfo, handymanId, db, transaction);

      // Store government ID document
      await store.storeGovernmentIdDocuments(idProofDocuments, handymanInfo, handymanId, db, transaction);

      // Store handyman license Details
      await licenses.storeHandymanLicenseDetails(licenseProofDocuments, handymanInfo.licenseDetails, handymanId, db, transaction);

      // Send OTP to the handyman's email
      const response = await common.generateAndSendOTP(
        handymanInfo?.emailId,
        handymanId,
        verificationStatus,
        process.env.EMAIL_VERIFICATION_TEMPLATEID
      );

      // Commit the transaction upon successful execution of all steps
      await transaction.commit();
      return response;
    } else {
      // Throw error if passwords do not match
      throw {'message':'Password and confirm password are not the same', 'status':400};
    }
  } catch (error) {
    // Rollback transaction in case of failure
    await transaction.rollback();
    throw error;
  }
};

module.exports = {register};
