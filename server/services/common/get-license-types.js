
const model = require('../../models/db-connection');

/**
 * Retrieves all license types from the database.
 *
 * @async
 * @function licenseTypes
 * @returns {Promise<Array<object>>} - A promise that resolves to an array of license type objects.
 * @throws {Error} - Throws an error if retrieval fails.
 */

const licenseTypes = async () => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch license types with selected attributes
    const response = await db.licenseType.findAll({
      'attributes':['license_type_id', 'license_type']
    });

    console.log(response);
    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving license types', error);
    throw error;
  }
};

// Export the function for use in other modules
module.exports = {licenseTypes};
