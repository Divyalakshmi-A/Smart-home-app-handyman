const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/check-category-exists');
const handyman = require('../../utils/handyman/check-duplicate-categories');

/**
 * Updates the handyman's service details based on their selected preferences.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferredServices - Array of preferred services containing service_id, category_id, and is_active status.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any database operation fails.
 */
const updateServicesDetails = async (handyman_id, preferredServices) => {
  
  // Initialize database models
  const db = await model.initializeModels();
  
  // Start transaction
  const transaction = await db.sequelize.transaction();

  try {
    /**
     * Retrieves the handyman's current services from the database.
     * Stores them in a Map for quick lookup based on category_id.
     */
    const existingServices = await db.handymanServices.findAll({
      'where':{handyman_id},
      transaction
    });

    const serviceDetails = new Map();
    for (const service of existingServices) {
      serviceDetails.set(service.category_id, service);
    }

    /**
     * Ensures each category_id in preferredServices exists in the database.
     * Checks for duplicate categories in the provided service list.
     */
    handyman.checkForDuplicateCategories(preferredServices);

    // Validate each category_id
    await Promise.all(preferredServices.map(({category_id}) => utils.CheckCategoryExists(db, category_id)));

    // Initialize empty array for create or update operations
    const createServices = [];
    const updateServices = [];

    for (const service of preferredServices) {
      const {service_id, category_id} = service;
      const existingService = serviceDetails.get(category_id);

      /**
       * If the service exists but is inactive, mark it as active
       * If the service does not exist, create a new entry with is_active = true
       * If a service_id is provided, mark the service as inactive
       */
      if (!service_id && existingService) updateServices.push({handyman_id, category_id, 'is_active':true});
      else if (!service_id && !existingService) createServices.push({handyman_id, category_id, 'is_active':true});
      else if (service_id) updateServices.push({handyman_id, service_id, 'is_active':false});
    }
   
    // BulkCreate for inserting multiple new services in one query..
    if (createServices.length > 0) await db.handymanServices.bulkCreate(createServices, {transaction});
    
    //  Update using Promise.all to update multiple services concurrently.
    if (updateServices.length > 0) {
      const updatePromises = updateServices.map(service => db.handymanServices.update(
        {'is_active':service.is_active},
        {
          'where':{
            'handyman_id':service.handyman_id,
            ...(service.category_id && {'category_id':service.category_id}),
            ...(service.service_id && {'service_id':service.service_id})
          },
          transaction
        }
      )
      );
      await Promise.all(updatePromises);
    }

    // Commit the transaction if all operations succeed
    await transaction.commit();
    return {'message':'Service details updated successfully.'};
  } catch (err) {
    // Rollback transaction in case of an error
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error updating service details:', err);
    throw err;
  }
};

module.exports = {updateServicesDetails};