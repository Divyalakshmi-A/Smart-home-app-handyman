const utils = require('./check-category-exists');
const handyman = require('./check-duplicate-categories');

/**
 * Validates and processes the handyman's services for update.
 * @param {object} db - Database connection.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferredServices - List of services with service_id and category_id.
 * @param {object} transaction - Database transaction object.
 * @returns {object} - Object containing services to upsert and pricing IDs to delete.
 * @throws {Error} - If validation fails or no active services remain.
 */
const updatePreferredServiceDetails = async (db, handyman_id, preferredServices, transaction) => {
  try {
  // Extract unique category IDs from the provided preferredServices array
    const categoryIds = [...new Set(preferredServices.map(service => service.category_id))];

    // Validate category IDs
    await utils.checkCategoryExists(db, categoryIds);

    // Check for duplicate category entries
    handyman.checkForDuplicateCategories(preferredServices);

    // Fetch existing services for the handyman
    const existingServices = await db.handymanServices.findAll({
      'where':{handyman_id},
      transaction
    });

    // Count active services before processing updates
    const activeServicesCount = existingServices.filter(service => service.is_active).length;

    // Create a Map for existing services
    const serviceDetails = new Map(existingServices.map(service => [service.category_id, service]));

    // Prepare data for upsert and delete
    const upsertServices = [];
    const deletePricingIds = [];
    let deactivatedCount = 0;

    for (const service of preferredServices) {
      const {service_id, category_id} = service;
      const existingService = serviceDetails.get(category_id);

      // Validate service_id if provided
      if (service_id && !existingServices.some(service => service.service_id === service_id)) throw {'status':400, 'message':'Service ID does not exist.'};
      
      /**
       * If category exists but is inactive, reactivate it
       * If category does not exist in DB, create a new entry
       * If service_id is given, deactivate it
       */
      if (!service_id && existingService && existingService.is_active === false) {
        upsertServices.push({handyman_id, 'service_id':existingService.service_id, category_id, 'is_active':true});
      } else if (!existingService) {
        upsertServices.push({handyman_id, 'service_id':null, category_id, 'is_active':true});
      } else if (service_id) {
        upsertServices.push({handyman_id, service_id, category_id, 'is_active':false});
        deletePricingIds.push(service_id);
        deactivatedCount++;
      } else {
        throw {'status':400, 'message':'Invalid Input.'};
      }
    }

    // Ensure at least one active service remains
    if (activeServicesCount - deactivatedCount <= 0) throw {'status':400, 'message':'Handyman must have at least one active service.'};
    
    return {upsertServices, deletePricingIds};
  } catch (err){
    throw err;
  }
};

module.exports = {updatePreferredServiceDetails};