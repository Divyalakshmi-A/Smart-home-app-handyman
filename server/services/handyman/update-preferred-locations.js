const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/check-existing-preferred-locations');
const validate = require('../../utils/handyman/validate-state-in-cities');
const handyman = require('../../utils/handyman/check-duplicate-preferred-locations');

/**
 * Process user preferences and update or delete entries based on the selection.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferences - Array of user preferences containing service_area_id, state, city.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any database operation fails.
 */
const updatePreferredLocations = async (handyman_id, preferences) => {
  try {
    // Initialize database models
    const db = await model.initializeModels();

    // Initialize empty array for create or delete operations
    const createPreferredLocations = [];
    const deletePreferredLocations = [];
    
    // Validate each preferred location's postal code
    for (const location of preferences) {

      // Call this function to validate state along with city.
      validate.validateStateInCities(location.state, location.city);

      const {service_area_id, state, city} = location;

      if (!service_area_id) {

        // Call this function to check for duplicate entries.
        await handyman.checkForDuplicateEntries(preferences);

        // Check for duplicate entry before inserting
        const exists = await utils.isDuplicateEntry(db, handyman_id, state, city);

        if (exists) throw {'status':400, 'message':'Location Already Exists.'};
        
        // Add to bulk insert list
        createPreferredLocations.push({
          handyman_id,
          state,
          city
        });
      } else if (service_area_id) {
        deletePreferredLocations.push(service_area_id);
      }
    }

    // Bulk insert new records
    if (createPreferredLocations.length > 0) await db.handymanServiceArea.bulkCreate(createPreferredLocations);
    
    // Delete unselected records
    if (deletePreferredLocations.length > 0) {
      await db.handymanServiceArea.destroy({
        'where':{handyman_id, 'service_area_id':deletePreferredLocations}
      });
    }

    return {'message':'Preferred locations updated successfully.'};
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error updating preferred locations:', err);
    throw err;
  }
};

module.exports = {updatePreferredLocations};