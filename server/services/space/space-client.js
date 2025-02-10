/* eslint-disable line-comment-position */
/* eslint-disable no-inline-comments */
const {S3} = require('@aws-sdk/client-s3');

const s3Client = new S3({
  'endpoint':process.env.SPACE_ENDPOINT, // Find your endpoint in the control panel, under Settings. Prepend 'https://'.
  'region':'ap-southeast-1', // Must be 'us-east-1' when creating new Spaces. Otherwise, use the region in your endpoint (e.g. nyc3).
  'credentials':{
    'accessKeyId':process.env.SPACE_ACCESS_KEY_ID,
    'secretAccessKey':process.env.SPACE_SECRET_ACCESS_KEY
  }
});

const bucketParams = {'Bucket':process.env.SPACE_BUCKET};

module.exports = {s3Client, bucketParams};