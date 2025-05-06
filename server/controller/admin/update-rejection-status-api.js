const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/admin/update-rejection-status');

// Properties for AJV validation
const properties = {
  'handyman_id':{
    'title':'Handyman Id',
    'type':'string',
    'examples':[3],
    'pattern':'^[0-9]+$'
  },
  'type':{
    'title':'Rejection Type',
    'type':'string',
    'enum':['Certificate', 'License', 'Profile'],
    'examples':['certificate']
  },
  'rejectionComment':{
    'title':'Rejection Comment',
    'type':'string',
    'pattern':'^(?!\\s*$).{5,255}$',
    'examples':['Rejected due to missing documents']
  }
};

// Body JSON schema for AJV validation
const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['handyman_id', 'type', 'rejectionComment'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * API to reject a handyman's certificate, license, or profile and notify the handyman
 * 
 * @param {Request} req - request object
 * @param {Response} res - response object
 * @returns {Response<JSON>} - JSON response with status
 */
const updateRejectionStatusAPI = async (req, res) => {
  try {
    const {handyman_id} = req.params;

    // Destructure request body
    const {type, rejectionComment} = req.body;

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation({...req.body, handyman_id}, bodyJSONSchema);

    // Call service to handle the rejection logic
    const response = await handyman.updateRejectionStatus(handyman_id, type, rejectionComment);

    // Return success response
    return res.status(200).json({...response});
  } catch (error) {
    // Error handling
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {updateRejectionStatusAPI};