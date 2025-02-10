const {s3Client, bucketParams} = require('./space-client');
const {PutObjectCommand} = require('@aws-sdk/client-s3');

/**
 * Put objects in space
 * @param {object} file => props - fieldname, originalname, encoding, mimetype, buffer, size
 * @param {string} requestId => object space folder name
 * @returns {string} Key => space object key eg: 'DEV/user-profile-image/Default_pfp.jpg'
 */
const putObjectInSpace = async (file, requestId) => {
  try {
    // formData type
    const {originalname, mimetype, buffer, size} = file;

    // Space root folder Name
    const ROOT = process.env.NODE_ENV === 'Dev' ? `${process.env.SPACE_ROOT_FOLDER}-dev` : process.env.SPACE_ROOT_FOLDER;

    const Key = `${ROOT}/${requestId}/${originalname}`;

    const uploadParams = {
      Key,
      // Add the required 'Body' parameter
      'Body':buffer,
      'ContentLength':size,
      'ContentType':mimetype
    };

    await s3Client.send(new PutObjectCommand({...bucketParams, ...uploadParams}));

    return Key;
  } catch (err){
    throw new Error(err.message);
  }
};
module.exports = {
  putObjectInSpace
};