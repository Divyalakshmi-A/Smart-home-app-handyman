const common = require('../../services/common/get-identity-type');

/**
 * Get All government identity type API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response
 * @returns {response <JSON>} Government Identity Type Details
 */
const getIdentityTypesAPI = async (req, res) => {
  try {
    const response = await common.getIdentityTypes();

    res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  }
};

module.exports = {getIdentityTypesAPI};