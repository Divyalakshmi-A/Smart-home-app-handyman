const model = require('../../models/db-connection');

/**
 * Get all service categories from the database.
 * @returns {Array<object>} Returns all service category with their IDs.
 */
const getServiceCategories = async () => {
  try {
    // Call the function to retrieve the data models
    const db = await model.initializeModels();
    
    // Query to get all service category and their IDs
    const serviceCategoryDetails = await db.serviceCategory.findAll({
      'attributes':['category_id', 'category', 'file_path', 'is_active']
    });
    
    return {serviceCategoryDetails};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while get service categories', error);
    throw error;
  }
};

module.exports = {getServiceCategories};