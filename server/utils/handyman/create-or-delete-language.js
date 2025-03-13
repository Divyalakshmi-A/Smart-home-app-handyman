const ISO6391 = require('iso-639-1');

/**
 * Validate if all languages in the array are valid ISO 639-1 codes.
 * @param {Array<string>} languages - List of language codes.
 * @returns {boolean} - Returns true if all languages are valid.
 * @throws {object} - If an invalid language is found.
 */
const validateLanguageCodes = (languages) => {
  try {
    const invalidLanguages = languages.filter(language => !ISO6391.validate(language));
    if (invalidLanguages.length > 0) throw {'status':400, 'message':`Invalid language code(s): ${invalidLanguages.join(', ')}`};
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Fetch existing languages for a handyman.
 * @param {object} db - Database instance.
 * @param {number} handyman_id - Handyman ID.
 * @returns {object} - Existing language data.
 */
const getExistingLanguages = async (db, handyman_id) => {
  try {
    // Fetch all existing languages associated with the handyman from the database
    const existingLanguages = await db.handymanLanguage.findAll({
      'where':{handyman_id},
      'attributes':['handyman_language_id', 'language'],
      // Fetches plain JavaScript objects instead of Sequelize model instances for better performance.
      'raw':true
    });

    return {
      // Return a Set of existing languages for quick lookup and to avoid duplicates
      'existingLanguageSet':new Set(existingLanguages.map(lang => lang.language)),
 
      // Return a Set of existing language IDs to efficiently check for removals
      'existingLanguageIds':new Set(existingLanguages.map(lang => lang.handyman_language_id)),

      // Return the full list of existing language records for reference or further operations
      existingLanguages
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Check for duplicate languages.
 * @param {Array<string>} languagesToAdd - Languages to add.
 * @param {Set<string>} existingLanguageSet - Set of existing languages.
 * @returns {boolean} - Returns true if no duplicates found.
 * @throws {object} - If duplicate languages are found.
 */
const checkDuplicateLanguages = (languagesToAdd, existingLanguageSet) => {
  try {
    const duplicateLanguages = languagesToAdd.filter(lang => existingLanguageSet.has(lang));
    if (duplicateLanguages.length > 0) throw {'status':400, 'message':`Duplicate language(s) found: ${duplicateLanguages.join(', ')}`};
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Validates duplicate entries in the given languages and their corresponding IDs.
 * Throws an error if duplicates are found.
 * 
 * @param {Array<string>} languagesToAdd - Array of language names to be added.
 * @param {Array<string>} languagesToRemove - Array of language IDs to be removed.
 * @returns {boolean} - Returns true if no duplicates are found.
 * @throws {Object} - Throws an error object with status and message if duplicates exist.
 */
const validateDuplicateLanguageEntries = (languagesToAdd, languagesToRemove) => {
  try {
    // Check for duplicates in languagesToAdd
    const uniqueLanguageToAdd = [...new Set(languagesToAdd)];
    if (uniqueLanguageToAdd.length !== languagesToAdd.length) 
      throw {'status':400, 'message':'Duplicate entries found in languagesToAdd.'};
    
    // Check for duplicates in languagesToRemove
    const uniqueLanguageToRemove = [...new Set(languagesToRemove)];
    if (uniqueLanguageToRemove.length !== languagesToRemove.length) 
      throw {'status':400, 'message':'Duplicate entries found in languagesToRemove.'};

    return true;
  } catch (error) {
    throw error; 
  }
};


/**
 * Ensure languagesToRemove exist in the database.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @param {Set<number>} existingLanguageIds - Set of existing language IDs.
 * @returns {boolean} - Returns true if all languages exist.
 * @throws {object} - If an invalid language ID is found.
 */
const validateLanguagesToRemove = (languagesToRemove, existingLanguageIds) => {
  try {
    const invalidRemovals = languagesToRemove.filter(langId => !existingLanguageIds.has(langId));
    if (invalidRemovals.length > 0) throw {'status':404, 'message':`Language ID(s) not found for this handyman: ${invalidRemovals.join(', ')}`};
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Ensure at least one language remains after the update.
 * @param {number} currentLanguageCount - Existing language count.
 * @param {Array<string>} languagesToAdd - Languages to add.
 * @param {Array<number>} languagesToRemove - Language IDs to remove.
 * @returns {boolean} - Returns true if at least one language remains.
 * @throws {object} - If removing all languages.
 */
const ensureAtLeastOneLanguage = (currentLanguageCount, languagesToAdd, languagesToRemove) => {
  try {
    const remainingLanguagesCount = currentLanguageCount - languagesToRemove.length + languagesToAdd.length;
    if (remainingLanguagesCount === 0) throw {'status':400, 'message':'At least one language must be assigned to the handyman.'};
    return true;
  } catch (error) {
    throw error;
  }
};

/**
 * Updates the languages associated with a handyman in the database.
 * This function performs database operations without validation.
 * 
 * @param {object} db - Database instance.
 * @param {number} handyman_id - The ID of the handyman.
 * @param {Array<string>} languagesToAdd - List of languages to add.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @returns {Promise<{message: string}>} - A message indicating the outcome of the operation.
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

    // Determine success message
    let message = 'No changes made.';
    if (languagesToAdd.length > 0 && languagesToRemove.length > 0) message = 'Languages updated successfully';
    else if (languagesToAdd.length > 0) message = 'Languages added successfully';
    else if (languagesToRemove.length > 0) message = 'Languages removed successfully.';

    return {message};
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
  updateLanguagesInDB,
  validateDuplicateLanguageEntries
};


