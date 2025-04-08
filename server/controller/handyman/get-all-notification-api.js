const {getAllNotification} = require('../../services/handyman/get-all-notification');

/**
 * Get All Notification API
 * @description This API retrieves all notifications for a specific handyman.
 * @param {request} req - The request object
 * @param {response} res - The response object
 * @returns {response<JSON>} - returns a JSON object containing all languages.
 */
const getAllNotificationAPI = async (req, res) => {
  try {
    // Get the handyman id from the request
    const handyman_id = req?.handyman?.handyman_id;
     
    // To get the notifications by passing handyman Id
    const response = await getAllNotification(handyman_id);
    
    return res.status(200).json({response});
  } catch (err) {
    if (err?.status) return res.status(err.status).json({'error':err.message});
    else return res.status(500).json({'error':err.message});
  }
};

module.exports = {getAllNotificationAPI};