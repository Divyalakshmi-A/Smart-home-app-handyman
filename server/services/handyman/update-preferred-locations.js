const utils = require('../../utils/handyman/check-existing-preferred-locations');
const validate = require('../../utils/handyman/validate-cities-in-state-list');
const handyman = require('../../utils/handyman/check-duplicate-preferred-locations');

/**
 * Process user preferredLocations and update or delete entries based on the selection.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferredLocations - Array of user preferredLocations containing service_area_id, state, city.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any database operation fails.
 */
const updatePreferredLocations = async (handyman_id, preferredLocations, db, transaction) => {

  try {
    // Initialize empty array for create or delete operations
    const createPreferredLocations = [];
    const deletePreferredLocations = [];

    // Fetch existing preferred locations count for the handyman
    const existingLocationsCount = await db.handymanServiceArea.count({
      'where':{handyman_id}
    });

    // Validate each preferred location's postal code
    for (const location of preferredLocations) {
      // Call this function to validate state along with city.
      validate.validateCitiesInStateList(preferredLocations);

      const {service_area_id, state, city} = location;

      if (!service_area_id) {

        // Call this function to check for duplicate entries.
        await handyman.checkForDuplicateEntries(preferredLocations);

        // Check for duplicate entry before inserting
        const isLocationExists = await utils.isDuplicateEntry(db, handyman_id, state, city);

        if (isLocationExists) throw {'status':400, 'message':'Location already exists.'};

        // Add to bulk insert list
        createPreferredLocations.push({
          handyman_id,
          state,
          city
        });
      } else if (service_area_id) {
        // Validate service_area_id before deleting
        const existingServiceArea = await db.handymanServiceArea.findOne({
          'where':{service_area_id, handyman_id}
        });
  
        if (!existingServiceArea) throw {'status':400, 'message':'Invalid service area ID.'};
            
        deletePreferredLocations.push(service_area_id);
      }
    }
    
    // Ensure at least one preferred location remains
    const remainingLocationsCount = existingLocationsCount - deletePreferredLocations.length;
    if (remainingLocationsCount === 0 && createPreferredLocations.length === 0) throw {'status':400, 'message':'You must have at least one preferred location.'};
        
    // Bulk insert new records
    if (createPreferredLocations.length > 0) await db.handymanServiceArea.bulkCreate(createPreferredLocations, {transaction});

    // Delete unselected records
    if (deletePreferredLocations.length > 0) {
      await db.handymanServiceArea.destroy({
        'where':{handyman_id, 'service_area_id':deletePreferredLocations},
        transaction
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