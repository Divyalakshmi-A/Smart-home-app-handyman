const model = require('../../models/db-connection');
const utils = require('../../utils/handyman/check-duplicate-preferred-locations');
const validate = require('../../utils/handyman/validate-postal-code');

/**
 * Process user preferences and update or delete entries based on the selection.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<object>} preferences - Array of user preferences containing service_area_id, state, city, and is_selected.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any database operation fails.
 */
const updatePreferredLocations = async (handyman_id, preferences) => {
  try {
    const db = await model.initializeModels();

    // Fetch all service_ids for the given handyman_id
    const handymanServices = await db.handymanServices.findAll({
      'where':{handyman_id},
      'attributes':['service_id'],
      'raw':true
    });

    const validServiceIds = handymanServices.map(service => service.service_id);

    if (validServiceIds.length === 0) throw {'status':400, 'message':'No service found for the given handyman'};


    // Filter valid preferences (removes invalid service_id requests)
    const validPreferences = preferences.filter(location => validServiceIds.includes(location.service_id));

    if (validPreferences.length === 0) throw {'status':400, 'message':'No valid service_id found in preferences.'};

    // Validate each preferred location's postal code
    for (const location of validPreferences) {
      validate.validatePostalCode(location.state, location.city, location.postal_code);
    }
    
    // Separate entries for bulk operations
    const newEntries = [];
    const toDelete = [];

    for (const location of validPreferences) {
      const {service_area_id, service_id, state, city, postal_code, is_active, is_selected} = location;
      // if (is_selected) {
      const exists = await utils.isDuplicateEntry(db, handyman_id, service_id, state, city, postal_code);
      
      if (exists) throw {'status':400, 'message':'Location Already Exists.'};
       
      if (!service_area_id && is_selected) {
        // Check for duplicate entry before inserting
       
        if (!exists) {
          newEntries.push({
            handyman_id,
            service_id,
            state,
            city,
            postal_code,
            is_active
          });
        }
        // }
      } else if (service_area_id && !is_selected) {
        toDelete.push(service_area_id);
      }
    }

    // Bulk insert new records
    if (newEntries.length > 0) await db.handymanServiceArea.bulkCreate(newEntries);
    
    // Bulk delete unselected records
    if (toDelete.length > 0) {
      await db.handymanServiceArea.destroy({
        'where':{handyman_id, 'service_area_id':toDelete}
      });
    }

    return {'message':'Preferred locations updated successfully.'};
  } catch (err) {
    console.error('Error updating preferred locations:', err);
    throw err;
  }
};

module.exports = {updatePreferredLocations};