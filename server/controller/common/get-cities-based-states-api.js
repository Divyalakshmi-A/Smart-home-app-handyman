const common = require('../../services/common/get-cities-based-states');
const ajv = require('../../services/common/ajv-validation');

const properties = {
  'state_code':{
    'title':'State Code',
    'type':'string',
    'examples':['CA', 'NY'],
    'pattern':'^[a-zA-Z]{2}$',
    'minLength':2,
    'maxLength':2
  }
};

const reqJsonSchema = {
  'title':'Root',
  'type':'object',
  'properties':properties,
  'required':['state_code'],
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

    // Ajv validation to prevent XSS attack and spam
    ajv.ajvValidation(req.query, reqJsonSchema);

    // Pass the state code to the getCitiesBasedStates function to get the cities
    const response = await common.getCitiesBasedOnStates(state_code);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  } 
};

module.exports = {getCitiesBasedStatesAPI};