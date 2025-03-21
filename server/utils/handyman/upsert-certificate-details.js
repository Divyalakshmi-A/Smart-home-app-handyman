const space = require('../../services/space/space-put-object');
const moment = require('moment');

/**
 * Validates the file format and uploads the file to Digital Ocean.
 * @param {string} file - The file to be uploaded.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {string} The file path of the uploaded file path in the Digital Ocean.
 * @throws {Object} Throws an error if the file format is invalid or the database update fails.
 */
const storeFileInSpace = async (file, handyman_id) => {
  try {
    // Check if the file type is valid
    const validFileFormats = ['pdf', 'jpg', 'png', 'jpeg'];
    const fileExtension = file.mimetype.split('/')[1];

    // Throw error if file type is invalid
    if (!validFileFormats.includes(fileExtension)) throw {'status':400, 'message':'Only PDF, JPG, PNG, and JPEG files are allowed.'};

    // Rename the file for uniqueness
    file.originalname = `${file?.originalname.split('.')[0]}-${handyman_id}-${moment().format('YYYYMMDD-HHmmss')}.${fileExtension}`;

    // Upload new file in Digital Ocean
    filePath = await space.putObjectInSpace(file, 'handyman/documents/certificates');

    if (!filePath) throw {'status':400, 'message':'Failed to upload file'};
    
    // Return file path
    return {filePath};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(`Error uploading file to Digital Ocean: ${error}`);    
    throw error;
  }
};

/**
 * Checks if the issued date and expiry date are valid
 * @param {string} issuedDate - The issued date of the certificate. 
 * @param {string} expiryDate - The expiry date of the certificate.
 * @returns {boolean} - Returns true if the issued date and expiry date are valid.
 * @throws {Error} - Throws an error if the issued date or expiry date is invalid. 
 */
const dateValidation = async (issuedDate, expiryDate) => {
  try {
    // check if the issued date or expiry date is valid
    if (!moment(issuedDate, 'YYYY-MM-DD', true).isValid()) throw new Error('Invalid Issued Date.');
    if (!moment(expiryDate, 'YYYY-MM-DD', true).isValid()) throw new Error('Invalid Expiry Date.');

    // check if the issued date or expiry date is in the future or past and license is not expired
    if (moment.utc().isAfter(expiryDate)) throw new Error('License has expired.');
    if (moment.utc().isBefore(issuedDate)) throw new Error('License issued date is in the future.');

    // Convert issued date and expiry date to UTC Date object
    const certificateIssuedDate = moment.utc(issuedDate, 'YYYY-MM-DD').toDate();
    const certificateExpiryDate = moment.utc(expiryDate, 'YYYY-MM-DD').toDate();

    // check if the issued date is before the expiry date
    if (moment.utc(certificateIssuedDate).isAfter(certificateExpiryDate)) throw new Error('Issue date should be before expiry date.');

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error in dateValidation: ${error.message}`);
    throw error;
  }
};

/**
 * Validate the input data and update the certificate details
 * @param {string} handyman_id 
 * @param {Array<object>} certificateDetails - An array of certificate details containing certification_number, certification_type_id, certificate_issued_date, certificate_expiry_date, and certificate_file_path.
 * @param {Object} db - Database instance containing models. 
 * @param {Object} file - The certificate file to be uploaded.
 * @returns {Array<object>} existingEntry - An array of certificate details containing certification_number, certification_type_id, certificate_issued_date, certificate_expiry_date, and certificate_file_path.
 * @throws {Error} - If any validation fails or a database operation fails.
 */
const inputValidation  = async (handyman_id, certificateDetails, db, file) => {
  /**
     * Fetch existing certificate details if certificate_id is provided
     * To check if there are any changes to update
     * The results are stored in the existingEntry variable
     * ExistingEntry include certificate_id, certification_number, certification_type_id, certificate_issued_date, certificate_expiry_date
     * If certificate_id is not provided, existingEntry will be null
     */
  try {
    let existingEntry = null;
    existingEntry = await db.handymanCertificate.findOne({
      'where':{'handyman_id':handyman_id, 'certificate_id':certificateDetails?.certificate_id}
    }); 

    // Throw an error if the certificate does not exist or does not belong to the handyman
    if (!existingEntry) throw {'status':400, 'message':'Certificate details not found'};

    // Check if the certificate is already verified
    if (existingEntry && existingEntry.is_verified === true) throw {'status':400, 'message':'Unable to update because certificate is already verified.'};

    // Check if all certificate details are unchanged when no new file is provided
    if (existingEntry) {
      // Check if there are any changes
      if ((!file) && (certificateDetails.certification_number === existingEntry.certification_number)
      && (+certificateDetails.certification_type_id === existingEntry.certification_type_id)
      && (certificateDetails.certificate_issued_date === existingEntry.certificate_issued_date)
      && (certificateDetails.certificate_expiry_date === existingEntry.certificate_expiry_date)) throw {'status':400, 'message':'There are no changes to update'};
    }

    // Check if the dates are valid and not in the future or past dates for certificate_issued_date and certificate_expiry_date
    await dateValidation(certificateDetails.certificate_issued_date, certificateDetails.certificate_expiry_date);
   
    return existingEntry;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error in inputValidation for CertificateDetails: ${error}`);
    throw error;
  }
};

/**
 * Check if the certificate type is valid
 * @param {Array<object>} certificateDetails - An array of certificate details containing certification_number, certification_type_id, certificate_issued_date, certificate_expiry_date, and certificate_file_path.
 * @param {Object} db - Database instance containing models. 
 * @returns {boolean} - Returns true if the certificate type is valid.
 * @throws {Error} - Throws an error if the certificate type is invalid.
 */
const certicificateTypeIdValidation = async (certificateDetails, db) => {
  try {
    // Check if the certificate type is valid
    const certicificateTypeId = await db.certificationType.findOne({
      'where':{'certification_type_id':certificateDetails?.certification_type_id}
    });
    
    // Throw an error if the certificate type is not found
    if (!certicificateTypeId) throw {'status':400, 'message':'Invalid certificate type'};

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error in certicificateTypeIdValidation for CertificateDetails: ${error}`);
    throw error;
  }
};

module.exports = {storeFileInSpace, inputValidation, certicificateTypeIdValidation, dateValidation};
