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
    /**
     * Extract unique category IDs from the provided preferredServices array.
     * This ensures we only validate each category once.
     */
    const categoryIds = [...new Set(preferredServices.map(service => service.category_id))];

    // Validate that all category IDs exist in the database
    await utils.checkCategoryExists(db, categoryIds);

    // Check for duplicate category entries in the provided services list
    handyman.checkForDuplicateCategories(preferredServices);

    /**
     * Retrieve the handyman's existing services from the database.
     * These services are stored in a Map for quick lookups based on category_id.
     */
    const existingServices = await db.handymanServices.findAll({
      'where':{handyman_id},
      transaction
    });

    // Create a Map to store existing services with category_id as the key.
    const serviceDetails = new Map(existingServices.map(service => [service.category_id, service]));

    // Extract all existing service_ids to validate existence
    const existingServiceIds = new Set(existingServices.map(service => service.service_id));

    // Arrays to store services that need to be created, updated, or deleted
    const createServices = [];
    const updateServices = [];
    const deletePricingIds = [];

    /**
     * Iterate through the preferred services and determine the appropriate action:
     * If the service exists but is inactive, mark it as active.
     * If the service does not exist, create a new entry.
     * If a service_id is provided, mark the service as inactive and remove pricing details.
     */
    for (const service of preferredServices) {
      const {service_id, category_id} = service;
      const existingService = serviceDetails.get(category_id);

      // If service_id exists but is not in the database, throw an error
      if (service_id && !existingServiceIds.has(service_id)) throw {'status':400, 'message':'Service ID does not exist.'};
      
      // If the service is already inactive, throw an error to prevent unnecessary updates
      if (service_id && existingService && existingService.is_active === false) throw {'status':400, 'message':'Service inactive. No changes needed.'};
      
      if (!service_id && existingService) updateServices.push({handyman_id, category_id, 'is_active':true});
      else if (!service_id && !existingService) createServices.push({handyman_id, category_id, 'is_active':true});
      else if (service_id) {
        updateServices.push({handyman_id, service_id, 'is_active':false});
        deletePricingIds.push(service_id);
      }
    }

    /**
     * Insert new services into the handymanServices table in bulk.
     * This minimizes database queries and improves performance.
     */
    if (createServices.length > 0) await db.handymanServices.bulkCreate(createServices, {transaction});
    
    /**
     * Update existing services in bulk by setting their is_active status.
     * Uses Promise.all to execute multiple update operations concurrently.
     */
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

    /**
     * Remove pricing details for services that are being deactivated.
     * This ensures that pricing records do not exist for inactive services.
     */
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