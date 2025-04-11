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
 * @returns {Promise<Object>} - Returns the created identity record and file path of the uploaded id proof document.
 * @throws {Error} - Throws an error if validation or storage fails.
 */
const storeGovernmentIdDocuments = async (idProofDocuments, handymanInfo, handymanId, db, transaction) => {
  let filePath = null;
  try {
    if (idProofDocuments) {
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

    return {'response':response, 'filePath':filePath ? filePath : null};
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
        console.error('Failed to delete uploaded govt id proof file:', deleteError);
      }
    }
    throw error;
  }
};

/**
 * Validates the government ID type for a handyman.
 *
 * @param {Object} handymanInfo - Handyman's details including government ID info.
 * @param {Object} db - Database instance containing models.
 * @returns {Promise<boolean>} - Returns true if the government ID type is valid.
 * @throws {Error} - Throws an error if the government ID type is invalid.
 */
const validateGovtIdType = async(handymanInfo, db) => {
  try {
    // Validate Government ID type
    const isValidIdType = await db.identityType.findOne({'where':{'identity_type_id':handymanInfo?.govtIdType}});
    if (!isValidIdType) throw {'message':'Invalid government ID type', 'status':400};
    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error validating government ID type: ', error);
    throw error;
  }
};

/**
 * Validates the format of the government ID proof document.
 *
 * @param {Object} idProofDocuments - The uploaded ID proof document.
 * @returns {boolean} - Returns true if the file format is valid.
 * @throws {Error} - Throws an error if the file format is invalid.
 */
const validateGovtIdProof = (idProofDocuments) => {
  try {

    // Validate file format (only PDF, JPG, PNG, JPEG allowed)
    const validFileFormats = ['jpg', 'jpeg', 'png', 'pdf'];
    const isValidFileFormat = validFileFormats.includes(idProofDocuments.mimetype.split('/')[1]);

    if (!isValidFileFormat) throw {'message':'Upload PDF or Image files only', 'status':400};

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error validating government ID proof: ', error);
    throw error;
  }
};

module.exports = {storeGovernmentIdDocuments, validateGovtIdType, validateGovtIdProof};
