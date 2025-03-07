const languageUtils = require('../../utils/handyman/create-or-delete-language');

/**
 * Add or remove languages for a handyman.
 * @param {number} handyman_id - The Handyman's user ID.
 * @param {Array<string>} languagesToAdd - List of languages to add.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @param {object} db - Database connection object.
 * @param {object} transaction - Database transaction.
 * @returns {object} - Message indicating the success of the operation.
 * @throws {Error} - If any validation or database operation fails.
 */
const updateLanguages = async (handyman_id, languagesToAdd, languagesToRemove, db, transaction) => {
  try {
    // Validate all languages to add
    languageUtils.validateLanguages(languagesToAdd);

    // Fetch existing language records for this handyman
    const existingLanguages = await db.handymanLanguage.findAll({
      'where':{handyman_id},
      'attributes':['handyman_language_id'],
      'raw':true
    });

    // Calculate count using the given formula
    const count = existingLanguages.length - languagesToRemove.length + languagesToAdd.length;

    // Ensure at least one language remains
    if (count === 0) {
      throw new Error('At least one language must be assigned to the handyman.');
    }

    // Arrays to store new languages to create
    const createLanguages = [];

    // Check for duplicate languages before adding
    for (const language of languagesToAdd) {
      const exists = await languageUtils.isDuplicateLanguage(db, handyman_id, language);
      if (exists) {
        throw new Error('Duplicate language found');
      }
      createLanguages.push({handyman_id, language});
    }

    // Bulk insert new languages if any
    if (createLanguages.length > 0) {
      await db.handymanLanguage.bulkCreate(createLanguages, {transaction});
    }

    // Validate and remove languages if needed
    if (languagesToRemove.length > 0) {
      // Extract existing language IDs from the database
      const existingLanguageIds = existingLanguages.map(lang => lang.handyman_language_id);

      // Check if any of the languagesToRemove do not exist in the database
      for (const languageId of languagesToRemove) {
        if (!existingLanguageIds.includes(languageId)) {
          throw new Error(`Language ID ${languageId} not found for this handyman`);
        }
      }

      // Remove selected languages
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
