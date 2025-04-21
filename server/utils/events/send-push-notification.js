const EventEmitter = require('events');

const {sendPushNotification} = require('../notification/send-push-notification');

// Create a new EventEmitter instance for handling push notifications
const pushNotificationEmitter = new EventEmitter();

// Listener for 'push' event: to send push notification
pushNotificationEmitter.on('push', async (notificationDetails) => {
  try {
    const {user_id, title, body} = notificationDetails;

    // Send the push notification
    await sendPushNotification(user_id, title, body);

  } catch (error) {
    // If the error is marked to skip retry (e.g. validation errors), exit early and don't retry
    if (error.skipRetry)   return;

    // Increment the retry count on failure
    notificationDetails.retryCount++;

    /**
     * Emit the push notification event again if retry count is within the max allowed limit.
     * Emit an 'error' event if maximum retries have been exceeded.
     */
    if (notificationDetails.retryCount <= process.env.MAX_RETRY_COUNT) {
      pushNotificationEmitter.emit('push', notificationDetails);
    } else {
      pushNotificationEmitter.emit('error', error);
    }
  }
});

// Listener for 'error' event: logs error message to the console
pushNotificationEmitter.on('error', (error) => {
  // eslint-disable-next-line no-console
  console.error(`PushNotificationError: ${error.message || error}`);
});

module.exports = {pushNotificationEmitter};

