const states = require('usa-states').UsaStates;
const cities = require('all-the-cities'); 

/**
 * Validates if the given city matches the provided state.
 * @param {string} state - The full state name stored in the database.
 * @param {string} city - The city provided by the user.
 * @returns {boolean} - Returns true if the city belongs to the given state, otherwise throws an error.
 */
const validateStateInCities = (state, city) => {
  try {
    const usStates = new states();
  
    // Convert state name to its abbreviation
    const stateData = usStates.states.find(s => s.name.toLowerCase() === state.toLowerCase());
  
    if (!stateData) throw {'status':400, 'message':'Invalid state.'};
  
    const stateAbbreviation = stateData.abbreviation;

    // Filter cities that belong to the given state
    const matchingCities = cities.filter(c => c.adminCode === stateAbbreviation);

    // Check if the provided city exists in the state
    const cityExists = matchingCities.some(c => c.name.toLowerCase() === city.toLowerCase());

    if (!cityExists) throw {'status':400, 'message':`The city ${city} does not belong to the state ${state}`};
  
    return true;
  } catch (err){
    throw err;
  }
};

module.exports = {validateStateInCities};