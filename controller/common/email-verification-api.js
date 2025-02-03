const verify = require('../../services/common/verify-otp');


/**
 * Verify the emailId API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {JSON} response => props - message
 */
const emailVerificationAPI = async (req, res) => {
  try {
    const {otp, token} = req.body;

    // Function call for verify the emailId
    const response = await verify.verifyEmailId(otp, token);

    res.status(200).json({...response});

  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else res.status(422).json({'error':error});
  }
};

module.exports = {
  emailVerificationAPI
};
