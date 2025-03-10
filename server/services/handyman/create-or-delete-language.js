const {updateLanguagesForHandyman, validateLanguages} = require('../../utils/handyman/create-or-delete-language');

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
    // Validate language codes before making changes
    if (languagesToAdd.length > 0) {
      validateLanguages(languagesToAdd);
    }

    // Call the new function that handles both create and delete operations
    const message = await updateLanguagesForHandyman(handyman_id, languagesToAdd, languagesToRemove);

    return {message};
  } catch (error) {
    throw error;
  }
};

module.exports = {updateLanguages};
