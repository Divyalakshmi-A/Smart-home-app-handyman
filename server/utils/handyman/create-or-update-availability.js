const moment = require('moment');

/**
 * Checks for duplicate availability entries in the request.
 * Ensures that no duplicate (day_of_week, start_time, end_time) combinations exist.
 * @param {Array<object>} availabilityList - List of availability entries.
 * @return {Boolean} Return true when there is no duplicate entries otherwise returns false.
 * @throws {Error} If a duplicate entry is found.
 */
const checkDuplicateEntries = (availabilityList) => {
  try {
    // Initialize a Set to store unique availability keys
    const duplicateCheck = new Set();
    const deleteCheck = new Set(); 

    // Iterate through the list of availability entries
    for (const availability of availabilityList) {
      if ('is_deleted' in availability && Object.keys(availability).length === 2) {
        // Handle duplicate delete entries
        if (deleteCheck.has(availability.work_id)) throw {'status':400, 'message':'Duplicate entry found.'};
        deleteCheck.add(availability.work_id);
        continue;
      }

      // Ensure required properties exist before checking duplicates
      if (!availability.day_of_week || !availability.start_time || !availability.end_time) throw {'status':400, 'message':'Invalid availability entry.'};
      
      // Create a unique key for each entry using day_of_week, start_time, and end_time
      const key = `${availability.day_of_week}-${availability.start_time}-${availability.end_time}`;

      // If the key already exists in the Set, it means a duplicate entry is found
      if (duplicateCheck.has(key)) throw {'status':400, 'message':'Duplicate entry found.'};
      
      // Add the key to the Set to track it as a unique entry
      duplicateCheck.add(key);
    }
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Fetch all existing availability entries for a handyman.
 * @param {object} db - Database instance.
 * @param {number} handymanId - Handyman ID.
 * @returns {Array<object>} List of existing work hours.
 */
const fetchExistingAvailability = async (db, handymanId) => {
  try {
    // Query to fetch all work hours based on handyman_id
    const availabilityDetails = await db.handymanWorkHours.findAll({
      'where':{'handyman_id':handymanId}, 
      'attributes':['work_id', 'day_of_week', 'start_time', 'end_time'] 
    });

    return availabilityDetails;
  } catch (error) {
    throw error;
  }
};

/**
 * Validates the provided availability entries against existing ones.
 * Ensures that there are actual changes before updating the database.
 * @param {Array<object>} existingAvailability - Current availability records from the DB.
 * @param {Array<object>} newAvailabilityList - New availability entries from the request.
 * @return {Boolean} - return true when all the validations are pass otherwise return false.
 * @throws {Error} If all entries are unchanged or if any validation fails.
 */
const validateAvailabilityEntries = (existingAvailability, newAvailabilityList) => {
  try {
    /**
     * Create a Map to store existing availability records with work_id as key.
     * A Map is used here because it provides efficient lookups, insertions, and deletions
     * based on unique keys in this case, work_id while maintaining the insertion order.
     */
    const existingMap = new Map();
    existingAvailability.forEach(entry => {
      const key = `${entry.day_of_week}-${entry.start_time}-${entry.end_time}`;
      existingMap.set(entry.work_id, {key, 'day_of_week':entry.day_of_week});
    });
  
    // Create a Set to store existing days of the week where availability exists
    const existingDaySet = new Set(existingAvailability.map(entry => entry.day_of_week));
  
    // Flag to track if there are actual updates
    let hasChanges = false; 
  
    /**
     * Iterate through the new availability list to validate entries:
     * If an entry is marked for deletion (`is_deleted` is true), mark changes and continue.
     * If a new availability entry (where `work_id` is null) already exists for the same day, throw an error.
     * For existing availability updates:
     * Check if the `work_id` exists in the database, if not, throw an error.
     * If the new entry remains unchanged, continue without marking changes.
     * Prevent changing availability to another day if an entry already exists for that day.
     * Ensure that `start_time` is earlier than `end_time` to maintain logical consistency.
     * If no changes are detected after processing all entries, throw an error.
     */
    for (const availability of newAvailabilityList) {
      if (availability.is_deleted) {
        const existingWorkEntry = existingMap.get(availability.work_id);
        if (!existingWorkEntry) throw {'status':400, 'message':`Invalid work ID: ${availability.work_id}.`};
        hasChanges = true;
        continue;
      }
  
      if (!availability.work_id) {
        if (existingDaySet.has(availability.day_of_week)) throw {'status':400, 'message':`Availability for ${availability.day_of_week} already exists`};
        hasChanges = true;
      } else {
        const existingWorkEntry = existingMap.get(availability.work_id);
  
        if (!existingWorkEntry) throw {'status':400, 'message':`Invalid work ID: ${availability.work_id}.`};
          
        // Generate a key for the new availability entry
        const newKey = `${availability.day_of_week}-${availability.start_time}-${availability.end_time}`;
  
        // If the new entry is the same as the existing one, no changes are made, continue
        if (existingWorkEntry.key === newKey) continue;
  
        hasChanges = true;
  
        // Prevent moving an entry to another day if an entry for that day already exists
        if (existingWorkEntry.day_of_week !== availability.day_of_week && existingDaySet.has(availability.day_of_week)) throw {'status':400, 'message':`Availability for ${availability.day_of_week} already exists`};
      }
      
      // Parse start_time and end_time as UTC to avoid timezone issues.
      const startTime = moment(availability.start_time, 'HH:mm:ss').utc();
      const endTime = moment(availability.end_time, 'HH:mm:ss').utc();

      // Calculate the difference in hours
      const timeDifference = endTime.diff(startTime, 'hours', true);
      
      // Check if start_time is earlier than end_time and has at least a 1 hour difference
      if (timeDifference < 1) throw {'status':400, 'message':'Start time must be at least one hour earlier than end time.'};
    }
  
    // If no changes were detected, throw an error
    if (!hasChanges) throw {'status':400, 'message':'No changes to update.'};
      
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Creates or updates a handyman's availability based on the provided availability list.
 * @param {object} db - The database connection object.
 * @param {number} handymanId - The Handyman's unique ID.
 * @param {Array<object>} availabilityList - List of availability records, including new, updated, and deleted entries.
 * @param {Array<object>} existingAvailability - It contains the existing availabilities of the handyman.
 * @returns {object} - A success message if the update is successful.
 * @throws {Error} - Throws an error if any validation or database operation fails.
 */
const createOrUpdateAvailability = async (db, handymanId, availabilityList, existingAvailability) => {
  // Start the transaction.
  const transaction = await db.sequelize.transaction();
  
  try {
    // Initialize the empty array to perform operations.
    const upsertData = []; 
    const deleteWorkIds = [];
    
    // Use the existing existingAvailability to count active availability slots.
    let activeAvailabilityCount = existingAvailability.length;
    
    let newlyActivatedCount = 0, deactivatedCount = 0; 

    /**
     * Process the availability list:
     * - If an entry is marked as deleted (`is_deleted` is true), add its `work_id` to the delete list 
     *   and increment the `deactivatedCount` to track removed availabilities.
     * - Otherwise, prepare the entry for insertion or update by adding the `handyman_id` 
     *   and push it into the `upsertData` array, while incrementing `newlyActivatedCount` 
     *   to track newly added or updated availabilities.
     */
    for (const availability of availabilityList) {
      if (availability.is_deleted) {
        if (!availability.work_id) throw {'status':400, 'message':'Invalid delete request work_id is required.'};
        deleteWorkIds.push(availability.work_id);
        deactivatedCount++;
      } else {
        upsertData.push({...availability, 'handyman_id':handymanId});
        newlyActivatedCount++;
      }
    }

    // Ensure that at least one active availability slot remains
    if (activeAvailabilityCount - deactivatedCount + newlyActivatedCount <= 0) throw {'status':400, 'message':'Handyman must have at least one availability slot.'};
  
    // Delete marked availability entries
    if (deleteWorkIds.length > 0) await db.handymanWorkHours.destroy({'where':{'work_id':deleteWorkIds}, transaction});
    
    /** 
     * Insert or update new availability entries.
     * The 'updateOnDuplicate' option ensures that if an entry with the same unique constraints (e.g., handyman_id, day_of_week, start_time, end_time) already exists, it will be updated 
     * instead of creating a duplicate record.
     */
    if (upsertData.length > 0) {
      await db.handymanWorkHours.bulkCreate(upsertData, {
        'updateOnDuplicate':['day_of_week', 'start_time', 'end_time'],
        transaction
      });
    }

    // Commit the transaction.
    await transaction.commit();
    return {'message':'Availability details updated successfully.'};
  } catch (err) {
    // Roll back the transaction in case of any error
    await transaction.rollback();
    throw err;
  }
};

module.exports = {fetchExistingAvailability, validateAvailabilityEntries, checkDuplicateEntries, createOrUpdateAvailability};