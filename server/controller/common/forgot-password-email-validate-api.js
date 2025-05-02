const common = require('../../services/common/forgot-password-email-validate');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'email_id':{
    'title':'EmailId',
    'type':'string',
    'examples':['muthuram07@gmail.com'],
    'pattern':'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
  }
};

const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':['email_id'],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Send otp through email for forgot-password
 * 
 * @param {Request} req => HTTP request
 * @param {Response} res => HTTP response
 * @returns {JSON} response => props - message and token
 */

const validateEmailAPI = async(req, res) => {
  try {
    const {email_id} = req.body;

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation( req.body, bodyJSONSchema);

    const response = await common.validateEmail(email_id);

    return res.status(200).json(response);
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else res.status(422).json({'error':err});
  }
};

module.exports = {validateEmailAPI};