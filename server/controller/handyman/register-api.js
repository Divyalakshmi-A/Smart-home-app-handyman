const ajv = require('../../services/common/ajv-validation');
const handyman = require('../../services/handyman/register');
const {registerationProperties} = require('../../ajv-validation/register-api-ajv');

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
    'serviceAreas',
    'govtIdType',
    'govtIdNumber',
    'languagesKnown',
    'yearsOfExperience',
    'country'
  ],
  'properties':registerationProperties,
  'additionalProperties':false,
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
  }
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
    ajv.ajvValidation({...handymanInfo, handymanFileDetails}, bodyJSONSchema);

    // Call the register service with the provided information and files
    const response = await handyman.register(handymanInfo, handymanFileDetails);

    return res.status(200).json({...response});

  } catch (error) {

    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {registerAPI};