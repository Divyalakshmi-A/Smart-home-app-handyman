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
 * @returns {object} - Existing language data.
 */
const getExistingLanguages = async (db, handyman_id) => {
  const existingLanguages = await db.handymanLanguage.findAll({
    'where':{handyman_id},
    'attributes':['handyman_language_id', 'language'],
    'raw':true
  });

  return {
    'existingLanguageSet':new Set(existingLanguages.map(lang => lang.language)),
    'existingLanguageIds':new Set(existingLanguages.map(lang => lang.handyman_language_id)),
    existingLanguages
  };
};

/**
 * Check for duplicate languages.
 * @param {Array<string>} languagesToAdd - Languages to add.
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
 * Ensure languagesToRemove exist in the database.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @param {Set<number>} existingLanguageIds - Set of existing language IDs.
 * @throws {object} - If an invalid language ID is found.
 */
const validateLanguagesToRemove = (languagesToRemove, existingLanguageIds) => {
  const invalidRemovals = languagesToRemove.filter(langId => !existingLanguageIds.has(langId));
  if (invalidRemovals.length > 0) {
    throw {'status':404, 'message':`Language ID(s) not found for this handyman: ${invalidRemovals.join(', ')}`};
  }
};

/**
 * Ensure at least one language remains after the update.
 * @param {number} currentLanguageCount - Existing language count.
 * @param {Array<string>} languagesToAdd - Languages to add.
 * @param {Array<number>} languagesToRemove - Language IDs to remove.
 * @throws {object} - If removing all languages.
 */
const ensureAtLeastOneLanguage = (currentLanguageCount, languagesToAdd, languagesToRemove) => {
  const remainingLanguagesCount = currentLanguageCount - languagesToRemove.length + languagesToAdd.length;
  if (remainingLanguagesCount === 0) {
    throw {'status':400, 'message':'At least one language must be assigned to the handyman.'};
  }
};

/**
 * Update languages in the database (NO VALIDATION, ONLY QUERIES)
 * @param {object} db - Database instance.
 * @param {number} handyman_id - Handyman ID.
 * @param {Array<string>} languagesToAdd - Languages to add.
 * @param {Array<number>} languagesToRemove - Language IDs to remove.
 */
const updateLanguagesInDB = async (db, handyman_id, languagesToAdd, languagesToRemove) => {
  const transaction = await db.sequelize.transaction();
  try {
    // Remove languages
    if (languagesToRemove.length > 0) {
      await db.handymanLanguage.destroy({
        'where':{'handyman_language_id':languagesToRemove, handyman_id},
        transaction
      });
    }

    // Add new languages
    if (languagesToAdd.length > 0) {
      const createLanguages = languagesToAdd.map(language => ({handyman_id, language}));
      await db.handymanLanguage.bulkCreate(createLanguages, {transaction});
    }

    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = {
  validateLanguageCodes,
  getExistingLanguages,
  checkDuplicateLanguages,
  validateLanguagesToRemove,
  ensureAtLeastOneLanguage,
  updateLanguagesInDB
};
