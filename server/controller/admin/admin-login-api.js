const ajvMethod = require('../../services/common/ajv-validation');
const service = require('../../services/admin/admin-login-service');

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

const adminLoginAPI = async (req, res) => {
  try {
    const {email_Id, password} = req.body;

    ajvMethod.ajvValidation(req.body, bodyDataJSONSchema);

    const response = await service.adminLogin(email_Id, password);

    res.status(200).json({...response});
  } catch (error) {
    console.log(error);
    if (error?.status) res.status(error.status).json({'error':error.message});
    else res.status(500).json({'error':error});
    res.status(422).json({'error':error});
  }
};

module.exports = {adminLoginAPI};