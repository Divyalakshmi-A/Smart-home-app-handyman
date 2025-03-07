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

  // Check if the handyman is registering as an Individual
  if (handymanInfo.type === 'Individual') {
    idProofDocuments = handymanFileDetails.find((file) => file.fieldname === 'govtIdProof');

    if (!idProofDocuments) return res.status(400).json({'error':'Id proof is required'});

    // Ensure that business-related fields are not provided for Individual type
    if ( handymanInfo.businessName || handymanInfo.businessType ) return res.status(422).json({'error':'Business name and type are not required for individual type'});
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

  return {'idProofDocuments':idProofDocuments, 'licenseProofDocuments':licenseProofDocuments, 'profilePicture':profilePicture};
};

module.exports = {validateRegistrationInput};