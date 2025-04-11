const {sendPushNotification} = require('../../utils/notification/send-push-notification');

/**
 * This Controller is for Sending Push Notifications
 * @param {Request} req
 * @param {Response} res
 * @returns {response <JSON>} Json response with Status code and Message
 */
const sendPushNotificationAPI = async (req, res) => {
  try {
    const response = await sendPushNotification(req);
    return res.status(200).json({'message':response.message});
  } catch (error) {
    if (error?.status) return res.status(error.status).json({'error':error.message});
    else if (error?.message) return res.status(500).json({'error':error.message});
    else return res.status(422).json({'error':error});
  }
};

module.exports = {sendPushNotificationAPI};
