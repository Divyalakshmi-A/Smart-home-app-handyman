// Require libraries
const jwt = require('jsonwebtoken');

const common = require('./../../services/common/send-otp');
const ajvMethod = require('../../services/common/ajv-validation');
const handymanDetail = require('../../services/common/get-handyman-detail');

const properties = {
  'body':{
    'title':'Body',
    'type':'object',
    'required':['token', 'template'],
    'additionalProperties':false,
    'properties':{
      'token':{
        'title':'Token',
        'type':'string'
      },
      'template':{
        'title':'Template',
        'type':'string',
        'enum':['forgot password', 'verify email']
      }
    }
  }
};

const reqJSONSchema = {
  'title':'Root', 
  'type':'object',
  'required':[
    'body'
  ],
  'additionalProperties':false,
  'properties':properties
};

/**
 * Send OTP API
 * @param {request} req  => Http Request
 * @param {response} res => Http Response
 * @returns {response<JSON>} response 
 */
const sendOtpAPI = async(req, res) => {
  try {
    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation({'body':req.body}, reqJSONSchema);

    const {token, template} = req.body;

    // Select mail template based request
    const mailTemplateId = {
      'forgot password':process.env.FORGOT_PASSWORD_TEMPLATEID,
      'verify email':process.env.EMAIL_VERIFICATION_TEMPLATEID
    };
  
    // Verify token and get handymanId 
    const {handyman_id, is_verified} = jwt.verify(token, process.env.JWT_SECRET);

    // Get handyman info from db
    const getHandymanDetail = await handymanDetail.getHandymanInfoByHandymanId(handyman_id, is_verified);

    // Sent OTP to email
    const response = await common.generateAndSendOTP(getHandymanDetail.dataValues.email_id, handyman_id, is_verified, mailTemplateId[template]);

    res.status(200).json({...response});
  } catch (error){
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {
  sendOtpAPI
};