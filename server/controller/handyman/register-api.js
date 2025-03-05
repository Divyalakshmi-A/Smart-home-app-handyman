const ISO6391 = require('iso-639-1');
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
    'govtIdType',
    'govtIdNumber',
    'languagesKnown',
    'yearsOfExperience',
    'country'
  ],
  'properties':registerationProperties,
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

    let idProofDocuments;

    // Check if the handyman is registering as an Individual
    if (handymanInfo.type === 'Individual') {
      idProofDocuments = handymanFileDetails.find((file) => file.fieldname === 'govtIdProof');

      if (!idProofDocuments) return res.status(400).json({'error':'Id proof is required'});

      // Ensure that business-related fields are not provided for Individual type
      if ( handymanInfo.businessName || handymanInfo.businessType ) return res.status(422).json({'error':'Business name and type are not required for Individual type'});
    }

    // Ensure that personal name fields are not provided for Business type
    if (handymanInfo.type === 'Business' && (handymanInfo.firstName || handymanInfo.lastName) ) return res.status(422).json({'error':'First name and Last Name are not required for Business type'});

    let licenseProofDocuments;

    // Check if license proof is provided if any of licenseDetails are provided.
    if (handymanInfo.licenseDetails) {
      licenseProofDocuments = handymanFileDetails.find((file) => file.fieldname === 'licenseProof');

      if (!licenseProofDocuments) return res.status(404).json({'error':'Please upload the license proof document'});
    }

    // Find the profile picture from the uploaded files
    const profilePicture = handymanFileDetails.find((file) => file.fieldname === 'profilePicture');

    // Validate languages given by handyman
    for (const lang of handymanInfo.languagesKnown) {
      if (!ISO6391.validate(lang)) return res.status(422).json({'error':`Invalid language code: ${lang}`});
    }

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