const model = require('../../models/db-connection');

/**
 * Get all government identity types from the database based on the type.
 * @param {string} type - Type of identity (Business or Individual).
 * @returns {Array<object>} Returns filtered government identity types.
 */
const getIdentityTypes = async (type) => {
  try {
    // Call the function to retrieve the data models
    const db = await model.initializeModels();

    // Query to get filtered identity types
    const identityTypeDetails = await db.identityType.findAll({
      'attributes':['identity_type_id', 'identity_type', 'type'],
      'where':{'type':type}
    });

    if (!identityTypeDetails.length) {
      throw {'message':'No identity types found for the given type.', 'status':404};
    }

    return {identityTypeDetails};
  } catch (error) {
    throw error;
  }
};

module.exports = {getIdentityTypes};
