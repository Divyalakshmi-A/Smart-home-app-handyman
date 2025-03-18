const space = require('../../services/space/space-get-object');

/**
 * Gets insurance file to display
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} Id - The unique ID of the insurance.
 * @param {Object} db - Database instance containing models.
 * @returns {Object} - An object containing the insurance file.
 */
const insuranceFile = async (handyman_id, Id, db) => {
  try {
    // Get insurance file path from database
    const insuranceDetails = await db.handymanInsurance.findOne({
      'attributes':['liability_proof_path'],
      'where':{
        'insurance_id':Id,
        'handyman_id':handyman_id
      }
    });

    // Throw error if insurance file path not found
    if (!insuranceDetails) throw {'status':404, 'message':'Insurance details not found'};

    // Initialize a variable to store the insurance file
    let insuranceFile = null;

    // Get the insurance file from Digital Ocean
    insuranceFile = await space.getObjectFromSpace(insuranceDetails?.liability_proof_path);

    // Check if the file is a PDF
    const pdf = insuranceDetails?.liability_proof_path.split('.')[insuranceDetails?.liability_proof_path.split('.').length - 1];
    console.log("pdf: ", pdf);

    // If the file is a PDF, convert it to base64
    if (pdf === 'pdf') insuranceFile = `data:application/pdf;base64,${insuranceFile.buffer}`;

    return {'insurance':insuranceFile};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting insurance file: ${error}`);
    throw error;
  }
};

/**
 * Gets license file to display
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} Id - The unique ID of the insurance.
 * @param {Object} db - Database instance containing models.
 * @returns {Object} - An object containing the license file.
 */
const licenseFile = async (handyman_id, Id, db) => {
  try {

    // Get license file path from database
    const licenseDetails = await db.handymanLicense.findOne({
      'attributes':['license_file_path'],
      'where':{
        'license_id':Id,
        'handyman_id':handyman_id
      }
    });
    // Initialize a variable to store the license file
    let licenseFile = null;
    // Throw error if license file path not found
    if (!licenseDetails) throw {'status':404, 'message':'License details not found'};

    // Get the license file from Digital Ocean
    licenseFile = await space.getObjectFromSpace(licenseDetails?.license_file_path);
    // Check if the file is a PDF
    const pdf = licenseDetails?.license_file_path.split('.')[licenseDetails?.license_file_path.split('.').length - 1];

    // If the file is a PDF, convert it to base64
    if (pdf === 'pdf') licenseFile = `data:application/pdf;base64,${license.buffer}`;  
     
    return {'license':licenseFile};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting license file: ${error}`);
    throw error;
  }
};

/**
 * Gets certificate file to display
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} Id - The unique ID of the insurance.
 * @param {Object} db - Database instance containing models.
 * @returns {Object} - An object containing the certifiate file.
 */
const certificateFile = async (handyman_id, Id, db) => {
  try {

    // Get certificate file path from database
    const certificate = await db.handymanCertificate.findOne({
      'attributes':['certificate_file_path'], 
      'where':{
        'certificate_id':Id,
        'handyman_id':handyman_id
      }
    });
    if (!certificate) throw {'status':404, 'message':'Certificate not found'};
    let certificateFile = null;
    certificateFile = await space.getObjectFromSpace(certificate?.certificate_file_path);
    const pdf = certificate?.certificate_file_path.split('.')[certificate?.certificate_file_path.split('.').length - 1];
    if (pdf === 'pdf') certificateFile = `data:application/pdf;base64,${certificateFile.buffer}`;  
    
    return {'certificate':certificateFile};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting certificate file: ${error}`);
    throw error;
  }
};

/**
 * Gets identity file to display
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} Id - The unique ID of the insurance.
 * @param {Object} db - Database instance containing models.
 * @returns {Object} - An object containing the identity file.
 */
const identityFile = async (handyman_id, Id, db) => {
  try {
    // Get identity file path from database
    const identityDetails = await db.handymanInfo.findOne({
      'where':{'handyman_id':handyman_id},
      'attributes':['status', 'type'],
      'include':[
        {
          'model':db.handymanIdentity,
          'as':'identityDetails',
          'where':{'identity_id':Id},
          'attributes':['file_path']
        }
      ]
    });
    if (!identityDetails) throw {'status':404, 'message':'Identity details not found'};
    let identity = null;
    identity = await space.getObjectFromSpace(identityDetails?.identityDetails?.file_path);
    const identityFile = identityDetails?.identityDetails?.file_path.split('.')[identityDetails?.identityDetails?.file_path.split('.').length - 1];
    if (identityFile === 'pdf') identity = `data:application/pdf;base64,${identity.buffer}`;
    
    return {'identity':identity};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting identity file: ${error}`);
    throw error;
  }
};

module.exports = {insuranceFile, licenseFile, certificateFile, identityFile};