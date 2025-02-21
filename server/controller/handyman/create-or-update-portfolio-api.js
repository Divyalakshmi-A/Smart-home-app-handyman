const handyman = require('../../services/handyman/create-or-update-portfolio');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'title':{
    'title':'Title',
    'type':'string',
    'examples':['HVAC service'],
    'minLength':1,
    'maxLength':50
  },
  'description':{
    'title':'Description',
    'type':'string',
    'minLength':1,
    'maxLength':255
  },
  'file_path':{
    'title':'Portfolio file URL',
    'type':'string',
    'examples':['https://s3.amazonaws.com/bucket/image.jpg'],
    'nullable':true
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['title'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Create or Update portfolio
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Promise<Response<JSON>>} Response message
 */
const createOrUpdatePortfolioAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
   
    const updatePortfolioDetails = req.body;
    const file = req.files?.[0] || null;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(updatePortfolioDetails, bodyJSONSchema);

    // Call the function to create or update handyman portfolio details
    const response = await handyman.createOrUpdatePortfolio(handyman_id, updatePortfolioDetails, file);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {createOrUpdatePortfolioAPI};