const {getAllNotifications} = require('../../services/handyman/get-all-notifications');

/**
 * Get All Notification API
 * @description This API retrieves all notifications for a specific handyman.
 * @param {request} req - The request object
 * @param {response} res - The response object
 * @returns {response<JSON>} - returns a JSON object containing all notifications.
 */
const getAllNotificationsAPI = async (req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;
     
    // To get all notifications by passing handyman Id
    const notifications = await getAllNotifications(handyman_id);
    
    return res.status(200).json({notifications});
  } catch (err) {
    return res.status(500).json({'error':err.message});
  }
};

module.exports = {getAllNotificationsAPI};