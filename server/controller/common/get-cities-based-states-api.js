const common = require('../../services/common/get-cities-based-states');
const ajv = require('../../services/common/ajv-validation');

const properties = {
  'state_code':{
    '$id':'#root/state_code', 
    'title':'State_code', 
    'type':'string',
    'examples':['CA'],
    'pattern':'^[A-Z]{2}$'
  }
};
const reqJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['state_code'],
  'properties':properties,
  'additionalProperties':false
};  

/**
 * Get all the cities for the given state.
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response 
 * @returns {response<Array>} City names
 */
const getCitiesBasedStatesAPI = async (req, res) => {
  try {
    // Get the state code from the query parameters
    const state_code = req.query.state_code;

    // Validate the request body using AJV and the defined JSON Schema
    ajv.ajvValidation(req.query, reqJSONSchema);

    // Pass the state code to the getCitiesBasedStates function to get the cities
    const response = await common.getCitiesBasedOnStates(state_code);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  } 
};

module.exports = {getCitiesBasedStatesAPI};