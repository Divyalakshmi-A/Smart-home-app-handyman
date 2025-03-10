const languageUtils = require('../../utils/handyman/create-or-delete-language');

// Create new languages for a handyman.
const createLanguagesForHandyman = async (handyman_id, languagesToAdd, db, transaction) => {
  if (languagesToAdd.length === 0) return;
  const createLanguages = languagesToAdd.map(language => ({handyman_id, language}));
  await db.handymanLanguage.bulkCreate(createLanguages, {transaction});
};

// Remove languages from a handyman.
const deleteLanguagesForHandyman = async (handyman_id, languagesToRemove, db, transaction) => {
  if (languagesToRemove.length === 0) return;
  await db.handymanLanguage.destroy({
    'where':{'handyman_language_id':languagesToRemove, handyman_id},
    transaction
  });
};

// Add or remove languages for a handyman.
const updateLanguages = async (handyman_id, languagesToAdd, languagesToRemove, db) => {
  const transaction = await db.sequelize.transaction();

  try {
    languageUtils.validateLanguages(languagesToAdd);

    const existingLanguages = await db.handymanLanguage.findAll({
      'where':{handyman_id},
      'attributes':['handyman_language_id', 'language'],
      'raw':true,
      transaction 
    });

    const existingLanguageSet = new Set(existingLanguages.map(lang => lang.language));
    const existingLanguageIds = new Set(existingLanguages.map(lang => lang.handyman_language_id));

    // Validate languages to remove before making any DB changes
    for (const languageId of languagesToRemove) {
      if (!existingLanguageIds.has(languageId)) {
        await transaction.rollback();
        return {'message':`Language ID ${languageId} not found for this handyman.`};
      }
    }

    // Ensure at least one language remains after update
    const remainingLanguagesCount = existingLanguages.length - languagesToRemove.length + languagesToAdd.length;
    if (remainingLanguagesCount === 0) {
      await transaction.rollback();
      return {'message':'At least one language must be assigned to the handyman.'};
    }

    // Find duplicates before adding new languages
    const duplicateLanguages = languagesToAdd.filter(language => existingLanguageSet.has(language));
    if (duplicateLanguages.length > 0) {
      await transaction.rollback();
      return {'message':`Duplicate language(s) found: ${duplicateLanguages.join(', ')}`};
    }

    // Perform DB operations inside transaction
    await createLanguagesForHandyman(handyman_id, languagesToAdd, db, transaction);
    await deleteLanguagesForHandyman(handyman_id, languagesToRemove, db, transaction);

    await transaction.commit(); 
    return {'message':'Languages updated successfully.'};
  } catch (error) {
    await transaction.rollback(); 
    throw new Error(error.message);
  }
};

module.exports = {updateLanguages};
