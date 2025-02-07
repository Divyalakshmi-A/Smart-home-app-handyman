const model = require('../../models/db-connection');

/**
 * Get all government identity types from the database.
 * @returns {Array<object>} Returns all government identity types with their IDs.
 */
const getIdentityTypes = async () => {
  try {
    // Call the function to retrieve the data models
    const db = await model.initializeModels();
    
    // Query to get all identity type and their IDs
    const identityTypeDetails = await db.identityType.findAll({
      'attributes':['identity_type_id', 'identity_type']
    });
    
    return {identityTypeDetails};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while get government identity type', error);
    throw error;
  }
};

module.exports = {getIdentityTypes};