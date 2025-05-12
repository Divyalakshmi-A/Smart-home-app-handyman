const ajvMethod = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/change-password-service');

const properties = {
  'token':{
    'title':'Token',
    'type':'string',
    'examples':['dayfiwehfiuwefdshj']
  },
  'oldPassword':{
    'title':'OldPassword',
    'type':'string',
    'pattern':'^[^\\s]{8,16}$',
    'minLength':8,
    'maxLength':16,
    'examples':['Sample123']
  },
  'newPassword':{
    'title':'NewPassword',
    'type':'string',
    'pattern':'^[^\\s]{8,16}$',
    'minLength':8,
    'maxLength':16,
    'examples':['Sample456']
  },
  'confirmPassword':{
    'title':'ConfirmPassword',
    'type':'string',
    'pattern':'^[^\\s]{8,16}$',
    'minLength':8,
    'maxLength':16,
    'examples':['Sample456']
  }
};

// Body JSON schema for AJV validation
const bodyJSONSchema = {
  'title':'Root', 
  'type':'object',
  'required':['oldPassword', 'newPassword', 'confirmPassword'],
  'properties':properties,
  'additionalProperties':false 
};

/**
 * API to change the handyman's password and Validates input using AJV, then calls the service to update password
 * 
 * @param {Request} req - request object
 * @param {Response} res -  response object
 * @returns {Response<JSON>} - JSON response with status
 */
const changePasswordAPI = async (req, res) => {
  try {
    const {oldPassword, newPassword, confirmPassword} = req.body;

    // Validate request body against defined schema
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);

    // Get handyman's current password from DB and handyman ID from the token
    const dbPassword = req.handyman?.password;
    const handymanId = req.handyman?.handyman_id;

    // Call service to handle password change logic
    const response = await handyman.changePasswordService(oldPassword, newPassword, confirmPassword, dbPassword, handymanId);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {changePasswordAPI};