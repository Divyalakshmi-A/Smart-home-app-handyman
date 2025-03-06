const crypto = require('crypto');
const space = require('../../services/space/space-put-object');

/**
 * Validates the file format and uploads the file to Digital Ocean.
 * @param {string} file - The file to be uploaded.
 * @param {string} file_path - The existing file path.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @throws {Object} Throws an error if the file format is invalid or the database update fails.
 * @returns {string} The file path of the uploaded file path in the Digital Ocean.
 */

const fileValidate = async (file, file_path, handyman_id) => {
  // Fetch existing file path
  if (!file_path) throw {'message':'ID proof not found'};
  
  // Validate file format
  const allowedFormats = ['jpg', 'jpeg', 'png', 'pdf'];
  const fileExtension = file.originalname.split('.').pop().toLowerCase();
  if (!allowedFormats.includes(fileExtension)) throw {'message':'Invalid file format', 'status':400};
  
  // Generate a cryptographic unique filename
  file.originalname = `${handyman_id}-${crypto.randomUUID()}-${file.originalname}`;
  
  // Upload new file in Digital Ocean
  identity_file_path = await space.putObjectInSpace(file, 'handyman/documents/government-id-proof');
  if (!identity_file_path) throw {'message':'Failed to upload file'};
  
  return identity_file_path;
};

/** Validates the combination of handyman type and identity type.
 * @param {string} identity_type - The identity type of the handyman.
 * @param {string} type - The type of the handyman.
 * @throws {Object} Throws an error if the combination of handyman type and identity type is invalid.
 */
const identityTypeValidate = async (identity_type, type) => {
  if ((!type === 'Business' && !identity_type === 'Employer Identification Number (EIN)')
  || (!type === 'Individual' && identity_type === 'Employer Identification Number (EIN)')) 
    throw {'message':'Invalid combination of handyman type and identity type'};
};

module.exports = {fileValidate, identityTypeValidate};
