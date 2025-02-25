const handyman = require('../../services/handyman/get-all-service-request');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'status':{
    'title':'Status',
    'type':'string',
    'examples':['Pending'],
    'enum':['Pending', 'All']
  }
};

const reqJsonSchema = {
  'title':'Root', 
  'type':'object',
  'required':['status'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get All Service Request API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Service Request API
 */
const getAllServiceRequestAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;
    const {status} = req.query;

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.query, reqJsonSchema);

    // Get all Service Request for Handyman
    const response = await handyman.getAllServiceRequest(handyman_id, status);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getAllServiceRequestAPI};