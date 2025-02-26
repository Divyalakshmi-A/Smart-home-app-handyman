/**
 * Checks if a preferred location already exists for the handyman.
 * @param {object} db - Database instance.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {number} service_id - The service ID.
 * @param {string} state - The state of the location.
 * @param {string} city - The city of the location.
 * @param {string} postal_code - The postal code of the location.
 * @returns {boolean} - True if the location exists, otherwise false.
 */
const isDuplicateEntry = async (db, handyman_id, service_id, state, city, postal_code) => {
  const existingEntry = await db.handymanServiceArea.findOne({
    'where':{handyman_id, service_id, state, city, postal_code}
  });
  return existingEntry ? true : false;
  
};

module.exports = {isDuplicateEntry};