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
    'pattern':'^[A-Za-z][A-Za-z ]{1,49}$',
    'minLength':1,
    'maxLength':50
  },
  'lastName':{
    'title':'Lastname',
    'type':'string',
    'default':'',
    'examples':[
      'Immanuvel'
    ],
    'pattern':'^^[A-Za-z][A-Za-z ]{1,49}$$',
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
  },
  'mobileNumber':{
    '$id':'#root/mobileNumber',
    'title':'Mobilenumber',
    'type':'string',
    'default':'',
    'examples':[
      '(123) 456-7890'
    ],
    'pattern':'^(\\+1\\s?)?(\\(?\\d{3}\\)?[-.\\s]?)?\\d{3}[-.\\s]?\\d{4}$'
  },
  'alternateMobileNumber':{
    '$id':'#root/alternateMobileNumber',
    'title':'AlternateMobilenumber',
    'type':'string',
    'default':'',
    'examples':[
      '(123) 456-7890'
    ],
    'pattern':'^(\\+1\\s?)?(\\(?\\d{3}\\)?[-.\\s]?)?\\d{3}[-.\\s]?\\d{4}$'
  },
  'addressLine1':{
    '$id':'#root/addressline1',
    'title':'Addressline1',
    'type':'string',
    'default':'',
    'examples':[
      '1/23, xyz apartments'
    ],
    'pattern':'^.{5,255}$',
    'minLength':5,
    'maxLength':255
  },
  'addressLine2':{
    '$id':'#root/addressline2',
    'title':'Addressline2',
    'type':'string',
    'default':'',
    'examples':[
      'abc street'
    ],
    'pattern':'^.{5,255}$',
    'minLength':5,
    'maxLength':255
  },
  'city':{
    '$id':'#root/city',
    'title':'City',
    'type':'string',
    'default':'',
    'examples':[
      'Los Angeles'
    ],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'state':{
    '$id':'#root/state',
    'title':'State',
    'type':'string',
    'default':'',
    'examples':[
      'California'
    ],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'country':{
    '$id':'#root/country',
    'title':'Country',
    'type':'string',
    'default':'',
    'examples':[
      'US'
    ],
    'pattern':'^(?! )[A-Za-z ]{2,40}$',
    'minLength':2,
    'maxLength':40
  },
  'postalCode':{
    '$id':'#root/postalCode',
    'title':'Postalcode',
    'type':'string',
    'default':'',
    'examples':['90001'],
    'pattern':'^[0-9]+$',
    'minLength':4,
    'maxLength':5
  },
  'providingServices':{
    '$id':'#root/providingServices',
    'title':'Providingservices',
    'type':'array',
    'default':[],
    'items':{
      '$id':'#root/providingServices/items',
      'title':'Items',
      'type':'string',
      'default':'',
      'examples':[
        'DeviceConfiguration'
      ],
      'pattern':'^[0-9]+$',
      'minLength':1,
      'maxLength':6
    }
  },
  'govtIdType':{
    '$id':'#root/govtIdType',
    'title':'Govtidtype',
    'type':'string',
    'default':'',
    'examples':[
      '1'
    ],
    'pattern':'^[0-9]+$',
    'minLength':1,
    'maxLength':6
  },
  'govtIdNumber':{
    '$id':'#root/govtIdNumber',
    'title':'Govtidnumber',
    'type':'string',
    'default':'',
    'examples':[
      '78945612313'
    ],
    'pattern':'^.{1,20}$',
    'minLength':1,
    'maxLength':20
  },
  'languagesKnown':{
    '$id':'#root/languagesKnown',
    'title':'Languagesknown',
    'type':'array',
    'default':[],
    'items':{
      '$id':'#root/languagesKnown/items',
      'title':'Items',
      'type':'string',
      'default':'',
      'examples':[
        'English'
      ],
      'pattern':'^.{1,40}$',
      'minLength':1,
      'maxLength':40
    }
  },
  'yearOfExperience':{
    '$id':'#root/yearOfExperience',
    'title':'Yearofexperience',
    'type':'string',
    'default':'',
    'examples':[
      '1'
    ],
    'pattern':'^.*$'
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
    'confirmPassword',
    'mobileNumber',
    'addressLine1',
    'city',
    'state',
    'postalCode',
    'providingServices',
    'govtIdType',
    'govtIdNumber',
    'languagesKnown',
    'yearOfExperience',
    'country'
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

    const handymanIdProoffileDetails = req.files;

    // Sending data to ajv Validation
    ajv.ajvValidation(handymanInfo, bodyJSONSchema);

    const idProofDocuments = handymanIdProoffileDetails.find((file) => file.fieldname === 'govtIdProof');

    if (!idProofDocuments) return res.status(404).json({'error':'Id proof is required'});
    // calls register service
    const response = await handyman.register(handymanInfo, idProofDocuments);

    return res.status(200).json({...response});

  } catch (error) {

    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {registerAPI};