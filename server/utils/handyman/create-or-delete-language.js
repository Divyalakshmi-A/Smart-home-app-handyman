const ISO6391 = require('iso-639-1');

/**
 * Validate if all languages in the array are valid ISO 639-1 codes.
 * @param {Array<string>} languages - List of language codes.
 * @throws {Error} - If an invalid language is found.
 */
const validateLanguages = (languages) => {
  const invalidLanguages = languages.filter(language => !ISO6391.validate(language));

  if (invalidLanguages.length > 0) throw new Error(`Invalid language code(s): ${invalidLanguages.join(', ')}`);
};

module.exports = {
  validateLanguages
};
