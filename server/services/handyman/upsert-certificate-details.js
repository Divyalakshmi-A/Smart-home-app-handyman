const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/upsert-certificate-details');
const remove = require('../../services/space/space-delete-object');

/**
 * Creates or updates certificate details for a specific handyman.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {Array<object>} certificateDetails - An array of certificate details containing certification_number, certification_type_id, certificate_issued_date, certificate_expiry_date, and certificate_file_path.
 * @param {Object} file - The certificate file to be uploaded.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any validation fails or a database operation fails.
 */
const upsertCertificateDetails = async (handyman_id, certificateDetails, file) => {
  try {

    // Validate handymanId
    if (!handyman_id) throw {'status':400, 'message':'Handyman ID is required'};

    // Initialize database models
    const db = await model.initializeModels();

    let existingEntry;

    // Check if certificate_id is provided if it is provided function will be called to check if there are any changes  
    if (certificateDetails?.certificate_id) existingEntry = await utils.inputValidation(handyman_id, certificateDetails, db, file);

    // Check if certificate_id is not provided file should be provided
    if (!certificateDetails.certificate_id && !file) throw {'status':400, 'message':'upload the file'};

    // Check if there are any changes
    if (existingEntry && existingEntry.certificate_id === certificateDetails.certificate_id && !file) throw {'status':400, 'message':'cannot update the certificate'};

    // Initialize filePath variable
    let filePath = existingEntry?.certificate_file_path || null;

    /**
     * Upload new file in Digital Ocean
     * The results are stored in the filePath variable
     */
    if (file) {
      const filevalidate = await utils.storeFileInSpace(file, handyman_id);
      filePath = filevalidate.filePath;
    }


    // Update or insert certificate details in the database
    const result = await db.handymanCertificate.upsert({
      'certificate_id':certificateDetails?.certificate_id || null,
      'handyman_id':handyman_id,
      'certification_number':certificateDetails?.certification_number || existingEntry?.certification_number,
      'certification_type_id':certificateDetails?.certification_type_id || existingEntry?.certification_type_id,
      'certificate_issued_date':certificateDetails?.certificate_issued_date || existingEntry?.certificate_issued_date,
      'certificate_expiry_date':certificateDetails?.certificate_expiry_date || existingEntry?.certificate_expiry_date,
      'certificate_file_path':filePath
    });

    // Throw error if database operation fails
    if (!result) {
      throw {'status':500, 'message':'Failed to update certificate details'};
    }

    // Delete the old certificate file if a new one was uploaded
    if (existingEntry?.certificate_file_path && file) {
      await remove.deleteObjectFromSpace(existingEntry.certificate_file_path);
    }

    return {'message':existingEntry ? 'Certificate details updated successfully' : 'Certificate details added successfully'};
  } catch (error) {
    throw error;
  }
};

module.exports = {upsertCertificateDetails};
