const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/check-category-exists');
const handyman = require('../../utils/handyman/check-duplicate-categories');

/**
 * Updates the handyman's service details based on their selected service areas.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferredServices - Array of preferred services containing service_id and category_id.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any database operation fails.
 */
const updateServicesDetails = async (handyman_id, preferredServices) => {
  // Initialize database models
  const db = await model.initializeModels();
  
  // Start a database transaction for atomicity
  const transaction = await db.sequelize.transaction();

  try {
    // Extract unique category IDs from the provided preferredServices array
    const categoryIds = [...new Set(preferredServices.map(service => service.category_id))];

    // Validate that all category IDs exist in the database
    await utils.checkCategoryExists(db, categoryIds);

    // Check for duplicate category entries in the provided services list
    handyman.checkForDuplicateCategories(preferredServices);

    // Fetch existing services for the handyman from the database
    const existingServices = await db.handymanServices.findAll({
      'where':{handyman_id},
      transaction
    });

    // Create a Map to store existing services with category_id as the key.
    const serviceDetails = new Map(existingServices.map(service => [service.category_id, service]));

    // Prepare an array for upsert and delete operations
    const upsertServices = [];
    const deletePricingIds = [];

    for (const service of preferredServices) {
      const {service_id, category_id} = service;
      const existingService = serviceDetails.get(category_id);

      // If service_id exists but is not in the database, throw an error
      if (service_id && !existingServices.some(service => service.service_id === service_id)) throw {'status':400, 'message':'Service ID does not exist.'};
      
      /**
       * If category exists but is inactive, reactivate it
       * If category does not exist in DB, create a new entry
       * If service_id is given, deactivate it
       */
      if (!service_id && existingService && existingService.is_active === false) {
        upsertServices.push({
          handyman_id,
          'service_id':existingService.service_id,
          category_id,
          'is_active':true
        });
      } else if (!existingService) {
        upsertServices.push({
          handyman_id,
          'service_id':null, 
          category_id,
          'is_active':true
        });
      } else if (service_id) {
        upsertServices.push({
          handyman_id,
          service_id,
          category_id,
          'is_active':false
        });
        deletePricingIds.push(service_id); 
      }
    }

    // Use bulkCreate with updateOnDuplicate to perform upsert in a single query
    if (upsertServices.length > 0) {
      await db.handymanServices.bulkCreate(upsertServices, {
        'updateOnDuplicate':['is_active'],
        transaction
      });
    }

    // Delete pricing details for deactivated services
    if (deletePricingIds.length > 0) {
      await db.handymanPricing.destroy({
        'where':{'service_id':deletePricingIds},
        transaction
      });
    }

    // Commit the transaction to apply all changes
    await transaction.commit();
    return {'message':'Service details updated successfully.'};

  } catch (err) {
    // Roll back the transaction in case of an error
    await transaction.rollback();
    // eslint-disable-next-line no-console
    console.error('Error updating service details:', err);
    throw err;
  }
};

module.exports = {updateServicesDetails};