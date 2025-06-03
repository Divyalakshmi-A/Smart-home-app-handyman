const {s3Client, bucketParams} = require('./space-client');

/**
 * Get Bucket object key and resolve ImageBuffer
 * @param {string} Key => space object key eg: 'smart-home-app/handyman/document/id_proof.pdf'
 * @returns {boolean}
 */
const deleteObjectFromSpace = async(Key) => {
  try {
    // Space root folder Name
    const ROOT = process.env.NODE_ENV === 'DEV' ? `${process.env.SPACE_ROOT_FOLDER}-dev` : process.env.SPACE_ROOT_FOLDER;

    // Ignore delete operation for default profile picture
    const ignore = [`${ROOT}/handyman/profile-pictures/default_pfp.jpg`];
  
    /**
     * Checks if the key is not in the ignore list
     * If not delete the file from the space
     * Else ignore it
     */
    if (!ignore.includes(Key) ) await s3Client.deleteObject({...bucketParams, Key});

    return true;
  } catch (err) {
    throw new Error(err);
  }
};

module.exports = {
  deleteObjectFromSpace
};