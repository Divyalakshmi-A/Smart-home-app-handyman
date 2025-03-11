const {validateLanguageCodes, getExistingLanguages, checkDuplicateLanguages, removeLanguages, addLanguages} = require('../../utils/handyman/create-or-delete-language');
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
  const transaction = await db.sequelize.transaction();

  try {
    // Validate language codes before making changes
    if (languagesToAdd.length > 0) validateLanguageCodes(languagesToAdd);

    // Fetch existing languages
    const {existingLanguageSet, existingLanguageIds, existingLanguages} = await getExistingLanguages(db, handyman_id, transaction);

    // Check for duplicate languages
    checkDuplicateLanguages(languagesToAdd, existingLanguageSet);

    // Ensure at least one language remains
    const remainingLanguagesCount = existingLanguages.length - languagesToRemove.length + languagesToAdd.length;
    if (remainingLanguagesCount === 0) throw {'status':400, 'message':'At least one language must be assigned to the handyman.'};

    // Remove languages
    await removeLanguages(db, handyman_id, languagesToRemove, existingLanguageIds, transaction);

    // Add new languages
    await addLanguages(db, handyman_id, languagesToAdd, transaction);

    await transaction.commit();

    let message = 'No changes made.';
    if (languagesToAdd.length > 0 && languagesToRemove.length > 0) message = 'Successfully added and removed languages.';
    else if (languagesToAdd.length > 0) message = 'Successfully added languages.';
    else if (languagesToRemove.length > 0) message = 'Successfully removed languages.';

    return {message};
  } catch (error) {
    await transaction.rollback();
    // Preserve the correct status code if it's already set, otherwise default to 500
    throw {
      'status':error.status || 500,  
      'message':error.message || 'Internal Server Error'
    };
  }
};
module.exports={updateLanguages};
