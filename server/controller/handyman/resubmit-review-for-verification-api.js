const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/resubmit-review-for-verification');

// Properties for AJV validation
const properties = {
  'type':{
    'title':'Rejection Type',
    'type':'string',
    'enum':['Certificate', 'License', 'Profile'],
    'examples':['Certificate']
  }
};

// Body JSON schema for AJV validation
const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['type'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * API to handle the resubmission of handyman documents (profile, license, or certificate).
 * This API allows the handyman to resubmit the document after admin review and changes the status to "Pending".
 *
 * @param {Request} req - HTTP request object
 * @param {Response} res - HTTP response object
 * @returns {Response<JSON>} - A JSON response object containing the status and message.
 * @throws {Error} If validation fails or an issue occurs during the resubmission process, an error is thrown with a corresponding status and message.
 */
const resubmitReviewForVerificationAPI = async (req, res) => {
  try {
    const handyman_id = req?.handyman?.handyman_id;

    // Destructure request body
    const {type} = req.body;

    // Validate request parameters against JSON schema
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);

    // Call resubmission handler for the handyman’s rejected document
    const response = await handyman.resubmitReviewForVerification(handyman_id, type);

    // Return success response
    return res.status(200).json({...response});
  } catch (error) {
    // Error handling
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {resubmitReviewForVerificationAPI};