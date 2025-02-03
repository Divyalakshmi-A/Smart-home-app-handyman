const handyman = require('../../services/common/login');

/**
 * Login with emailId and password API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} response props => message, token
 */
const loginAPI = async (req, res) => {
  try {
    const {email_Id, password} = req.body;
    console.log(typeof password);

    const response = await handyman.login(email_Id, password);

    res.status(200).json(response);
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  }
};

module.exports = {
  loginAPI
};