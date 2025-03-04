const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/register');

// Properties
const properties = {
  'type':{
    'title':'Registeration type',
    'type':'string',
    'examples':['Individual'],
    'enum':['Individual', 'Business']
  },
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
    'pattern':'^[A-Za-z][A-Za-z ]{0,49}$',
    'minLength':1,
    'maxLength':50
  },
  'businessName':{
    'title':'businessName',
    'type':'string',
    'default':'',
    'examples':[
      'ABC corps'
    ],
    'pattern':'^[A-Za-z][A-Za-z., -]{1,49}$',
    'minLength':1,
    'maxLength':50
  },
  'businessType':{
    'title':'Business Type',
    'type':'string',
    'default':'',
    'examples':[
      'LLC'
    ],
    'enum':['LLC', 'Sole propriertorship', 'S-CORP', 'C-CORP']
  },
  'aboutMe':{
    '$id':'#root/aboutMe',
    'title':'About handyman',
    'type':'string',
    'default':'',
    'examples':[
      'I\'m your go-to problem-solver for all things related to home repairs and maintenance. Whether it\'s fixing a leaky faucet, patching drywall, installing shelves, or even doing small electrical or plumbing jobs — I handle it all'
    ],
    'pattern':'^(?!\\s)[\\S\\s]{2,255}$',
    'minLength':3,
    'maxLength':255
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
  'referralCode':{
    '$id':'#root/referralCode',
    'title':'Referral code',
    'type':'string',
    'default':'',
    'examples':[
      'WEWQ123'
    ],
    'pattern':'^.{1,10}$',
    'minLength':1,
    'maxLength':10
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
  },
  'serviceAreas':{
    '$id':'#root/serviceAreas',
    'title':'Service Areas',
    'type':'array',
    'default':[],
    'items':{
      '$id':'#root/serviceAreas/items',
      'title':'Items',
      'type':'object',
      'required':[
        'city',
        'state'
      ],
      'properties':{
        'city':{
          '$id':'#root/serviceAreas/items/city',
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
          '$id':'#root/serviceAreas/items/state',
          'title':'State',
          'type':'string',
          'default':'',
          'examples':[
            'California'
          ],
          'pattern':'^(?! )[A-Za-z ]{2,40}$',
          'minLength':2,
          'maxLength':40
        }
      }
    }
  },
  'licenseDetails':{
    '$id':'#root/licenseDetails',
    'title':'Licensedetails',
    'type':'object',
    'required':[
      'licenseType',
      'licenseNumber',
      'licenseIssuedDate',
      'licenseExpiryDate'
    ],
    'properties':{
      'licenseType':{
        '$id':'#root/licenseDetails/licenseType',
        'title':'License type',
        'type':'string',
        'examples':[
          1
        ],
        'pattern':'^.{1,10}$'
      },
      'licenseNumber':{
        '$id':'#root/licenseDetails/licenseNumber',
        'title':'License Number',
        'type':'string',
        'default':'',
        'examples':[
          '000123'
        ],
        'pattern':'^[a-zA-Z0-9-]+$',
        'minLength':5,
        'maxLength':10
      },
      'licenseIssuedDate':{
        '$id':'#root/licenseDetails/licenseIssuedDate',
        'title':'License Issued date',
        'type':'string',
        'default':'',
        'examples':[
          '25-02-2020'
        ],
        'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
      },
      'licenseExpiryDate':{
        '$id':'#root/licenseDetails/licenseExpiryDate',
        'title':'License expired date',
        'type':'string',
        'default':'',
        'examples':[
          '26-02-2025'
        ],
        'pattern':'^[0-9]{4}-[0-9]{2}-[0-9]{2}$'
      }
    }
  },
  'isBackgroundCheck':{
    '$id':'#root/isBackgroundCheck',
    'title':'Isbackgroundcheck',
    'type':'string',
    'examples':[
      true
    ],
    'default':true,
    'enum':['true', 'false']
  }

};

// Validation Schema
const bodyJSONSchema = {
  'title':'Root',
  'type':'object',
  'required':[
    'type',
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
  'if':{
    'properties':{'type':{'const':'Individual'}}
  },
  'then':{
    'required':['firstName', 'lastName']
  },
  'else':{
    'if':{'properties':{'type':{'const':'Business'}}},
    'then':{
      'required':['businessName', 'businessType']
    }
  },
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

    // Extract uploaded files from the request
    const handymanFileDetails = req.files;

    // Sending data to ajv Validation
    ajv.ajvValidation(handymanInfo, bodyJSONSchema);

    let idProofDocuments;

    // Check if the handyman is registering as an Individual
    if (handymanInfo.type === 'Individual') {
      idProofDocuments = handymanFileDetails.find((file) => file.fieldname === 'govtIdProof');

      if (!idProofDocuments) return res.status(404).json({'error':'Id proof is required'});

      // Ensure that business-related fields are not provided for Individual type
      if ( handymanInfo.businessName || handymanInfo.businessType ) return res.status(422).json({'error':'Business name and type are not required for Individual type'});
    }

    // Ensure that personal name fields are not provided for Business type
    if (handymanInfo.type === 'Business' && (handymanInfo.firstName || handymanInfo.lastName) ) return res.status(422).json({'error':'First name and Last Name are not required for Business type'});

    let licenseProofDocuments;

    // Check if license details are provided
    if (handymanInfo.licenseDetails) {
      licenseProofDocuments = handymanFileDetails.find((file) => file.fieldname === 'licenseProof');

      if (!licenseProofDocuments) return res.status(404).json({'error':'Please upload the license proof document'});
    }

    // Find the profile picture from the uploaded files
    const profilePicture = handymanFileDetails.find((file) => file.fieldname === 'profilePicture');

    // Call the register service with the provided information and files
    const response = await handyman.register(handymanInfo, idProofDocuments, licenseProofDocuments, profilePicture);

    return res.status(200).json({...response});

  } catch (error) {

    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {registerAPI};