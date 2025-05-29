const admin = require('../../services/admin/get-user-and-handyman-stats');

/**
 * Get user stats API
 * @param {request} req => HTTP request
 * @param {response} res => HTTP response.
 * @returns {response<JSON>} user stats details.
 */
const getUserAndHandymanStatsAPI = async (req, res) => {
  try {
    // Get user status details
    const response = await admin.getUserAndHandymanStats();

    // Send response with HTTP 200 status
    return res.status(200).json({...response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else if (err?.message) return res.status(500).json({'error':err.message});
    else return res.status(422).json({'error':err});
  }
};

module.exports = {getUserAndHandymanStatsAPI};