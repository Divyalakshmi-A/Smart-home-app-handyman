const crypto = require('crypto');
const space = require('../../services/space/space-put-object');

/**
 * Validates the file format and uploads the file to Digital Ocean.
 * @param {string} file - The file to be uploaded.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @returns {string} The file path of the uploaded file path in the Digital Ocean.
 * @throws {Object} Throws an error if the file format is invalid or the database update fails.
 */

const storeFileInSpace = async (file, handyman_id) => {
  try {
    // Validate file format
    const allowedFormats = ['jpg', 'jpeg', 'png', 'pdf'];
    const fileExtension = file.originalname.split('.')[1].toLowerCase();
    if (!allowedFormats.includes(fileExtension)) throw {'message':'Invalid file format', 'status':404};
    
    // Generate a cryptographic unique filename
    file.originalname = `${handyman_id}-${crypto.randomUUID()}-${file.originalname}`;
    
    // Upload new file in Digital Ocean
    identity_file_path = await space.putObjectInSpace(file, 'handyman/documents/government-id-proof');
  
    // Throw error if file upload fails
    if (!identity_file_path) throw {'message':'Failed to upload file', 'status':500};
  
    // Return file path
    return {identity_file_path};
  } catch (error) {
    throw error;
  }

};

/** 
 * Validates the combination of handyman type and identity type.
 * @param {string} identity_type - The identity type of the handyman.
 * @param {string} type - The type of the handyman.
 * @returns {boolean} True if the combination of handyman type and identity type is valid.
 * @throws {Object} Throws an error if the combination of handyman type and identity type is invalid.
 */
const identityTypeValidate = async (identity_type, type) => {
  try {
    if ((!type === 'Business' && !identity_type === 'Employer Identification Number (EIN)')
      || (!type === 'Individual' && identity_type === 'Employer Identification Number (EIN)')) 
      throw {'message':'Invalid combination of handyman type and identity type', 'status':404};
    
    return true;
  } catch (error) {
    throw error;
  }

};

module.exports = {storeFileInSpace, identityTypeValidate};
