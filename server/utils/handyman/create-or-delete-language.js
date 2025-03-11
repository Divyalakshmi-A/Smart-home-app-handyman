const ISO6391 = require('iso-639-1');

/**
 * Validate if all languages in the array are valid ISO 639-1 codes.
 * @param {Array<string>} languages - List of language codes.
 * @throws {object} - If an invalid language is found.
 */
const validateLanguageCodes = (languages) => {
  const invalidLanguages = languages.filter(language => !ISO6391.validate(language));
  if (invalidLanguages.length > 0) {
    throw {'status':400, 'message':`Invalid language code(s): ${invalidLanguages.join(', ')}`};
  }
};

/**
 * Fetch existing languages for a handyman.
 * @param {object} db - Database instance.
 * @param {number} handyman_id - Handyman ID.
 * @param {object} transaction - Sequelize transaction.
 * @returns {object} - Existing language data.
 */
const getExistingLanguages = async (db, handyman_id, transaction) => {
  const existingLanguages = await db.handymanLanguage.findAll({
    'where':{handyman_id},
    'attributes':['handyman_language_id', 'language'],
    'raw':true,
    transaction
  });

  return {
    'existingLanguageSet':new Set(existingLanguages.map(lang => lang.language)),
    'existingLanguageIds':new Set(existingLanguages.map(lang => lang.handyman_language_id)),
    existingLanguages
  };
};

/**
 * Check for duplicate languages.
 * @param {Array<string>} languagesToAdd - List of languages to add.
 * @param {Set<string>} existingLanguageSet - Set of existing languages.
 * @throws {object} - If duplicate languages are found.
 */
const checkDuplicateLanguages = (languagesToAdd, existingLanguageSet) => {
  const duplicateLanguages = languagesToAdd.filter(lang => existingLanguageSet.has(lang));
  if (duplicateLanguages.length > 0) {
    throw {'status':400, 'message':`Duplicate language(s) found: ${duplicateLanguages.join(', ')}`};
  }
};

/**
 * Remove languages from the database.
 * @param {object} db - Database instance.
 * @param {number} handyman_id - Handyman ID.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @param {Set<number>} existingLanguageIds - Set of existing language IDs.
 * @param {object} transaction - Sequelize transaction.
 */
const removeLanguages = async (db, handyman_id, languagesToRemove, existingLanguageIds, transaction) => {
  for (const languageId of languagesToRemove) {
    if (!existingLanguageIds.has(languageId)) {
      throw {'status':404, 'message':`Language ID ${languageId} not found for this handyman.`};
    }
  }

  await db.handymanLanguage.destroy({
    'where':{'handyman_language_id':languagesToRemove, handyman_id},
    transaction
  });
};

/**
 * Add languages to the database.
 * @param {object} db - Database instance.
 * @param {number} handyman_id - Handyman ID.
 * @param {Array<string>} languagesToAdd - List of languages to add.
 * @param {object} transaction - Sequelize transaction.
 */
const addLanguages = async (db, handyman_id, languagesToAdd, transaction) => {
  if (languagesToAdd.length > 0) {
    const createLanguages = languagesToAdd.map(language => ({handyman_id, language}));
    await db.handymanLanguage.bulkCreate(createLanguages, {transaction});
  }
};

// Export all functions as an object
module.exports = {
  validateLanguageCodes,
  getExistingLanguages,
  checkDuplicateLanguages,
  removeLanguages,
  addLanguages
};
