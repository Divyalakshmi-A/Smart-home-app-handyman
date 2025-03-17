const {City} = require('country-state-city');
 
/**
 * Get all the cities for the given state.
 * @param {string} state_code 
 * @returns {Array<string>} Return all the cities for the given state.
 * @throws {Error} If no cities found for the given state.
 */
const getCitiesBasedOnStates = async (state_code) => {
  try {
    // Intialize the Country Code 
    const country_code = 'US';

    // Convert state_code to uppercase
    state_code = state_code.toUpperCase();

    // Use the package to get the cities by passing the country code and state code
    const city = City.getCitiesOfState(country_code, state_code);

    // If no cities found, throw an error
    if (!city || city.length === 0) {
      throw {'status':400, 'message':'No cities found'};
    }

    // Get the cities names alone without the county
    const cityNames = city.map(city => city.name).filter(cityName => !cityName.includes('County')); 

    // If no cities found, throw an error
    if (cityNames.length === 0) throw {'status':400, 'message':'city is not found for the given state'};

    return {
      'Cities':cityNames
    };
  } catch (error){
    throw error;
  } 
};

module.exports = {getCitiesBasedOnStates};