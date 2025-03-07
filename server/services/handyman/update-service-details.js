const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/update-service-details');

/**
 * Updates the handyman's service details based on their selected service areas.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferredServices - Array of preferred services containing service_id and category_id.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any validation fails or a database operation fails.
 */
const updateServiceDetails = async (handyman_id, preferredServices) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();
    
    // Process and validate service updates
    const {upsertServices, deletePricingIds} = await handyman.updatePreferredServiceDetails(db, handyman_id, preferredServices);

    // Call the query function to perform create or update handyman service details.
    const updatedServiceDetails =  await handyman.updateServiceDetailsQuery(db, upsertServices, deletePricingIds);
    return updatedServiceDetails;

  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error updating service details:', err);
    throw err;
  }
};

module.exports = {updateServiceDetails};