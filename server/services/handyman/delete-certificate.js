const dbModel = require('../../models/db-connection'); 
const space = require('../space/space-delete-object');  

/**
 * Deletes a certificate for a specific handyman from the database.
 * @param {number} certificate_id - The ID of the certificate to be deleted.
 * @param {number} handyman_id - The ID of the handyman to verify ownership.
 * @throws {Error} Throws an error if the deletion fails.
 * @returns {Object} An object containing a success message.
 */
const deleteCertificate = async (certificate_id, handyman_id) => {
  try {
    // Initialize database models
    const db = await dbModel.initializeModels();

    // Fetch certificate file path for handyman from the database
    const certificate = await db.handymanCertificate.findOne({
      // Only retrieve certificate_file_path attribute
      'attributes':['certificate_file_path'], 
      'where':{
        // Ensure certificate belongs to the handyman
        'certificate_id':certificate_id,
        'handyman_id':handyman_id
      }
    });

    // Throw an error if the certificate does not exist or does not belong to the handyman
    if (!certificate) throw {'status':500, 'message':'Certificate not found or does not belong to the specified handyman'};
    
    // Delete the certificate file from the space (storage) if needed
    const deletedFile = await space.deleteObjectFromSpace(certificate?.certificate_file_path);

    // Throw an error if the certificate file deletion fails
    if (!deletedFile) throw {'status':400, 'message':'Failed to delete certificate file'};
    
    // Delete the certificate data from the database
    const response = await db.handymanCertificate.destroy({
      'where':{
        'certificate_id':certificate_id,
        'handyman_id':handyman_id
      }
    });

    if (!response) throw {'status':400, 'message':'Failed to delete certificate.'};

    return {'message':'Certificate deleted successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in deleting certificate:', error);
    throw error;
  }
};

module.exports = {deleteCertificate}; 
