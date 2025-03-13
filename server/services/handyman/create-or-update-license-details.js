const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/validate-and-store-license-details');
const remove = require('../../services/space/space-delete-object');

/**
 * Create or update a handyman's license detials.
 * @param {Object} licenseFileDocument - License file document in object format
 * @param {Object} handymanLicenseInfo - Details of the handyman license, including licenseType, licenseNumber, licenseIssuedDate, licenseExpiryDate.
 * @param {Object} handymanId - The ID of the handyman.
 * @returns {Promise<Object>} A message indicating success or failure.
 * @throws {Error} Throws an error if the operation fails.
 */
const createOrUpdateLicenseDetails = async (licenseFileDocument, handymanLicenseInfo, handymanId) => {
  // Initialize database models
  const db = await model.initializeModels();

  // Start a transaction to ensure data consistency
  const transaction = await db.sequelize.transaction();
  try {
    const whereClause = {
      'handyman_id':handymanId
    };

    // Check with license id if it is present
    if (handymanLicenseInfo?.licenseId) whereClause['license_id'] = handymanLicenseInfo.licenseId;

    const existingLicenseDetails =  await db.handymanLicense.findOne({
      'where':whereClause,
      'attributes':['license_number', 'license_type_id', 'license_issued_date', 'license_expiry_date', 'license_file_path']
    });

    if (!handymanLicenseInfo.licenseId){
      // Check if the license already exists for the handyman
      if (existingLicenseDetails) throw {'message':'License already exists for this handyman', 'status':400};

      // Check if the license file is uploaded
      if (!licenseFileDocument) throw {'message':'License proof document is required', 'status':400};
    }

    // Check if the license type is valid for this handyman
    if (handymanLicenseInfo.licenseId && !existingLicenseDetails) throw {'message':'License Details not found', 'status':400};

    // Include the existing license file path if the license file is not uploaded
    if (!licenseFileDocument)handymanLicenseInfo['license_file_path'] = existingLicenseDetails?.license_file_path;

    // Check if any changes are made
    const noChanges = existingLicenseDetails
      && existingLicenseDetails.license_type_id === +handymanLicenseInfo.licenseType
      && existingLicenseDetails.license_number === handymanLicenseInfo.licenseNumber
      && existingLicenseDetails.license_issued_date === handymanLicenseInfo.licenseIssuedDate
      && existingLicenseDetails.license_expiry_date === handymanLicenseInfo.licenseExpiryDate
      && existingLicenseDetails.license_file_path === handymanLicenseInfo.license_file_path;

    if (handymanLicenseInfo?.licenseId && noChanges) throw {'message':'No changes in license detail', 'status':400};

    // Calls the function to validate the license details
    const {licenseIssuedDate, licenseExpiryDate}= await utils.validateLicenseDetails(licenseFileDocument, handymanLicenseInfo, db);
    handymanLicenseInfo['licenseIssuedDate'] = licenseIssuedDate;
    handymanLicenseInfo['licenseExpiryDate'] = licenseExpiryDate;

    // Calls the function to create or update the license details
    const response = await utils.storeHandymanLicenseDetails(licenseFileDocument, handymanLicenseInfo, handymanId, db, transaction);

    // Commit the transaction
    await transaction.commit();

    // Check if the license was updated or created
    if (handymanLicenseInfo.licenseId && response.handymanLicenseDetail){

      // Check if the license file is uploaded
      if (licenseFileDocument){
        // Delete the existing license file from Digital Ocean Space
        try {
          await remove.deleteObjectFromSpace(existingLicenseDetails.license_file_path);
          // eslint-disable-next-line no-console
          console.log(`File ${existingLicenseDetails.license_file_path} is deleted from S3`);
        } catch (deleteError) {
          // eslint-disable-next-line no-console
          console.error('Failed to delete uploaded file:', deleteError);
        }
      }
      return {'message':'License Details updated successfully', 'status':200};
    } else if (response.handymanLicenseDetail)  return {'message':'License Details Added successfully', 'status':200};
    else throw {'message':'Failed to update license details', 'status':400};

  } catch (error) {
    // Rollback the transaction if an error occurs
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error while create or updating handyman license details:', error);
    throw (error);
  }
};

module.exports = {createOrUpdateLicenseDetails};