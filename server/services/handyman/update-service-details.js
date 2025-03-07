const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/update-preferred-service-details');

/**
 * Updates the handyman's service details based on their selected service areas.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferredServices - Array of preferred services containing service_id and category_id.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any validation fails or a database operation fails.
 */
const updateServiceDetails = async (handyman_id, preferredServices) => {
  // Initialize database models
  const db = await model.initializeModels();
  
  // Start a database transaction
  const transaction = await db.sequelize.transaction();

  try {
    // Process and validate service updates
    const {upsertServices, deletePricingIds} = await handyman.updatePreferredServiceDetails(db, handyman_id, preferredServices, transaction);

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
    console.error('Error updating service details:', err);
    throw err;
  }
};

module.exports = {updateServiceDetails};