const space = require('./space-put-object');

/**
 * Store multiple files in space
 * @param {Array<object>} files An array of objects
 * @param {string} requestId => object space folder name
 * @param {string} id Unique Id for attachment(s)
 * @returns {Array<string>} space object keys for attachment(s)
 */
const putMultipleAttachments = async(files, requestId, id) => {
  try {
    const attachmentImageIds = await Promise.all(files.map(async(file, index) => {

      const key = await space.putObjectInSpace(file, requestId);
      return key;
    }));
    return attachmentImageIds;
  } catch (err) {
    throw err;
  }
};

module.exports = {putMultipleAttachments};