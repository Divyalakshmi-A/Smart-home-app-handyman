const utils = require('../../utils/handyman/create-or-delete-language');
const model = require('../../models/db-connection');

/**
 * Add and remove languages for a handyman.
 * @param {number} handyman_id - Handyman ID.
 * @param {Array<string>} languagesToAdd - Languages to add.
 * @param {Array<number>} languagesToRemove - Language IDs to remove.
 * @returns {Object} - Success message.
 * @throws {Error} - If validation or database operation fails.
 */
const updateLanguages = async (handyman_id, languagesToAdd, languagesToRemove) => {
  
  try {
    const db = await model.initializeModels();
    
    // Validate language codes
    if (languagesToAdd.length > 0) utils.validateLanguageCodes(languagesToAdd);

    utils.validateDuplicateLanguageEntries(languagesToAdd, languagesToRemove);

    // Fetch existing languages
    const {existingLanguageSet, existingLanguageIds, existingLanguages} = await utils.getExistingLanguages(db, handyman_id);

    // Check for duplicate languages
    utils.checkDuplicateLanguages(languagesToAdd, existingLanguageSet);

    // Ensure languagesToRemove exist
    utils.validateLanguagesToRemove(languagesToRemove, existingLanguageIds);

    // Ensure at least one language remains after update
    utils.ensureAtLeastOneLanguage(existingLanguages.length, languagesToAdd, languagesToRemove);
    
    // Perform database update
    const response = await utils.updateLanguagesInDB(db, handyman_id, languagesToAdd, languagesToRemove);

    return response;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while create or removing handyman languages:', error);
    throw error;
  }
};

module.exports = {updateLanguages};
