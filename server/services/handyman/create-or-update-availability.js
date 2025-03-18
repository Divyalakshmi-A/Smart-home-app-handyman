const model = require('../../models/db-connection');
const handyman = require('../../utils/handyman/create-or-update-availability');

/**
 * Create or update handyman availability.
 * @param {number} handyman_id - The handyman's user ID.
 * @param {Array<object>} availability - The availability details to be created or updated or delete.(work_id, day_of_week,start_time,end_time and is_deleted)
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any validation fails.
 */
const createOrUpdateAvailability = async (handyman_id, availability) => {
  try {
    // Initialize db model.
    const db = await model.initializeModels();

    // Check for duplicate availability entries in the request
    handyman.checkDuplicateEntries(availability);

    // Fetch existing availability records from the database
    const existingAvailability = await handyman.fetchExistingAvailability(db, handyman_id);

    // Validate the new availability entries against existing records
    handyman.validateAvailabilityEntries(existingAvailability, availability);

    // Call the function to create or update handyman availability
    const response = await handyman.createOrUpdateAvailability(db, handyman_id, availability, existingAvailability);
    return response;
  } catch (err) {
    throw err;
  }
};

module.exports = {createOrUpdateAvailability};