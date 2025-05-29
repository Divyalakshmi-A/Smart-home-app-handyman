const moment = require('moment');
const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');

/**
 * Stores handyman license details in the database.
 * @param {Object} licenseDocument - The uploaded license document.
 * @param {Object} handymanLicenseInfo - Handyman license details.
 * @param {String} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance.
 * @param {Object} transaction - Transaction instance for atomic operations.
 * @param {Object} existingLicenseDetails - Existing license details for the handyman, if any.
 * @returns {Promise<Object>} - The created handyman record and file path of the uploaded license proof document.
 * @throws {Error} - Throws error if the handyman already exists or if there is a database error.
 */
const storeHandymanLicenseDetails = async (licenseDocument, handymanLicenseInfo, handymanId, db, transaction, existingLicenseDetails) => {
  let filePath = null;
  try {

    if (licenseDocument){

      // Rename file to include handymanId for uniqueness
      licenseDocument.originalname = `${licenseDocument?.originalname.split('.')[0]}-${handymanId}-${moment().format('YYYYMMDD-HHmmss')}.${licenseDocument?.mimetype.split('/')[1]}`;

      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(licenseDocument, 'handyman/documents/licenses');
    }

    // Determine if this is a new license record (i.e., no existing license details)
    const updatedStatus = !existingLicenseDetails;

    /**
     * Create or update handyman license details in the database.
     * Keep the current reviewed_status unchanged during edits to maintain admin review continuity.
     * Set reviewed_status to "Pending" only for new submissions or resubmissions.
     */
    const handymanLicenseDetail = await db.handymanLicense.upsert(
      {
        'license_id':handymanLicenseInfo?.licenseId || null,
        'license_type_id':handymanLicenseInfo?.licenseType,
        'handyman_id':handymanId,
        'license_number':handymanLicenseInfo?.licenseNumber,
        'license_issued_date':handymanLicenseInfo?.licenseIssuedDate,
        'license_expiry_date':handymanLicenseInfo?.licenseExpiryDate,
        'license_file_path':filePath ? filePath : handymanLicenseInfo?.license_file_path,
        'reviewed_status':updatedStatus ? 'Pending': existingLicenseDetails?.reviewed_status
      },
      {transaction}
    );

    return {'handymanLicenseDetail':handymanLicenseDetail, 'filePath':filePath ? filePath : null};

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error);
    if (filePath) {
      try {
        await remove.deleteObjectFromSpace(filePath);
        // eslint-disable-next-line no-console
        console.log(`File ${filePath} is deleted from S3`);
      } catch (deleteError) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', deleteError);
      }
    }
    throw error;
  }
};

/**
 * Validates the handyman's license details, ensuring the license type is valid,
 * the uploaded file is in an allowed format, and the license dates are correct.
 *
 * @async
 * @function validateLicenseDetails
 * @param {Object} licenseDocument - The uploaded license document.
 * @param {Object} handymanLicenseInfo - Handyman license details.
 * @param {Object} db - The database instance for querying license types.
 * @returns {Promise<Object>} Resolves to an object containing licenseIssuedDate and licenseExpiryDate.
 * @throws {Object} Throws an error object with a message and status code if validation fails.
 */
const validateLicenseDetails = async(licenseDocument, handymanLicenseInfo, db) => {
  try {
    // Validate Government ID type
    const isValidLicenseType = await db.licenseType.findOne({'where':{'license_type_id':handymanLicenseInfo?.licenseType}});
    if (!isValidLicenseType) throw {'message':'Invalid License type', 'status':400};

    if (licenseDocument){
    // Validate file format (only PDF allowed)
      const validFileFormats = ['jpg', 'jpeg', 'png', 'pdf'];
      const isValidFileFormat = validFileFormats.includes(licenseDocument.mimetype.split('/')[1]);
      if (!isValidFileFormat) throw {'message':'Upload Image or pdf files', 'status':400};
    }

    // check if the license issued date or expiry date is valid
    if (!moment(handymanLicenseInfo.licenseIssuedDate, 'YYYY-MM-DD', true).isValid()) throw {'message':'Invalid Issued date', 'status':400};
    if (!moment(handymanLicenseInfo.licenseExpiryDate, 'YYYY-MM-DD', true).isValid()) throw {'message':'Invalid Expiry date', 'status':400};

    // Convert license issued date and expiry date to UTC Date object
    const licenseIssuedDate = handymanLicenseInfo.licenseIssuedDate ? moment.utc(handymanLicenseInfo.licenseIssuedDate, 'YYYY-MM-DD').toDate() : null;

    const licenseExpiryDate = handymanLicenseInfo.licenseExpiryDate ? moment.utc(handymanLicenseInfo.licenseExpiryDate, 'YYYY-MM-DD').toDate() : null;

    // Check if the license expiry date is in the past
    if (licenseExpiryDate && moment.utc().isAfter(licenseExpiryDate)) throw {'message':'License has expired', 'status':400};

    // Check if license issued date is valid
    if (licenseIssuedDate && moment.utc().isBefore(licenseIssuedDate)) throw {'message':'License issued date is in the future', 'status':400};

    // Check if license issued date is after expiry date
    if (licenseIssuedDate && licenseExpiryDate && moment.utc(licenseIssuedDate).isAfter(licenseExpiryDate)) throw {'message':'License expiry date is before issued date', 'status':400};

    return {'licenseIssuedDate':licenseIssuedDate, 'licenseExpiryDate':licenseExpiryDate};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error validating license details: ', error);
    throw error;
  }
};

module.exports = {storeHandymanLicenseDetails, validateLicenseDetails};
