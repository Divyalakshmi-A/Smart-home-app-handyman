const handyman = require('../../services/handyman/delete-account');

/**
 * Delete account API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} message
 */
const deleteAccountAPI = async (req, res) => {
  try {
    // Fetch the handyman_id
    const handyman_id = req?.handyman?.handyman_id;

    const response = await handyman.deleteAccount(handyman_id);

    return res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  }
};

module.exports = {deleteAccountAPI};