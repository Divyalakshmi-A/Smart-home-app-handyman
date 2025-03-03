/**
 * Checks for duplicate state-city pairs in the given preferences array.
 * @param {Array<object>} preferences - The list of locations to be validated.
 * @returns {Boolean} - Returns true when there is no duplicate preferred locations.
 * @throws {Error} If any duplicate state-city pair is found.
 */
const checkForDuplicateEntries = (preferredLocations) => {
  try {

    const seenLocations = new Set();

    /**
     * Loop through each location and check if the state-city pair is already seen.
     * Converts state and city to lowercase to ensure case-insensitive comparison.
     * If a duplicate is found, an error is thrown.
     * Otherwise, the state-city pair is added to the set to track seen locations.
     */
    for (const location of preferredLocations) {
      const {state, city} = location;

      const locationKey = `${state.toLowerCase()}-${city.toLowerCase()}`;

      if (seenLocations.has(locationKey)) throw {'status':400, 'message':`Duplicate location found: ${state}, ${city}`};
    
      seenLocations.add(locationKey);
    }
    return true;
  } catch (err){
    throw err;
  }
};

module.exports = {checkForDuplicateEntries};