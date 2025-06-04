const model = require('../../models/db-connection');

/**
 * Retrieves the lead charge amount set by the admin.
 * This function looks up the setting with the key "Lead Charge" and returns its value.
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

    // If not found, throw a 404 error
    if (!leadChargeDetails) throw {'status':400, 'error':'No lead charge has been assigned yet.'};

    return {
      'leadCharge':`$${leadChargeDetails.value}`
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error);
    throw error;
  }
};

module.exports = {getLeadCharge};