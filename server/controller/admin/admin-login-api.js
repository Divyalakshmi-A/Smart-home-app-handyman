const ajvMethod = require('../../services/common/ajv-validation');
const admin = require('../../services/admin/admin-login-service');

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
 * Check and create token for admin login.
 * 
 * @param {Request} req 
 * @param {Response} res 
 * @returns {Response <JSON>} response props => message, token or error
 */
const adminLoginAPI = async (req, res) => {
  try {

    // Validate request body using ajv validation method
    ajvMethod.ajvValidation(req.body, bodyDataJSONSchema);

    const {email_Id, password} = req.body;

    // Check the admin credentials and create token
    const response = await admin.adminLogin(email_Id, password);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error?.message});
    else if (error?.message) return res.status(500).json({'error':error?.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {adminLoginAPI};