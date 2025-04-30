const handyman = require('../../services/admin/get-specific-handyman-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'handyman_id':{
    'title':'Booking ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  }
};

const paramsJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['handyman_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get Specific Handyman Details Based on Booking .
 * 
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Specific Booking Details
 */
const getSpecificHandymanDetailsAPI = async (req, res) => {
  try {
    // Get the booking ID from request parameters
    const {handyman_id} = req.params;

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // passing the handyman ID and booking ID to the query
    const response = await handyman.getSpecificHandymanDetails(handyman_id);
    
    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getSpecificHandymanDetailsAPI};