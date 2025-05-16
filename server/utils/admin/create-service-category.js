const space = require('../../services/space/space-put-object');

const crypto = require('crypto');

/**
 * Uploads an SVG file to DigitalOcean Space under a specific category path.
 * Validates the file type, renames it uniquely, and returns the uploaded file path.
 *
 * @param {object} file - The file object received from the user 
 * @param {string} category - The category name used to rename and organize the file.
 * @returns {Promise<{filePath: string}>} The uploaded file's path in DigitalOcean Space.
 * @throws {object} Throws an error if the file is not SVG or the upload fails.
 */
const storeFileInSpace = async (file) => {
  try {
    // Generate a unique identifier for the filename
    const uniqueId = crypto.randomUUID();

    // Only allow SVG files
    const validFileFormats = ['image/svg+xml'];

    if (!validFileFormats.includes(file.mimetype)) throw {'status':400, 'message':'Only SVG files are allowed.'};
    
    // Define the file extension and rename file with unique ID and file extension
    const fileExtension = 'svg';
    file.originalname = `${file?.originalname.split('.')[0]}-${uniqueId}.${fileExtension}`;

    // Upload to DigitalOcean Space
    const filePath = await space.putObjectInSpace(file, 'handyman/services');
    
    // Throw error if file upload fails
    if (!filePath) throw {'status':400, 'message':'Failed to upload file'};

    return {filePath};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error uploading file to DigitalOcean: ${error}`);
    throw error;
  }
};

module.exports = {storeFileInSpace};