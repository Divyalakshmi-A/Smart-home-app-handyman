const model = require('../../models/db-connection');

/**
 * Fetch the lead charge from admin_settings table.
 * This function retrieves the admin-defined "LeadCharge" value from the database.
 * 
 * @returns {{ leadCharge: object }} - The raw Sequelize object representing the lead charge setting.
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
    if (!leadChargeDetails) throw {'status':404, 'error':'Lead charge not set yet.'};

    return {
      'leadCharge':`$${leadChargeDetails.value}`
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {getLeadCharge};