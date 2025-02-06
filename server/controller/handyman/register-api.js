const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/register');
// Properties
const properties = {
  'firstName':{
    'title':'Firstname',
    'type':'string',
    'default':'',
    'examples':[
      'livingston'
    ],
    'pattern':'^([A-Z])[A-Za-z][A-Za-z ]{1,48}$',
    'minLength':3,
    'maxLength':50
  },
  'lastName':{
    'title':'Lastname',
    'type':'string',
    'default':'',
    'examples':[
      'Immanuvel'
    ],
    'pattern':'^([A-Z])[A-Za-z ]{0,49}$',
    'minLength':1,
    'maxLength':50
  },
  'emailId':{
    'title':'Email',
    'type':'string',
    'default':'',
    'examples':[
      'livingstonimmanuvel.m@gmail.com'
    ],
    'pattern':'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
  },
  'password':{
    'title':'Password',
    'type':'string',
    'default':'',
    'examples':[
      'Bhoopesh.1'
    ],
    'minLength':8,
    'maxLength':16,
    'pattern':'^[^\\s]{8,16}$'
  },
  'confirmPassword':{
    'title':'Confirmpassword',
    'type':'string',
    'default':'',
    'examples':[
      'Bhoopesh.1'
    ],
    'minLength':8,
    'maxLength':16,
    'pattern':'^[^\\s]{8,16}$'
  }
};

// Validation Schema
const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':[
    'firstName',
    'lastName',
    'emailId',
    'password',
    'confirmPassword'
  ],
  'properties':properties,
  'additionalProperties':false
};

/**
 * This Controller is for Handling Handyman Registration
 * @param {Request} req
 * @param {Response} res
 * @returns {response <JSON>} Json response with Status code and Message
 */
const registerAPI = async (req, res) => {

  try {

    const handymanInfo = req.body;

    const handymanfileDetails = req.files;

    // // Sending data to ajv Validation
    // ajv.ajvValidation(req.body, bodyJSONSchema);

    // // Calling RegisterUser Service
    const response = await handyman.register(handymanInfo, handymanfileDetails);

    // if (response.status === 'failed') return res.status(400).json({'error':response.message});

    // return res.status(201).json({'message':response.message, 'token':response.token});

    return res.json({'formData': req.body});

  } catch (error) {

    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {registerAPI};