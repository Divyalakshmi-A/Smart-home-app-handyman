const space = require('../../services/space/space-get-object');

/**
 * Gets file from Digital Ocean Space and converts to base64
 * @param {string} file_path - The file path in the Digital Ocean Space. 
 * @returns {string} Buffer 
 */
const fileFromSpace = async (file_path) => {
  try {

    console.log(file_path, "file path");

    console.log(await space.getObjectFromSpace(file_path), "file from space");
    // Initialize variables
    let file = null;

    
    // Get file from Digital Ocean Space
    file = await space.getObjectFromSpace(file_path);

    if (!file) throw {'status':404, 'message':'File not found in space'};

    /**
     * Extracts the file extension from the file_path by splitting it at the '.' character 
     * And accessing the last element, which represents the file extension (e.g., 'pdf', 'jpeg').
     */
    const pdf = file_path.split('.')[file_path.split('.').length - 1];

    // Convert file to base64 if file type is pdf
    if (pdf === 'pdf') file = `data:application/pdf;base64,${file.buffer}`;
    return file;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting file from space: ${error}`);
    throw error;
  } 
};

/**
 * Gets insurance file to display
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {number} Id - The unique ID of the insurance.
 * @param {Object} db - Database instance containing models.
 * @returns {Object} - An object containing the insurance file.
 * @throws {Error} Throws an error if the insurance file is not found.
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
    if (!insuranceDetails) throw {'status':404, 'message':'Insurance filepath not found'};

    // Passing the file path to the fileFromSpace function to get the file buffer
    const insuranceFile = await fileFromSpace(insuranceDetails?.liability_proof_path);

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
 * @throws {Error} Throws an error if the license file is not found.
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

    // Throw error if license file path not found
    if (!licenseDetails) throw {'status':404, 'message':'License filepath not found'};

    // Passing the file path to the fileFromSpace function to get the file buffer
    const licenseFile = await fileFromSpace(licenseDetails?.license_file_path);

    if (!licenseFile) throw {'status':404, 'message':'License file not found'};
     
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
 * @throws {Error} Throws an error if the certificate file is not found.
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
    if (!certificate) throw {'status':404, 'message':'Certificate filepath not found'};
  
    // Passing the file path to the fileFromSpace function to get the file buffer
    const certificateFile = await fileFromSpace(certificate?.certificate_file_path);   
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
 * @throws {Error} Throws an error if the identity file is not found.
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
    if (!identityDetails) throw {'status':404, 'message':'Identity filepath not found'};
   
    // Passing the file path to the fileFromSpace function to get the file buffer
    const identity = await fileFromSpace(identityDetails?.identityDetails?.file_path);
    
    return {'identity':identity};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting identity file: ${error}`);
    throw error;
  }
};

module.exports = {insuranceFile, licenseFile, certificateFile, identityFile};