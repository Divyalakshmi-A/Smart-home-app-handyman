const handyman = require('../../services/handyman/delete-credit-card-details');
const ajvMethod = require('../../services/common/ajv-validation');

// Validation Schema
const properties = {
  'credit_card_id':{
    '$id':'#root/credit_card_id',
    'title':'credit_card_id',
    'type':'string',
    'examples':[3],
    'pattern':'^[0-9]+$'
  }
};
const paramsJSONSchema = {
  'title':'Root', 
  'type':'object',
  'required':['credit_card_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Delete credit card details for a specific handyman
 * @param {Request} req - HTTP request 
 * @param {Response} res - HTTP response 
 * @returns {Response<JSON>} Sucess or failure message
 */
const deleteCreditCardDetailsAPI = async (req, res) => {
  try {
    // Get the credit card id from the request parameters
    const {credit_card_id} = req.params;
    const handyman_id = req?.handyman?.handyman_id;

    // Validate the request parameters using AJV and the defined JSON Schema
    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // To delete the credit card details for a specific handyman pass the credit card id and handyman id
    const response = await handyman.deleteCreditCardDetails(credit_card_id, handyman_id);

    return res.status(response.status).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {deleteCreditCardDetailsAPI};