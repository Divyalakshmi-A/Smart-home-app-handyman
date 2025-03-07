/**
 * Check if given category IDs exist in the service_category table.
 * @param {object} db - Database connection object.
 * @param {Array<number>} categoryIds - The category IDs to validate.
 * @throws {Error} - If any category does not exist.
 */
const checkCategoryExists = async (db, categoryIds) => {
  try {
    const existingCategories = await db.serviceCategory.findAll({
      'where':{'category_id':{[db.Sequelize.Op.in]:categoryIds}},
      'attributes':['category_id']
    });

    const existingCategoryIds = new Set(existingCategories.map(cat => cat.category_id));
    const missingCategoryIds = categoryIds.filter(id => !existingCategoryIds.has(id));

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
      } else {
        throw {'status':400, 'message':'Invalid Input.'};
      }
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
    // Perform bulk upsert operation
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