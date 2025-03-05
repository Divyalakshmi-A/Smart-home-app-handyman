const ISO6391 = require('iso-639-1');

/**
 * Function to retrieve all languages with their codes and names.
 * @returns {Array} - An array of objects containing language codes and names.
 */
const getAllLanguages = () => {
  try {

    // Mapping all language codes to their respective names
    const languages = ISO6391.getAllCodes().map(code => ({
      'code':code,  
      'name':ISO6391.getName(code)  
    }));

    if (!languages) throw {'status':404, 'message':'No languages found.'};

    return languages; 
  } catch (error) {
    // console.error('Error in getAllLanguages:', error);
    throw error; 
  }
};

module.exports = {getAllLanguages};
