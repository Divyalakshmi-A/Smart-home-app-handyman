const model = require('../../models/db-connection');

/**
 * Get all languages from the database.
 * @returns {Array<object>} Returns all languages with their IDs.
 */
const getLanguage = async () => {
  try {
    // Call the function to retrieve the data models
    const db = await model.initializeModels();
    
    // Query to get all languages and their IDs
    const languageDetails = await db.language.findAll({
      'attributes':['language_id', 'language']
    });
    
    return {languageDetails};
  } catch (error) {
    throw error;
  }
};

module.exports = {getLanguage};