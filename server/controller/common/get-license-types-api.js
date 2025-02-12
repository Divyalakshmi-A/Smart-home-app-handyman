const handyman = require('../../services/common/get-license-types');

/**
 * Express API handler to retrieve all license types.
 *
 * @async
 * @function getLicenseTypesAPI
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @returns {res<JSON>e:\Smart-Home-app\server\controllers\common\serve-space-image-file-api.js} - Sends a JSON response containing license types or an error message.
 */
const getLicenseTypesAPI = async (req, res) => {
  try {
    // Fetch license types from the service
    const response = await handyman.licenseTypes();

    // Send response with HTTP 200 status
    res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  }
};

// Export the API handler function
module.exports = {
  getLicenseTypesAPI
};
