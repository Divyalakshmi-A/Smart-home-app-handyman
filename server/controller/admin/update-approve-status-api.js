const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/admin/update-approve-status');

// Properties for AJV validation
const properties = {
  'handyman_id':{
    'title':'Handyman ID',
    'type':'string',
    'examples':['1'],
    'pattern':'^[0-9]+$'
  },
  'type':{
    'title':'Type',
    'type':'string',
    'examples':['Certificate'],
    'enum':['License', 'Certificate', 'Profile']
  }
};

// Body JSON schema for AJV validation
const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'properties':properties,
  'required':['handyman_id', 'type'],
  'additionalProperties':false
};

/**
 * Updates the approval status of a handyman's document (Certificate, License, or Profile).
 * 
 * @param {Request} req - request object
 * @param {Response} res - response object
 * @returns {Response<JSON>} - JSON response with status
 */
const updateApproveStatus = async (req, res) => {
  try {
    // Extract the handyman ID from the request object (if available)
    const handyman_id = req.params?.handyman_id;

    // Extract the type from the request body
    const {type}= req.body;

    // Validate the request body using AJV and the defined JSON Schema 
    ajvMethod.ajvValidation({...req.body, handyman_id}, bodyJSONSchema);

    // Call the service function to update the approval status
    const response = await handyman.updateApproveStatus(handyman_id, type);

    // Return success response 
    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {updateApproveStatus};