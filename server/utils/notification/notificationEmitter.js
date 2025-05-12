const pushNotification = require('../events/send-push-notification');

/**
 * Emits a push notification event to a user with given title and message body.
 * 
 * @param {string} user_id - ID of the user to receive the notification
 * @param {string} title - Title of the push notification
 * @param {string} body - Body content/message of the notification
 */
const notificationEmitter = (user_id, title, body) => {
  // Construct the notification payload
  const payload = {
    user_id,
    title,
    body,
    // Initialize retry count
    'retryCount':0 
  };

  // Emit the notification event
  const notify = pushNotification.pushNotificationEmitter.emit('push', payload);

  // eslint-disable-next-line no-console
  console.log(`-----${title}----`, notify);
};

module.exports = {notificationEmitter};