const model = require('../../models/db-connection');

/**
 * Used to store the notification information in database
 * @param {object} notificationDetails
 * @param {Number|null} notificationDetails.booking_id
 * @param {Number|null} notificationDetails.quote_id
 * @param {Number|null} notificationDetails.chat_id
 * @param {Number} notificationDetails.recipient_id
 * @param {String} notificationDetails.recipient_type
 * @param {String} notificationDetails.title
 * @param {String} notificationDetails.message
 * @returns {Promise<Boolean>} true
 */
const storeInAppNotification = async (notificationDetails) => {
  try {
    // Initializes database models
    const db = await model.initializeModels();

    const {booking_id = null, quote_id = null, chat_id = null, recipient_id, recipient_type, title, message} = notificationDetails;

    // Db query to store the notifications data
    await db.notification.create({
      booking_id,
      quote_id,
      chat_id,
      recipient_id,
      recipient_type,
      title,
      message,
      'read_status':'Unread'
    });

    return true;
  } catch (error) {
    throw error;
  }
};

module.exports = {storeInAppNotification};