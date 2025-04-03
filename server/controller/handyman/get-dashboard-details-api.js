const handyman = require('../../services/handyman/get-dashboard-details');

/**
 * Get Dashboard Details API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} It returns the dashboard details for the handyman.
 */
const getDashboardDetailsAPI = async (req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;

    // To get the dashboard details by passing handyman Id
    const response = await handyman.getDashboardDetails(handyman_id);

    return res.status(200).json({...response});
  } catch (err) {
    return res.status(500).json({'error':err});
  }
};

module.exports = {getDashboardDetailsAPI};
