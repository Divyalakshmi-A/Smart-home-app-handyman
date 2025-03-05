const states = require('usa-states').UsaStates;
const cities = require('all-the-cities');

/**
 * Validates if the given city matches the provided state.
 * @param {string} state - The full state name stored in the database.
 * @param {string} city - The city provided by the user.
 * @returns {boolean} - Returns true if the city belongs to the given state, otherwise throws an error.
 */
const validateCitiesInStateList = (preferredLocations) => {
  try {
    const usStates = new states();

    /**
     * Create a mapping of state names to their corresponding abbreviations.
     * This map will allow us to easily convert a full state name to its abbreviation
     */
    const stateMap = usStates.states.reduce((map, state) => {
      map[state.name.toLowerCase()] = state.abbreviation;
      return map;
    }, {});

    // Loop through each location in the preferredLocations array
    for (const location of preferredLocations) {
      const {state, city} = location;

      // Check if the state provided exists in our state map
      if (!stateMap[state.toLowerCase()]) throw {'status':400, 'message':`Invalid state: ${state}`};
      
      /**
       * Retrieve the abbreviation for the state from the stateData.
       * This abbreviation is used to filter the cities that belong to the given state.
       */
      const stateAbbreviation = stateMap[state.toLowerCase()];

      // Filter cities that belong to the given state
      const matchingCities = cities.filter(cities => cities.adminCode === stateAbbreviation);

      // Check if the provided city exists in the state
      const cityExists = matchingCities.some(cities => cities.name.toLowerCase() === city.toLowerCase());

      if (!cityExists) throw {'status':400, 'message':`The city ${city} does not belong to the state ${state}`}; 
    }

    return true;
  } catch (err) {
    throw err;
  }
};

module.exports = {validateCitiesInStateList};