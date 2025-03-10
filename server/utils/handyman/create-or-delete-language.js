const ISO6391 = require('iso-639-1');
const model = require('../../models/db-connection');

/**
 * Validate if all languages in the array are valid ISO 639-1 codes.
 * @param {Array<string>} languages - List of language codes.
 * @throws {Error} - If an invalid language is found.
 */
const validateLanguages = (languages) => {
  const invalidLanguages = languages.filter(language => !ISO6391.validate(language));
  if (invalidLanguages.length > 0) {
    throw new Error(`Invalid language code(s): ${invalidLanguages.join(', ')}`);
  }
};

/**
 * Add and remove languages for a handyman.
 * @param {number} handyman_id - Handyman ID.
 * @param {Array<string>} languagesToAdd - List of language codes to add.
 * @param {Array<number>} languagesToRemove - List of language IDs to remove.
 * @returns {string} - Success message.
 * @throws {Error} - If validation or database operation fails.
 */
const updateLanguagesForHandyman = async (handyman_id, languagesToAdd, languagesToRemove) => {
  // Initialize database models
  const db = await model.initializeModels();

  const transaction = await db.sequelize.transaction();

  try {
    // Validate language codes
    if (languagesToAdd.length > 0) {
      const invalidLanguages = languagesToAdd.filter(lang => !ISO6391.validate(lang));
      if (invalidLanguages.length > 0) {
        throw new Error(`Invalid language code(s): ${invalidLanguages.join(', ')}`);
      }
    }

    // Fetch existing languages
    const existingLanguages = await db.handymanLanguage.findAll({
      'where':{handyman_id},
      'attributes':['handyman_language_id', 'language'],
      'raw':true,
      transaction
    });

    const existingLanguageSet = new Set(existingLanguages.map(lang => lang.language));
    const existingLanguageIds = new Set(existingLanguages.map(lang => lang.handyman_language_id));

    // Validate removal
    for (const languageId of languagesToRemove) {
      if (!existingLanguageIds.has(languageId)) {
        throw new Error(`Language ID ${languageId} not found for this handyman.`);
      }
    }

    // Ensure at least one language remains
    const remainingLanguagesCount = existingLanguages.length - languagesToRemove.length + languagesToAdd.length;
    if (remainingLanguagesCount === 0) {
      throw new Error('At least one language must be assigned to the handyman.');
    }

    // Prevent duplicate additions
    const duplicateLanguages = languagesToAdd.filter(lang => existingLanguageSet.has(lang));
    if (duplicateLanguages.length > 0) throw new Error(`Duplicate language(s) found: ${duplicateLanguages.join(', ')}`);
    
    // Perform create and delete operations
    if (languagesToAdd.length > 0) {
      const createLanguages = languagesToAdd.map(language => ({handyman_id, language}));
      await db.handymanLanguage.bulkCreate(createLanguages, {transaction});
    }

    if (languagesToRemove.length > 0) {
      await db.handymanLanguage.destroy({
        'where':{'handyman_language_id':languagesToRemove, handyman_id},
        transaction
      });
    }

    await transaction.commit();

    // Return appropriate success message
    if (languagesToAdd.length > 0 && languagesToRemove.length > 0) return 'Successfully added and removed languages.';
    else if (languagesToAdd.length > 0) return 'Successfully added languages.';
    else if (languagesToRemove.length > 0) return 'Successfully removed languages.';
    else return 'No changes made.';
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = {updateLanguagesForHandyman, validateLanguages};
