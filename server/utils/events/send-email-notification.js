const EventEmitter = require('events');

const email = require('../../services/mail/mail-content');
const mail = require('../../services/mail/send-mail');

// Create a new EventEmitter instance for handling Email-app notifications
const EmailAppNotificationEmitter = new EventEmitter();

// Listener for 'start' event: to store notification in db
EmailAppNotificationEmitter.on('start', async(notificationDetails) => {
  try {
    // Call this function for email content.
    const response = await email.emailContent(notificationDetails);

    // Call this function to send Mail.
    await mail.sendMail(response);

  } catch (error){
    // Increment the retry count on failure
    notificationDetails.retryCount++;

    /**
     * Emit the EmailAppNotification 'start' event if retry count is within the max allowed limit.
     * Emit an 'error' event if maximum retries have been exceeded.
     */
    if (notificationDetails.retryCount <= process.env.MAX_RETRY_COUNT) EmailAppNotificationEmitter.emit('start', notificationDetails);
    else EmailAppNotificationEmitter.emit('error', error);
  }
});

// Listener for 'error' event: logs error message to the console
EmailAppNotificationEmitter.on('error', (error) => {
  // eslint-disable-next-line no-console
  console.error(`EmailAppNotificationError: ${error.message}`);
});

module.exports = {EmailAppNotificationEmitter};