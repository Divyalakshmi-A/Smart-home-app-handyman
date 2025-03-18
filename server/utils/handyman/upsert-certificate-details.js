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
    file.originalname = `${file?.originalname.split('.')[0]}-${handyman_id}.${fileExtension}`;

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
    if (!existingEntry) throw {'status':400, 'message':'Certificate not found'};

    // Check if the certificate is already verified
    if (existingEntry && existingEntry.is_verified === true) throw {'status':400, 'message':'Certificate already verified'};

    // Check if all certificate details are unchanged when no new file is provided
    if (existingEntry) {
      // Check if there are any changes
      if ((!file) && (certificateDetails.certification_number === existingEntry.certification_number)
      && (+certificateDetails.certification_type_id === existingEntry.certification_type_id)
      && (certificateDetails.certificate_issued_date === existingEntry.certificate_issued_date)
      && (certificateDetails.certificate_expiry_date === existingEntry.certificate_expiry_date)) throw {'status':400, 'message':'There are no changes to update'};
    }

    // check if the certicificate issued date or expiry date is valid
    if (!moment(certificateDetails.certificate_issued_date, 'YYYY-MM-DD', true).isValid()) throw {'message':'Invalid Issued date', 'status':400};
    if (!moment(certificateDetails.certificate_expiry_date, 'YYYY-MM-DD', true).isValid()) throw {'message':'Invalid Expiry date', 'status':400};

    // Check if the license expiry date is in the past
    if (certificateDetails.certificate_expiry_date && moment.utc().isAfter(certificateDetails.certificate_expiry_date)) throw {'message':'License has expired', 'status':400};
    
    // Check if license issued date is valid
    if (certificateDetails.certificate_issued_date && moment.utc().isBefore(certificateDetails.certificate_issued_date)) throw {'message':'License issued date is in the future', 'status':400};

    // Convert certificate issued date and expiry date to UTC Date object
    const certificateIssuedDate = certificateDetails.certificate_issued_date 
      ? moment.utc(certificateDetails.certificate_issued_date, 'YYYY-MM-DD').toDate() 
      : null;

    const certificateExpiryDate = certificateDetails.certificate_expiry_date 
      ? moment.utc(certificateDetails.certificate_expiry_date, 'YYYY-MM-DD').toDate() 
      : null;

    // Check if the certificate issue date is after the expiry date
    if (certificateIssuedDate && certificateExpiryDate 
      && moment.utc(certificateIssuedDate).isAfter(certificateExpiryDate)) throw {'status':400, 
      'message':'Issue date should be before expiry date'}; 

    return existingEntry;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error in inputValidation for CertificateDetails: ${error}`);
    throw error;
  }
};

const certicificateTypeIdValidation = async (certificateDetails, db) => {
  try {
    // Check if the certificate type is valid
    const certicificateTypeId = await db.certificationType.findOne({
      'where':{'certification_type_id':certificateDetails?.certification_type_id}
    });
    
    // Throw an error if the certificate type is not found
    if (!certicificateTypeId) throw {'status':400, 'message':'Certificate type not found'};

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error in certicificateTypeIdValidation for CertificateDetails: ${error}`);
    throw error;
  }
};

module.exports = {storeFileInSpace, inputValidation, certicificateTypeIdValidation};