/**
 * Check if given category IDs exist in the service_category table.
 * @param {object} db - Database connection object.
 * @param {Array<number>} categoryIds - The category IDs to validate.
 * @throws {Error} - If any category does not exist.
 */
const checkCategoryExists = async (db, categoryIds) => {
  try {
    // Fetch existing categories from the database that match the provided category IDs
    const existingCategories = await db.serviceCategory.findAll({
      'where':{'category_id':{[db.Sequelize.Op.in]:categoryIds}},
      'attributes':['category_id']
    });

    // Convert the result into a Set for quick lookup
    const existingCategoryIds = new Set(existingCategories.map(category => category.category_id));

    // Identify category IDs that are missing from the database
    const missingCategoryIds = categoryIds.filter(id => !existingCategoryIds.has(id));

    // If any categories are missing, throw an error
    if (missingCategoryIds.length > 0) throw {'status':400, 'message':'Service Categories do not exist'};

    return true;
  } catch (err) {
    throw err;
  }
};

/**
 * Checks for duplicate category_id values in the preferredServices array.
 * Ensures that a handyman does not select the same service category multiple times.
 * @param {Array<object>} preferredServices - List of preferred services containing category_id.
 * @throws {Error} - Throws an error if duplicate category_id values are found.
 * @returns {boolean} - Returns true if no duplicates are found.
 */
const checkForDuplicateCategories = (preferredServices) => {
  try {
    // Create a Set to track unique category_id values.
    const categorySet = new Set();
  
    // Iterate over each service in the preferredServices array.
    for (const service of preferredServices) {
      // If category_id is already in the Set, throw an error.
      if (categorySet.has(service.category_id)) throw {'status':400, 'message':'Duplicate service exists.'};
      
      // Add category_id to the Set to track its existence.
      categorySet.add(service.category_id);
    }

    // Return true if no duplicates are found.
    return true;
  } catch (err) {
    throw err;
  }
};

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
    await checkCategoryExists(db, categoryIds);

    // Check for duplicate category entries
    checkForDuplicateCategories(preferredServices);

    // Fetch existing services for the handyman
    const existingServices = await db.handymanServices.findAll({
      'where':{handyman_id},
      transaction
    });

    // Count active services before processing updates
    let activeServicesCount = existingServices.filter(service => service.is_active).length;

    // Create a Map for existing services
    const serviceDetails = new Map(existingServices.map(service => [service.category_id, service]));

    // Prepare data for upsert and delete
    const upsertServices = [];
    const deletePricingIds = [];
    let deactivatedCount = 0;
    let newlyActivatedCount = 0;

    /**
     * Process the handyman's services for update.
     * Reactivates inactive categories.
     * Creates new service entries if the category does not exist.
     * Deactivates services if a service_id is provided.
     * Ensures at least one active service remains.
     */
    for (const service of preferredServices) {
      const {service_id, category_id} = service;
      const existingService = serviceDetails.get(category_id);
    
      // Validate service_id if provided and ensure it's assigned to the correct category_id
      if (service_id) {
        const matchingService = existingServices.find(service => service.service_id === service_id);
        
        if (!matchingService) throw {'status':400, 'message':'Service ID does not exist.'};
                
        if (matchingService.category_id !== category_id)  throw {'status':400, 'message':'Service ID does not match the assigned category.'};

        // Fetch is_active from existing service.
        const serviceStatus = existingService?.is_active === false;
           
        // Prepare current values for comparison
        const currentValues = {
          'service_id':existingService?.service_id || null,
          'category_id':existingService?.category_id || null
        };
 
        // Prepare incoming values for comparison
        const incomingValues = {
          'service_id':service_id || null,
          'category_id':category_id || null
        };

        /**
         * Check if all current values match the incoming values.
         * This prevents unnecessary updates when no actual changes exist.
         */
        const isAllValuesMatch = Object.entries(currentValues).every(
          ([key, value]) => String(value) === String(incomingValues[key]));
 
        if (isAllValuesMatch && serviceStatus) throw {'status':400, 'message':'No changes to update.'};
      }

      /**
       * Case 1:
       * If the category exists but is currently inactive, reactivate it.
       * - This means the handyman had previously deactivated this service but wants it active again.
       * - Since we are reactivating, increment newlyActivatedCount.
       * Case 2:
       * If the category does not exist in the database, create a new entry.
       * - This means the handyman is adding a completely new service.
       * - Since this is a new activation, increment newlyActivatedCount.
       * Case 3:
       * If a `service_id` is provided, deactivate that service.
       * - This means the handyman is removing a service they previously had.
       * - Since we are deactivating a service, increment deactivatedCount.
       * - Also, store the `service_id` in `deletePricingIds` so we can remove related pricing info.
       * Case 4:
       * If none of the above conditions not satisfied, throw input is invalid.
       */
      if (!service_id && existingService && existingService.is_active === false) {
        upsertServices.push({
          handyman_id,
          'service_id':existingService.service_id,
          category_id,
          'is_active':true
        });
        newlyActivatedCount++;
      } else if (!existingService) {
        upsertServices.push({
          handyman_id,
          'service_id':null,
          category_id,
          'is_active':true
        });
        newlyActivatedCount++;
      } else if (service_id) {
        upsertServices.push({
          handyman_id,
          service_id,
          category_id,
          'is_active':false
        });
        deletePricingIds.push(service_id);
        deactivatedCount++;
      } else throw {'status':400, 'message':'Invalid Input.'};
    }
    if (newlyActivatedCount === 0){
      if (activeServicesCount - deactivatedCount <= 0) throw {'status':400, 'message':'Handyman must have at least one active service.'};
    }
    return {upsertServices, deletePricingIds};
  } catch (err) {
    throw err;
  }
};

/**
 * Executes the database queries required to update handyman service details.
 * @param {object} db - Database connection instance.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} upsertServices - List of services to insert or update.
 * @param {Array<number>} deletePricingIds - List of service IDs to remove pricing details.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any database operation fails.
 */
const updateServiceDetailsQuery = async (db, upsertServices, deletePricingIds) => {
  // Start a database transaction
  const transaction = await db.sequelize.transaction();

  try {
    /**
     *  Ensures that if a service already exists for the handyman (same category_id),
     *  it updates the 'is_active' status instead of inserting a duplicate record.
     *  Ensures correct activation/deactivation: If a service was previously inactive,
     *  this updates it to active instead of creating a new row.
     *  The updateOnDuplicate option in Sequelize specifies which fields to update if a row key already exists.
     *  Optimizes performance: Performs both insert and update in a single query,
     */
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
    console.error('Error executing service details update query:', err);
    throw err;
  }
};

module.exports = {checkCategoryExists, checkForDuplicateCategories, updateServiceDetailsQuery, updatePreferredServiceDetails};