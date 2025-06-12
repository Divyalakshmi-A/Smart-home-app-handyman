const model = require('../../models/db-connection');

/**
 * This function Gets the lead charge value set by the admin from the database.
 * Returns the amount if found, otherwise throws an error.
 * 
 * @returns {Object} - An object containing the lead charge value.
 * @throws {object} - Error with HTTP status code and message if not found.
 */
const getLeadCharge = async () => {
  try {
    // Initialize Sequelize models
    const db = await model.initializeModels();

    /**
     * Fetch the lead charge from adminSettings table by searching for the record with key 'Lead Charge'.
     * This assumes 'key' is a unique identifier for different admin settings.
     */
    const leadChargeDetails = await db.adminSettings.findOne({
      'where':{'key':'Lead Charge'}
    });

    // If leadCharge not configured, return the default lead charge value of "10" with a "$" symbol prefixed to indicate currency
    if (!leadChargeDetails) return {
      'leadCharge':'$10'
    };

    // Return the lead charge value with a "$" symbol prefixed to indicate currency
    return {
      'leadCharge':`$${leadChargeDetails.value}`
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error occurred while fetching lead charge:', error);
    throw error;
  }
};

module.exports = {getLeadCharge};