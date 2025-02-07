
const model = require('../../models/db-connection');

/**
 * Retrieves all insurance types from the database.
 *
 * @async
 * @function insuranceTypes
 * @returns {Promise<Array<object>>} - A promise that resolves to an array of insurance type objects.
 * @throws {Error} - Throws an error if retrieval fails.
 */

const insuranceTypes = async () => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch insurance types with selected attributes
    const response = await db.insuranceType.findAll({
      'attributes':['insurance_type_id', 'insurance_type']
    });

    console.log(response);
    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving insurance types', error);
    throw error;
  }
};

// Export the function for use in other modules
module.exports = {insuranceTypes};
