const {getAllLanguages} = require('../../services/handyman/get-languages');

const getAllLanguagesAPI = async (req, res) => {
  try {
    // Getting all languages
    const response = await getAllLanguages();

    return res.status(200).json({'languages':response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getAllLanguagesAPI};