const dbmodel = require('../../models/db-connection');
const utils = require('../../utils/handyman/get-space-documents');

/**
 * Get document file from Digital Ocean
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {string} type - The type of document to retrieve.
 * @param {number} id - The unique ID of the document.
 * @returns {Object} - An object containing the document file.
 * @throws {Object} Throws an error if the document file is not found.
 */
const getSpaceDocuments = async (handyman_id, type, id) => {
  try {
    // Initialize models
    const db = await dbmodel.initializeModels();

    // Switch case to handle different document types
    switch (type) {

    // Get insurance file
    case 'insurance':
      return await utils.insuranceFile(handyman_id, id, db);

    // Get license file
    case 'license': 
      return await utils.licenseFile(handyman_id, id, db);

    // Get certificate file
    case 'certificate':
      return await utils.certificateFile(handyman_id, id, db);

    // Get identity file
    case 'identity':
      return await utils.identityFile(handyman_id, id, db);

    // Invalid document type
    default:
      throw {'status':400, 'message':'Invalid document type'};
    }

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error getting ${type} file: ${error}`);
    if (error.name === 'NoSuchKey') throw {'status':400, 'message':'File not found in the space.'};
    throw error;
  }
};

module.exports = {getSpaceDocuments};
