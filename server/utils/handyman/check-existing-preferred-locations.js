/**
 * Checks if a preferred location already exists for the handyman.
 * @param {object} db - Database instance.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {string} state - The state of the location.
 * @param {string} city - The city of the location.
 * @returns {boolean} - True if the location exists, otherwise false.
 */
const isDuplicateEntry = async (db, handyman_id, state, city) => {
  try {
    // Check if the entry is already exists.
    const existingEntry = await db.handymanServiceArea.findOne({
      'where':{handyman_id, state, city}
    });

    return existingEntry ? true : false;
  } catch (err){
    throw err;
  }
};

module.exports = {isDuplicateEntry};