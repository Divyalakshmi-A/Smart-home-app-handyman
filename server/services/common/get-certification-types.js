
const model = require('../../models/db-connection');

/**
 * Retrieves all certificate types from the database.
 *
 * @async
 * @function certificateTypes
 * @returns {Promise<Array<object>>} - A promise that resolves to an array of certificate type objects.
 * @throws {Error} - Throws an error if retrieval fails.
 */

const certificateTypes = async () => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Fetch certificate types with selected attributes
    const response = await db.certificationType.findAll({
      'attributes':['certification_type_id', 'certification_type']
    });

    console.log(response);
    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error retrieving certificate types', error);
    throw error;
  }
};

// Export the function for use in other modules
module.exports = {certificateTypes};
