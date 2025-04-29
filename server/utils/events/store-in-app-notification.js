const EventEmitter = require('events');

const {storeInAppNotification} = require('../notification/store-in-app-notification');

// Create a new EventEmitter instance for handling in-app notifications
const InAppNotificationEmitter = new EventEmitter();

// Listener for 'start' event: to store notification in db
InAppNotificationEmitter.on('start', async(notificationDetails) => {
  try {
    // Store the notification in the database
    await storeInAppNotification(notificationDetails);

  } catch (error){
    // Increment the retry count on failure
    notificationDetails.retryCount++;

    /**
     * Emit the InAppNotification 'start' event if retry count is within the max allowed limit.
     * Emit an 'error' event if maximum retries have been exceeded.
     */
    if (notificationDetails.retryCount <= process.env.MAX_RETRY_COUNT) InAppNotificationEmitter.emit('start', notificationDetails);
    else InAppNotificationEmitter.emit('error', error);
  }
});

// Listener for 'error' event: logs error message to the console
InAppNotificationEmitter.on('error', (error) => {
  // eslint-disable-next-line no-console
  console.error(`InAppNotificationError: ${error.message}`);
});

module.exports = {InAppNotificationEmitter};