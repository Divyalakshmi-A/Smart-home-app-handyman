const handyman = require('../../services/handyman/get-space-documents');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'type':{
    'title':'Type',
    'type':'string',
    'examples':['insurance', 'certificate', 'license', 'identity']
  },
  'id':{
    'title':'id',
    'type':'string',
    'examples':[1],
    'pattern':'^[0-9]+$'
  }
};
const paramJSONSchema = {
  'title':'Root',
  'type':'object',  
  'required':['type', 'id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Get documents for Handyman (Identity proof, License, Insurance and certificates)
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} Handyman Documents
 */
const getSpaceDocumentsAPI = async (req, res) => {
  try {
    // Extracting handyman_id from the request object
    const handyman_id = req?.handyman?.handyman_id;
   
    // Extracting type and Id from the request body
    const {type, id} = req.query;

    // Validate the input body against the defined schema
    ajvMethod.ajvValidation(req.query, paramJSONSchema);

    // Get documents for Handyman passing handyman_id type and Id 
    const response = await handyman.getSpaceDocuments(handyman_id, type, +id);

    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getSpaceDocumentsAPI};