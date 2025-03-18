const {s3Client, bucketParams} = require('./space-client');
const {GetObjectCommand} = require('@aws-sdk/client-s3');

/**
 * Get Bucket object key and resolve ImageBuffer
 * @param {string} Key => Bucket object key
 * @returns {Buffer} Image buffer
 */
const getObjectFromSpace = (Key) => {
  // Store chunk
  const chunks = [];
  return new Promise(async(resolve, reject) => {
    try {
      const {Body, ContentType} = await s3Client.send(new GetObjectCommand({...bucketParams, Key}));

      // Emit data emitter to get chunk data
      Body.on('data', (chunk) => chunks.push(chunk));

      // Emit end emitter to end streams
      Body.on('end', () => resolve({'type':ContentType, 'buffer':Buffer.concat(chunks).toString('base64')}));

      // Emit error emitter, if any error happens
      Body.on('error', (err) => {
        reject(err);
      });
    } catch (err){
      console.log(err, 'error');
      
      reject(err);
    }
  });

};

module.exports = {
  getObjectFromSpace
};