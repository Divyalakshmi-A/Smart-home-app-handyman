const model = require('../../models/db-connection');

/**
 * Updates the status of a service category to either active or inactive.
 * @param {number} categoryId - The ID of the service category to update.
 * @returns {Promise<Object>} - Response message for the update status.
 */
const updateServiceCategory = async (categoryId) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();
    
    // Get the service category details
    const category = await db.serviceCategory.findOne({
      'where':{'category_id':categoryId}
    });
    
    // If category does not exist, throw an error
    if (!category) throw {'status':400, 'message':'Service category not found'};

    // Check if the category is already active, if so set it to inactive and vice versa
    const updatedIsActive = !category.is_active;

    // Update the category status to active/inactive
    await category.update({'is_active':updatedIsActive});

    return {'message':`{${category.service_name}} service is now ${updatedIsActive ? 'active' : 'inactive'}`};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed in updateCategoryStatus service:', error);
    throw error;
  }
};

module.exports = {updateServiceCategory};