const model = require('../../models/db-connection');

/**
 * Get all service category from the database.
 * @returns {Array<object>} Returns all service category with their IDs.
 */
const getServiceCategory = async () => {
  try {
    // Call the function to retrieve the data models
    const db = await model.initializeModels();
    
    // Query to get all service category and their IDs
    const serviceCategoryDetails = await db.serviceCategory.findAll({
      'attributes':['category_id', 'category']
    });
    
    return {serviceCategoryDetails};
  } catch (error) {
    throw error;
  }
};

module.exports = {getServiceCategory};