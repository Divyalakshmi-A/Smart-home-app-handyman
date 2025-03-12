const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/store-insurance-details');

/**
 * Creates or updates a handyman's insurance details.
 * 
 * This function validates and processes the insurance details, ensuring that only one insurance entry 
 * exists per handyman. It also checks for duplicate entries and verifies that insurance dates are valid.
 * 
 * @param {Object} insuranceFile - The uploaded insurance file (optional).
 * @param {Object} insuranceData - The insurance details, including type, policy number, and dates.
 * @param {number} handymanId - The unique ID of the handyman.
 * @returns {Promise<Object>} - A response object containing a message and status code.
 * @throws {Object} - Throws an error if the operation fails.
 */
const createOrUpdateInsurance = async (insuranceFile, insuranceData, handymanId) => {
  // Initialize database models
  const db = await model.initializeModels();

  try {
    // Store or update insurance details in the database
    const response = await utils.storeHandymanInsuranceDetails(insuranceFile, insuranceData, handymanId, db);

    // Check if the operation was successful and return appropriate messages
    if (response) return {'message':'Insurance Details updated successfully', 'status':200};
    else if (response.handymanInsuranceDetail) return {'message':'Insurance Details Added successfully', 'status':200};
    else utils.throwError('Failed to update Insurance details', 400);

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error occurs while create or updating Insurance ', error);
    throw error;
  }
};

module.exports = {createOrUpdateInsurance};
