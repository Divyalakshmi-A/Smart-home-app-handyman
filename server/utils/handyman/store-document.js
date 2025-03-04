const space = require('../../services/space/space-put-object');
const remove = require('../../services/space/space-delete-object');
/**
 * Stores the government ID document for a handyman.
 *
 * @param {Object} idProofDocuments - The uploaded ID proof document.
 * @param {Object} handymanInfo - Handyman's details including government ID info.
 * @param {string|number} handymanId - Unique ID of the handyman.
 * @param {Object} db - Database instance containing models.
 * @param {Object} transaction - Database transaction object.
 * @returns {Promise<Object>} - Returns the created identity record.
 * @throws {Error} - Throws an error if validation or storage fails.
 */
const storeGovernmentIdDocuments = async (idProofDocuments, handymanInfo, handymanId, db, transaction) => {
  let filePath = null;
  try {
    if (idProofDocuments) {

      // Validate Government ID type
      const isValidIdType = await db.identityType.findOne({'where':{'identity_type_id':handymanInfo?.govtIdType}});
      if (!isValidIdType) throw {'message':'Invalid government ID type', 'status':404};

      // Validate file format (only PDF allowed)
      const isValidFileFormat = idProofDocuments.mimetype.split('/')[1] === 'pdf';
      if (!isValidFileFormat) throw {'message':'Upload PDF files only', 'status':404};

      // Rename file to include handymanId for uniqueness
      idProofDocuments.originalname = `${idProofDocuments.originalname.split('.')[0]}-${handymanId}.${idProofDocuments.mimetype.split('/')[1]}`;

      // Upload file to Digital Ocean Space and get the file path
      filePath = await space.putObjectInSpace(idProofDocuments, 'handyman/documents/government-id-proof');
    }

    // Insert handyman identity record into the database
    const response = await db.handymanIdentity.create({
      'handyman_id':handymanId,
      'identity_number':handymanInfo?.govtIdNumber,
      'identity_type_id':handymanInfo?.govtIdType,
      'file_path':filePath ? filePath : null
    }, {transaction});

    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error storing identity information', error);
    // If file was uploaded but DB storage failed, delete the file from S3
    if (filePath) {
      try {
        await remove.deleteObjectFromSpace(filePath);
        // eslint-disable-next-line no-console
        console.log('File deleted from S3');
      } catch (deleteError) {
        // eslint-disable-next-line no-console
        console.error('Failed to delete uploaded file:', deleteError);
      }
    }
    throw error;
  }
};

module.exports = {storeGovernmentIdDocuments};
