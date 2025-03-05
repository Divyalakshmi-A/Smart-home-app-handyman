const {getAllLanguages} = require('../../services/handyman/get-all-languages');

/**
 * Retrieves all available languages from the service.
 * @param {request} req - The request object
 * @param {response} res - The response object
 * @returns {Promise<void>} - A promise that resolves when the response is sent
 */
const getAllLanguagesAPI = async (req, res) => {
  try {
    // Getting all languages
    const languages = await getAllLanguages();
    
    return res.status(200).json({languages});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    return res.status(500).json({'error':'An unexpected error occurred.'});
  }
};

module.exports = {getAllLanguagesAPI};