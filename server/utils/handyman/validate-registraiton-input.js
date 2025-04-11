const ISO6391 = require('iso-639-1');

/**
 * Validates the registration input for a handyman, ensuring required fields and file uploads are present
 * and properly structured based on whether the handyman is registering as an Individual or Business.
 *
 * @async
 * @function validateRegistrationInput
 * @param {Object} handymanInfo - The information provided by the handyman during registration.
 * @param {Object} handymanFileDetails - The files uploaded by the handyman during registration.
 * @returns {Promise<Object>} Resolves to an object containing validated documents (idProof, licenseProof, profilePicture).
 * @throws {Error} Responds with appropriate HTTP status codes and error messages for validation failures.
 */
const validateRegistrationInput = async (handymanInfo, handymanFileDetails) => {
  let idProofDocuments;

  // Check if the handyman's mobile number and alternate mobile number are the same
  if (handymanInfo?.mobileNumber === handymanInfo.alternateMobileNumber) throw {'message':'Mobile number and alternate mobile number should not be same', 'status':422};

  // Check if the handyman is registering as an Individual
  if (handymanInfo.type === 'Individual') {

    // Find the ID proof document from the uploaded files
    idProofDocuments = handymanFileDetails.filter((file) => file.fieldname === 'govtIdProof');

    if (idProofDocuments.length === 0) throw {'message':'Id proof is required', 'status':400};

    if (idProofDocuments.length > 1 ) throw {'message':'Limit exceeded. Only one Id proof can be uploaded', 'status':400};

    // Ensure that business-related fields are not provided for Individual type
    if ( handymanInfo.businessName || handymanInfo.businessType ) throw {'message':'Business name and type are not required for individual type', 'status':422};

  }

  // Ensure that personal name fields are not provided for Business type
  if (handymanInfo.type === 'Business' && (handymanInfo.firstName || handymanInfo.lastName)) throw {'message':'First name and Last Name are not required for Business type', 'status':422};

  const licenseProofDocuments = handymanFileDetails.filter((file) => file.fieldname === 'licenseProof');

  // Check if license proof is provided if any of licenseDetails are provided.
  if (handymanInfo.licenseDetails && licenseProofDocuments.length === 0 ) throw {'message':'Please upload the license proof document', 'status':400};

  // Check if the license proof document is provided more than once
  if (licenseProofDocuments.length > 1 ) throw {'message':'Limit exceeded. Only one license file can be uploaded', 'status':400};

  if (licenseProofDocuments.length === 1 && !handymanInfo.licenseDetails) throw {'message':'Please provide all the license details', 'status':400};

  // Find the profile picture from the uploaded files
  const profilePicture = handymanFileDetails.filter((file) => file.fieldname === 'profilePicture');

  // Check if the profile picture document is provided more than once
  if (profilePicture.length > 1) throw {'message':'Limit exceeded. Only one profile picture can be uploaded', 'status':400};

  // Validate languages given by handyman
  for (const lang of handymanInfo.languagesKnown) {
    if (!ISO6391.validate(lang)) throw {'message':`Invalid language code: ${lang}`, 'status':422};
  }

  return {'idProofDocuments':idProofDocuments?.[0], 'licenseProofDocuments':licenseProofDocuments?.[0], 'profilePicture':profilePicture?.[0]};
};

module.exports = {validateRegistrationInput};