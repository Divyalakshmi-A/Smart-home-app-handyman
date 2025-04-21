const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/logout');

// Define JSON Schema properties for request validation
const properties = {
  'fcm_id':{
    'title':'FcmID',
    'type':['string', 'null'], 
    'minLength':50,            
    'maxLength':4096,          
    'examples':[
      'dBmTJwtSQKCI-jjt5LyAyA:APA91bHUYNkws2pVvnC_SQzgkIEK1WcontvOdEz75LJNALMEXy-KdIcBXJDZ8TqeKw1iT3jlsEZiMMiOYP2oykW-'
    ]
  }
};

// JSON Schema for validating the request body
const bodyDataJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['fcm_id'],           
  'properties':properties,
  'additionalProperties':false     
};

/**
 * Logout API for handyman
 * 
 * This API is used to logout a handyman by removing or updating the associated FCM token
 * used for push notifications. The request body must include a valid or null `fcm_id`.
 * 
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} response props => message
 */
const logoutAPI = async (req, res) => {
  try {
    // Extract handyman_id from authenticated request object
    const handyman_id = req.handyman?.handyman_id;

    // Extract fcm_id from request body
    const fcm_id = req.body.fcm_id;

    // Validate request body using AJV against defined schema
    ajvMethod.ajvValidation(req.body, bodyDataJSONSchema);

    // Call the logout service with handyman_id and fcm_id
    const response = await handyman.logout(handyman_id, fcm_id);

    // Send success response
    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {logoutAPI};