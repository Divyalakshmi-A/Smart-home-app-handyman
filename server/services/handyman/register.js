const common = require('./send-otp');
const identity = require('../../utils/handyman/validate-and-store-document');
const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/validate-and-store-handyman-profile-details');
const address = require('../../utils/handyman/validate-and-store-address-details');
const service = require('../../utils/handyman/validate-and-store-service-provided-by-handyman');
const languagesKnown = require('../../utils/handyman/store-languages-known');
const licenses = require('../../utils/handyman/validate-and-store-license-details');
const serviceArea = require('../../services/handyman/update-preferred-locations');
const remove = require('../../services/space/space-delete-object');
const validate = require('../../utils/handyman/validate-registraiton-input');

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
 * @param {string} handymanInfo.yearsOfExperience - Years of experience in the profession.
 * @param {string} handymanInfo.country - Country of the handyman.
 * @param {Object} handymanInfo.licenseDetails - Handyman's license details.(licenseType, licenseNumber, licenseIssuedDate, licenseExpiryDate),
 * @param {Array<string>} handymanInfo.serviceAreas - List of service areas the handyman prefers.
 * @param {Object} handymanFileDetails - Uploaded files for the registration process.
 * @returns {Object} Response object containing a message and token after successful registration.
 * @throws {Object} Throws an error object if the registration fails.
 */
const register = async (handymanInfo, handymanFileDetails) => {
  // Initialize database models
  const db = await model.initializeModels();

  // Start a transaction to ensure data consistency
  const transaction = await db.sequelize.transaction();

  // initialize an empty array to files to be deleted from S3 in case of failure
  let files = [];
  try {
    // Validate password and confirm password
    if (handymanInfo.password === handymanInfo.confirmPassword) {

      // Calls the function to validate the files uploaded.
      const {idProofDocuments, licenseProofDocuments, profilePicture} = await validate.validateRegistrationInput(handymanInfo, handymanFileDetails);

      // Validate handyman profile details
      await handyman.validateHandymanProfileDetails(handymanInfo, profilePicture?.[0], db);

      // Validate address city and state
      await address.validateAddress(handymanInfo);

      // validate service category
      const validCategoryIds = await service.validateServices(handymanInfo, db);

      // Validate govt Id type
      await identity.validateGovtIdType(handymanInfo, db);

      // Validate govt proof document
      if (idProofDocuments) await identity.validateGovtIdProof(idProofDocuments?.[0]);

      // Validate license details
      if (handymanInfo?.licenseDetails) {
        const {licenseIssuedDate, licenseExpiryDate} = await licenses.validateLicenseDetails(licenseProofDocuments?.[0], handymanInfo.licenseDetails, db);
        handymanInfo.licenseDetails['licenseIssuedDate'] = licenseIssuedDate;
        handymanInfo.licenseDetails['licenseExpiryDate'] = licenseExpiryDate;
      }

      // Store handyman basic details
      const storeHandymanDetailResponse = await handyman.storeHandymanProfileDetails(handymanInfo, profilePicture?.[0], db, transaction);

      const handymanId = storeHandymanDetailResponse?.handymanDetail?.handyman_id;

      // Store handyman profile picture to delete from S3 incase of failure
      files.push(storeHandymanDetailResponse?.filePath);

      // Retrieve verification status to send OTP
      const verificationStatus = storeHandymanDetailResponse?.is_verified;

      // Store handyman address details
      await address.storeAddress(handymanInfo, handymanId, db, transaction);

      // Store services provided by the handyman
      await service.storeProvidingServices(validCategoryIds, handymanId, db, transaction);

      // Store preferred locations of the handyman
      await serviceArea.updatePreferredLocations(handymanId, handymanInfo?.serviceAreas, db, transaction);

      // Store languages known by the handyman
      await languagesKnown.storeLanguagesKnown(handymanInfo, handymanId, db, transaction);

      // Store government ID document
      const storeIdProofResponse = await identity.storeGovernmentIdDocuments(idProofDocuments?.[0], handymanInfo, handymanId, db, transaction);
      // Store handyman id proof document to delete from S3 incase of failure
      files.push(storeIdProofResponse?.filePath);

      if (handymanInfo?.licenseDetails){
        // Store handyman license Details
        const storeLicenseDetails = await licenses.storeHandymanLicenseDetails(licenseProofDocuments?.[0], handymanInfo.licenseDetails, handymanId, db, transaction);
        // Store handyman license proof document to delete from S3 incase of failure
        files.push(storeLicenseDetails?.filePath);
      }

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
    // eslint-disable-next-line no-console
    console.log(error);

    // If file was uploaded but DB storage failed, delete the file from S3
    if (files.length > 0) {
      try {
        await Promise.all(files.map(async(filePath) => {
          await remove.deleteObjectFromSpace(filePath);
          // eslint-disable-next-line no-console
          console.log(`File ${filePath} is deleted from S3`);
        }));

      } catch (deleteError) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', deleteError);
      }
    }
    // Rollback transaction in case of failure
    await transaction.rollback();
    throw error;
  }
};

module.exports = {register};
