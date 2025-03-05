const ISO6391 = require('iso-639-1');

/**
 * Function to retrieve all languages with their codes and names.
 *  @returns {Array<object>} - An array of objects containing language codes and names.
 */
const getAllLanguages = () => {
  try {
    
    // ISO6391.getAllCodes() to get all language codes and maps them to their respective names using ISO6391.getName(code).
    const languages = ISO6391.getAllCodes().map(code => ({
      'code':code,  
      'name':ISO6391.getName(code)  
    }));

    if (languages.length === 0) return [];

    return languages; 
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error in getAllLanguages:', error);   
    throw error; 
  }
};

module.exports = {getAllLanguages};
