const ISO6391 = require('iso-639-1');
const states = require('states-us').states;

/**
 * Retrieves the name of a language given its code
 * @param {string} languageCode - The code of the language to retrieve the name.
 * @returns {string} The name of the language if found, otherwise returns the language code.
 */
const getLanguageName = (languageCode) => {
  return ISO6391.getName(languageCode) || languageCode;
};

/**
 * Retrieves the abbreviation(state_code) of a state based on state name
 * @param {string} stateName - The name of the state to retrieve the state code.
 * @returns {string} The state code of the state if found, otherwise returns null.
 */
const getStateCode = (stateName) => {
  const statecode = states.find((state) => state.name.toLowerCase().trim() === stateName?.toLowerCase().trim());
  return statecode ? statecode.abbreviation : null;
};

/**
 * Formatting the handyman info
 * @param {Array<object>} handymanDetails - handymanDetails contains details about the handyman.
 * @returns {object} - A structured object containing detailed handyman information.
 */
const formattedHandymanInfo = (handymanDetails) => {

  if (!handymanDetails|| handymanDetails.length === 0) return {};

  const handymanInfo = handymanDetails[0];

  // Add state_code to address
  if (handymanInfo.address_details) handymanInfo.address_details.state_code = getStateCode(handymanInfo.address_details.state);
  
  // Add state_code to each service area
  if (handymanInfo.service_areas && Array.isArray(handymanInfo.service_areas)) {
    handymanInfo.service_areas = handymanInfo.service_areas.map((area) => ({
      ...area,
      'state_code':getStateCode(area?.state)
    }));
  }

  // Add language_name and language_code
  if (handymanInfo.language_proficiencies && Array.isArray(handymanInfo.language_proficiencies)) {
    handymanInfo.language_proficiencies = handymanInfo.language_proficiencies.map((lang) => ({
      'language_id':lang.handyman_language_id || null,
      'language_code':lang.language || null,
      'language_name':getLanguageName(lang.language) || null
    }));
  }

  return handymanInfo;
};

module.exports = {formattedHandymanInfo};