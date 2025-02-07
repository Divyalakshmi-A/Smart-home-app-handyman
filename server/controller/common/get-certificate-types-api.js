const handyman = require('../../services/common/get-certification-types');

/**
 * Express API handler to retrieve all certificate types.
 *
 * @async
 * @function getCertificateTypesAPI
 * @param {object} req - Express request object.
 * @param {object} res - Express response object.
 * @returns {Promise<void>} - Sends a JSON response containing certificate types or an error message.
 */
const getCertificateTypesAPI = async (req, res) => {
  try {
    // Fetch certificate types from the service
    const response = await handyman.certificateTypes();

    // Send response with HTTP 200 status
    res.status(200).json({...response});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else return res.status(500).json({'error':error.message});
  }
};

// Export the API handler function
module.exports = {
  getCertificateTypesAPI
};
