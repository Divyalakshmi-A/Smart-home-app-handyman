const languageUtils = require('../../utils/handyman/create-or-delete-language');

/**
 * Add or remove languages for a handyman.
 * Ensures at least one language remains and prevents duplicates.
 * 
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<string>} languagesToAdd - List of languages to add.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @param {object} db - Database connection object.
 * @param {object} transaction - Database transaction.
 * @returns {object} - Success message.
 * @throws {Error} - If validation or database operation fails.
 */
const updateLanguages = async (handyman_id, languagesToAdd, languagesToRemove, db, transaction) => {
  try {
    // Validate languages to add
    languageUtils.validateLanguages(languagesToAdd);

    // Fetch existing language records
    const existingLanguages = await db.handymanLanguage.findAll({
      'where':{handyman_id},
      'attributes':['handyman_language_id'],
      'raw':true
    });

    // Ensure at least one language remains after update
    const count = existingLanguages.length - languagesToRemove.length + languagesToAdd.length;

    if (count === 0) throw new Error('At least one language must be assigned to the handyman.');

    const createLanguages = [];

    // Check for duplicates before adding new languages
    for (const language of languagesToAdd) {
      const exists = await languageUtils.isDuplicateLanguage(db, handyman_id, language);

      if (exists) throw new Error('Duplicate language found');

      createLanguages.push({handyman_id, language});
    }

    // Add new languages 
    if (createLanguages.length > 0) {
      await db.handymanLanguage.bulkCreate(createLanguages, {transaction});
    }

    // Validate and remove languages if needed
    if (languagesToRemove.length > 0) {
      const existingLanguageIds = existingLanguages.map(lang => lang.handyman_language_id);

      // Ensure each language ID to remove exists
      for (const languageId of languagesToRemove) {
        if (!existingLanguageIds.includes(languageId)) {
          throw new Error(`Language ID ${languageId} not found for this handyman`);
        }
      }

      // Remove specified languages
      await db.handymanLanguage.destroy({
        'where':{'handyman_language_id':languagesToRemove, handyman_id},
        transaction
      });
    }

    return {'message':'Languages updated successfully'};
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = {updateLanguages};
