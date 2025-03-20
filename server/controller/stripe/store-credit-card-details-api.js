const handyman = require('../../services/handyman/store-credit-card-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'token':{
    '$id':'#root/token',
    'title':'Stripe Token',
    'type':'string',
    'examples':[
      'tok_visa'
    ],
    'pattern':'^tok_.+$',
    'maxLength':50
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['token'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Store credit card details of handyman using stripe.
 * @param {Request} req - HTTP request
 * @param {Response} res - HTTP response.
 * @returns {Response<JSON>} Response message
 */
const storeCreditCardDetailsAPI = async (req, res) => {
  try {
    const handymanDetails = req?.handyman;
    const {token} = req.body;

    // Validate the request body using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);

    // Call the function to store credit card details
    const response = await handyman.storeCreditCardDetails(handymanDetails, token);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {storeCreditCardDetailsAPI};