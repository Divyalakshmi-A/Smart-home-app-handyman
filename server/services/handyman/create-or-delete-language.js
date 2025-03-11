const util = require('../../utils/handyman/create-or-delete-language');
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
  const db = await model.initializeModels();
  
  try {
    // Validate input: Ensure handyman_id is provided
    if (!handyman_id) {
      throw {'status':400, 'message':'Handyman ID is required.'};
    }

    // Validate language codes
    if (languagesToAdd.length > 0) {
      util.validateLanguageCodes(languagesToAdd);
    }

    // Fetch existing languages
    const {existingLanguageSet, existingLanguageIds, existingLanguages} = await util.getExistingLanguages(db, handyman_id);

    // Check for duplicate languages
    util.checkDuplicateLanguages(languagesToAdd, existingLanguageSet);

    // Ensure languagesToRemove exist
    util.validateLanguagesToRemove(languagesToRemove, existingLanguageIds);

    // Ensure at least one language remains after update
    util.ensureAtLeastOneLanguage(existingLanguages.length, languagesToAdd, languagesToRemove);

    // Perform database update
    await util.updateLanguagesInDB(db, handyman_id, languagesToAdd, languagesToRemove);

    // Determine success message
    let message = 'No changes made.';
    if (languagesToAdd.length > 0 && languagesToRemove.length > 0) message = 'Languages updated successfully';
    else if (languagesToAdd.length > 0) message = 'Languages added successfully';
    else if (languagesToRemove.length > 0) message = 'Languages removed successfully.';

    return {message};
  } catch (error) {
    throw error;
  }
};

module.exports = {updateLanguages};
