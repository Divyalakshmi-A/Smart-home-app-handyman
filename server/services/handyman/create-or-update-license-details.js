const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/store-license-details');
const { login } = require('./login');

/**
 * Create or update a handyman's portfolio.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {Object} portfolioDetails - Details of the portfolio, including title and description.
 * @param {Object} [file] - The uploaded file object.
 * @returns {Promise<Object>} A message indicating success or failure.
 * @throws {Error} Throws an error if the operation fails.
 */
const createOrUpdateLicenseDetails = async (licenseFileDocument, handymanLicenseInfo, handymanId) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Start a transaction to ensure data consistency
    const transaction = await db.sequelize.transaction();

    const response = await utils.storeHandymanLicenseDetails(licenseFileDocument, handymanLicenseInfo, handymanId, db, transaction);
    console.log(response);

    // Commit the transaction
    await transaction.commit();
    return response;

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while create or updating handyman portfolio:', error);
    throw (error);
  }
};

module.exports = {createOrUpdateLicenseDetails};