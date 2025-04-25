const utils = require('../../utils/common/forgot-password-validate-otp');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'token':{
    'title':'Token', 
    'type':'string',
    'examples':['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyS'],
    'pattern':'^.*$'
  },
  'otp':{
    'title':'otp', 
    'type':'number',
    'examples':[1234],
    'minLength':4,
    'maxLength':4
  }
}; 

const bodyJSONSchema = {
  'title':'Root', 
  'type':'object',
  'required':['token', 'otp'],
  'properties':properties,
  'additionalProperties':false 
};

/**
 * Forgot Password Validate OTP API
 * 
 * @param {Request} req => HTTP request
 * @param {Response} res => HTTP response
 * @returns {JSON} response => props - message  
 */
const validateOtpAPI = async(req, res) => {
  try {
    const {token, otp} = req.body;

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.body, bodyJSONSchema);
     
    // Validate OTP
    const response = await utils.validateOtp(token, otp );

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {validateOtpAPI};