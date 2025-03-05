const {getAllLanguages} = require('../../services/handyman/get-all-languages');

/**
 * Retrieves all available languages from the service.
 * @param {request} req - The request object
 * @param {response} res - The response object
 * @returns {response<JSON>} - returns a JSON object containing all languages.
 */
const getAllLanguagesAPI = async (req, res) => {
  try {
    // Getting all languages
    const languages = await getAllLanguages();
    
    return res.status(200).json({languages});
  } catch (err) {
    return res.status(500).json({'error':'An unexpected error occurred.'});
  }
};

module.exports = {getAllLanguagesAPI};