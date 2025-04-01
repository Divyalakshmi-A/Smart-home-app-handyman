const space = require('../../services/space/space-get-object');
const ajvMethod = require('../../services/common/ajv-validation');

/**
 * Serve space image File
 * @param {Request} req
 * @param {Response} res
 * @returns {Response} Buffer
 */
const serveSpaceImageFile = async(req, res) => {
  try {
    const spaceRootFolder = process.env.NODE_ENV === 'DEV' ? 'smart-home-app-dev' : 'smart-home-app';

    const properties = {
      'query':{
        'type':'object',
        'required':['url'],
        'additionalProperties':false,
        'properties':{
          'url':{
            'type':'string',
            'pattern':`^${spaceRootFolder}\\/(handyman\\/services|handyman\\/profile-pictures|handyman\\/portfolio|handyman\\/documents\\/government-id-proof|handyman\\/documents\\/licenses|handyman\\/documents\\/certificates|handyman\\/documents\\/insurance)\\/`
          }
        }
      }
    };
    const reqJsonSchema = {
      'title':'Root',
      'type':'object',
      'required':['query'],
      'additionalProperties':false,
      'properties':properties
    };

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation({'query':req.query}, reqJsonSchema);

    const {url} = req.query;

    // Get image buffer from space
    const {buffer}= await space.getObjectFromSpace(url);

    // Send image buffer (base64)
    res.status(200).send(Buffer.from(buffer, 'base64'));
  } catch (err){
    if (err.message) res.status(500).send(err.message);
    else res.status(422).send(JSON.stringify(err));
  }

};

module.exports = {
  serveSpaceImageFile
};