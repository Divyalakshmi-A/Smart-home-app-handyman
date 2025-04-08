const handyman = require('../../services/handyman/login');
const ajvMethod = require('../../services/common/ajv-validation');

const properties = {
  'email_Id':{
    '$id':'#root/email_Id',
    'title':'email_Id',
    'type':'string',
    'default':'',
    'examples':[
      'livingstonimmanuvel.m@kaaviansys.com'
    ],
    'pattern':'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
  },
  'password':{
    '$id':'#root/password',
    'title':'Password',
    'type':'string',
    'default':'',
    'examples':[
      'livingston'
    ],
    'minLength':8,
    'maxLength':16,
    'pattern':'^[^\\s]{8,16}$'
  },
  'fcm_id':{
    'title':'FcmID',
    'type':'string',
    'minLength':140,         
    'maxLength':4096,
    'default':'',
    'examples':[
      'dBmTJwtSQKCI-jjt5LyAyA:APA91bHUYNkws2pVvnC_SQzgkIEK1WcontvOdEz75LJNALMEXy-KdIcBXJDZ8TqeKw1iT3jlsEZiMMiOYP2oykW-'
    ],
    'pattern':'^.*$'
  }
};

// body Json Schema => use online JSON data to JSON schema generator https://extendsclass.com/json-schema-validator.html
const bodyDataJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':[
    'email_Id',
    'password'
  ],
  'properties':properties,
  'additionalProperties':false
};

/**
 * Login with emailId and password API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} response props => message, token
 */
const loginAPI = async (req, res) => {
  try {
    const {email_Id, password, fcm_id} = req.body;

    // Ajv validation to prevent XSS attack and spam
    ajvMethod.ajvValidation(req.body, bodyDataJSONSchema);

    const response = await handyman.login(email_Id, password, fcm_id);

    res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {
  loginAPI
};