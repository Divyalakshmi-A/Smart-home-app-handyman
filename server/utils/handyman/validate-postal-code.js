// const zipcodes = require('zipcodes');

// /**
//  * Validates if the given state and city match the provided postal code.
//  * @param {string} postal_code - The postal code to check.
//  * @param {string} state - The full state name stored in the database.
//  * @param {string} city - The city provided by the user.
//  * @returns {boolean} - Returns true if the state and city match the postal code, otherwise false.
//  */
// const validatePostalCode = (state, city, postal_code) => {
//   const location = zipcodes.lookup(postal_code);
  
//   if (!location) {
//     throw {'status':400, 'message':'Invalid postal code'};
//   }

//   // Convert state abbreviation to full name for comparison
//   const stateNames = {
//     'AL':'Alabama', 'AK':'Alaska', 'AZ':'Arizona', 'AR':'Arkansas', 'CA':'California',
//     'CO':'Colorado', 'CT':'Connecticut', 'DE':'Delaware', 'FL':'Florida', 'GA':'Georgia',
//     'HI':'Hawaii', 'ID':'Idaho', 'IL':'Illinois', 'IN':'Indiana', 'IA':'Iowa',
//     'KS':'Kansas', 'KY':'Kentucky', 'LA':'Louisiana', 'ME':'Maine', 'MD':'Maryland',
//     'MA':'Massachusetts', 'MI':'Michigan', 'MN':'Minnesota', 'MS':'Mississippi',
//     'MO':'Missouri', 'MT':'Montana', 'NE':'Nebraska', 'NV':'Nevada', 'NH':'New Hampshire',
//     'NJ':'New Jersey', 'NM':'New Mexico', 'NY':'New York', 'NC':'North Carolina',
//     'ND':'North Dakota', 'OH':'Ohio', 'OK':'Oklahoma', 'OR':'Oregon', 'PA':'Pennsylvania',
//     'RI':'Rhode Island', 'SC':'South Carolina', 'SD':'South Dakota', 'TN':'Tennessee',
//     'TX':'Texas', 'UT':'Utah', 'VT':'Vermont', 'VA':'Virginia', 'WA':'Washington',
//     'WV':'West Virginia', 'WI':'Wisconsin', 'WY':'Wyoming'
//   };

//   const expectedState = stateNames[location.state] || location.state;

//   // Ensure state and city match the given ZIP code
//   if (expectedState !== state || location.city.toLowerCase() !== city.toLowerCase()) {
//     throw {'status':400, 'message':'City and State do not match the postal code'};
//   }
//   return true;
// };

// module.exports = {validatePostalCode};
const states = require('usa-states').UsaStates;
const cities = require('all-the-cities'); 

/**
 * Validates if the given city matches the provided state.
 * @param {string} state - The full state name stored in the database.
 * @param {string} city - The city provided by the user.
 * @returns {boolean} - Returns true if the city belongs to the given state, otherwise throws an error.
 */
const validateCityInState = (state, city) => {
  const usStates = new states();
  
  // Convert state name to its abbreviation
  const stateData = usStates.states.find(s => s.name.toLowerCase() === state.toLowerCase());
  
  if (!stateData) {
    throw {'status':400, 'message':'Invalid state name'};
  }

  const stateAbbreviation = stateData.abbreviation;

  // Filter cities that belong to the given state
  const matchingCities = cities.filter(c => c.adminCode === stateAbbreviation);

  // Check if the provided city exists in the state
  const cityExists = matchingCities.some(c => c.name.toLowerCase() === city.toLowerCase());

  if (!cityExists) {
    throw {'status':400, 'message':`The city ${city} does not belong to the state ${state}`};
  }

  return true;
};

module.exports = {validateCityInState};