const {s3Client, bucketParams} = require('./space-client');

/**
 * Get Bucket object key and resolve ImageBuffer
 * @param {string} Key => space object key eg: 'smart-home-app/handyman/document/id_proof.pdf'
 * @returns {boolean}
 */
const deleteObjectFromSpace = async(Key) => {
  try {
    // delete the object from s3 bucket
    await s3Client.deleteObject({...bucketParams, Key});

    return true;
  } catch (err){
    throw new Error(err);
  }
};

module.exports = {
  deleteObjectFromSpace
};