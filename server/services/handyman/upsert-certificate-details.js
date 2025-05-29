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

    // Initialize database models
    const db = await model.initializeModels();

    // Check if the certificate already exists
    const existingCertificate = await db.handymanCertificate.findOne({
      'where':{'handyman_id':handyman_id}
    });

    // Throw an error if the certificate already exists
    if (existingCertificate && !certificateDetails.certificate_id) throw {'status':400, 'message':'Certificate already exists for this handyman'};

    let existingEntry;

    // Check if certificate_id is provided if it is provided function will be called to check if there are any changes  
    if (certificateDetails?.certificate_id) existingEntry = await utils.inputValidation(handyman_id, certificateDetails, db, file);

    // Check if certificate_id is not provided file should be provided
    if (!certificateDetails.certificate_id && !file) throw {'status':400, 'message':'upload the file'};

    // Check if the certificate type is valid
    if ((!certificateDetails.certificate_id && certificateDetails?.certification_type_id) 
      || (certificateDetails?.certificate_id && certificateDetails?.certification_type_id)) {
    // To check if the certificate type is valid pass certificateDetails and db to the function
      await utils.certicificateTypeIdValidation(certificateDetails, db);

      // To check if the date is valid pass certificate_issued_date and certificate_expiry_date to the function
      await utils.dateValidation(certificateDetails?.certificate_issued_date, certificateDetails?.certificate_expiry_date);
    }
     

    // Initialize filePath variable
    let filePath = existingEntry?.certificate_file_path || null;

    /**
     * Upload new file in Digital Ocean
     * The results are stored in the filePath variable
     */
    if (file) {
      const fileValidate = await utils.storeFileInSpace(file, handyman_id);
      filePath = fileValidate.filePath;
    }

    // Determine if this is a new certificate record (i.e., no existing certificate details)
    const updatedStatus = !existingCertificate;

    /**
     * Update or insert certificate details in the database
     * Keep the current reviewed_status unchanged during edits to maintain admin review continuity.
     * Set reviewed_status to "Pending" only for new submissions or resubmissions.
     */
    const result = await db.handymanCertificate.upsert({
      'certificate_id':certificateDetails?.certificate_id || null,
      'handyman_id':handyman_id,
      'certification_number':certificateDetails?.certification_number || existingEntry?.certification_number,
      'certification_type_id':certificateDetails?.certification_type_id || existingEntry?.certification_type_id,
      'certificate_issued_date':certificateDetails?.certificate_issued_date || existingEntry?.certificate_issued_date,
      'certificate_expiry_date':certificateDetails?.certificate_expiry_date || existingEntry?.certificate_expiry_date,
      'certificate_file_path':filePath,
      'reviewed_status':updatedStatus ? 'Pending': existingCertificate?.reviewed_status
    });

    // Throw error if database operation fails
    if (!result) throw {'status':400, 'message':'Failed to update certificate details'};

    // Delete the old certificate file if a new one was uploaded
    if (existingEntry?.certificate_file_path && file) await remove.deleteObjectFromSpace(existingEntry.certificate_file_path);

    return {'message':existingEntry ? 'Certificate details updated successfully' : 'Certificate details added successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error updating certificate details: ${error}`);
    throw error;
  }
};

module.exports = {upsertCertificateDetails};
