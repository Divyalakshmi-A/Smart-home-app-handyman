const ISO6391 = require('iso-639-1');

/**
 * Validate if all languages in the array are valid ISO 639-1 codes.
 * @param {Array<string>} languages - List of language codes.
 * @throws {Error} - If an invalid language is found.
 */

const validateLanguages = (languages) => {
  for (const language of languages) {
    if (!ISO6391.validate(language)) {
      throw {'status':400, 'message':`Invalid language code: ${language}`};
    }
  }
};

/**
 * Check if a language already exists for a handyman.
 * @param {object} db - Database connection object.
 * @param {number} handyman_id - The handyman's ID.
 * @param {string} language - The language code to check.
 * @returns {boolean} - Returns true if language exists, otherwise false.
 */
const isDuplicateLanguage = async (db, handyman_id, language) => {
  const existingLanguage = await db.handymanLanguage.findOne({
    'where':{handyman_id, language}
  });
  return !!existingLanguage; 
};

module.exports = {
  validateLanguages,
  isDuplicateLanguage
};
