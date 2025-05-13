const handyman = require('../../services/admin/get-specific-handyman-details');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'handyman_id':{
    'title':'Handyman ID',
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
 * Get Specific Handyman Details Based on Handyman ID.
 * 
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Specific Handyman Details
 */
const getSpecificHandymanDetailsAPI = async (req, res) => {
  try {
    // Get the handyman ID from the params
    const {handyman_id} = req.params;

    // Define default options 
    const options = {
      'includeReviews':true,        
      'includeCreditCard':true,              
      'includeCertificates':true,  
      'includePortfolio':true,     
      'includeInsurance':true      
    };

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.params, paramsJSONSchema);

    // Passing the handyman ID and options to the service function
    const response = await handyman.getSpecificHandymanDetails(handyman_id, options);
    
    // Return the response as JSON
    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getSpecificHandymanDetailsAPI};
