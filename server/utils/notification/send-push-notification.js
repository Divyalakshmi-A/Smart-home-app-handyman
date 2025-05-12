const {getMessaging} = require('firebase-admin/messaging');
const admin = require('firebase-admin');

const model = require('../../models/db-connection');
const serviceAccount = require('../../config/smart-home-firebase-authentication-credential.json');

// Initialize Firebase app with service account credentials if not already initialized
if (!admin.apps.length) {
  // The 'cert' method loads the service account key, allowing the app to authenticate with Firebase services
  admin.initializeApp({
    'credential':admin.credential.cert(serviceAccount)
  });
}

// Map Firebase errors to appropriate status codes and messages
const errorMap = {
  'messaging/invalid-argument':[400, 'Invalid parameters: Check token, payload, TTL, etc.'],
  'messaging/registration-token-not-registered':[404, 'FCM token is not registered or expired.'],
  'messaging/sender-id-mismatch':[403, 'Sender ID mismatch with FCM token.'],
  'messaging/quota-exceeded':[429, 'Quota exceeded: Too many messages sent.'],
  'messaging/unavailable':[503, 'FCM service temporarily unavailable. Retry later.'],
  'messaging/internal-error':[500, 'Internal server error. Retry later.']
};

/**
 * Sends a push notification to all FCM tokens associated with a given user.
 *
 * - Validates the user ID, title, and body.
 * - Retrieves all FCM tokens for the user from the database.
 * - Sends notifications to each token.
 * - If a token is invalid (unregistered or malformed), it is removed from the database.
 * - Handles specific Firebase errors with mapped status codes and messages.
 *
 * @async
 * @function sendPushNotification
 * @param {number} user_id - The unique identifier of the user.
 * @param {string} title - The title of the notification to be sent.
 * @param {string} body - The body/content of the notification.
 * @returns {Promise<Object>} - A result object containing a status code and message.
 * @throws {Object} - Throws an error object with:
 *   - `status` {number} - HTTP status code representing the error.
 *   - `message` {string} - Description of the error.
 */
const sendPushNotification = async (user_id, title, body) => {
  try {
    // Initialize Sequelize models
    const db = await model.initializeModels();

    // Validate user_id
    if (!user_id) throw {'status':400, 'skipRetry':true, 'message':'user_id is required.'};

    // Validate title
    if (!title || typeof title !== 'string' || !title.trim()) throw {'status':400, 'skipRetry':true, 'message':'Notification title is required '};

    // Validate body
    if (!body || typeof body !== 'string' || !body.trim()) throw {'status':400, 'skipRetry':true, 'message':'Notification body is required '};

    // Fetch FCM tokens for the given user_id
    const tokensData = await db.userFcmId.findAll({'where':{user_id}});

    // If no tokens are found
    if (!tokensData.length)  return {'status':200, 'message':'No device found to receive the notification.'};

    // Extract unique FCM tokens
    const fcmTokens = [...new Set(tokensData.map(tokenObj => tokenObj.fcm_id))];
    const invalidTokens = [];

    // Iterate through all FCM tokens and send notifications
    for (const token of fcmTokens) {
      try {
        await getMessaging().send({
          token,
          'notification':{title, body}
        });
      } catch (err) {
        // Extract mapped error code and message
        const [code, message] = errorMap[err.code] || [500, 'Unknown FCM error occurred.'];

        // Collect tokens with known invalid/expired issues for deletion
        if (err.code === 'messaging/invalid-argument' || err.code === 'messaging/registration-token-not-registered') invalidTokens.push(token);

        // Handle sender ID mismatch separately
        else if (err.code === 'messaging/sender-id-mismatch') throw {'status':403, 'message':'Unauthorized request. Notification could not be sent due to a security issue.'};

        // Throw other Firebase-related errors
        else throw {'status':code, message};
      }
    }

    // Remove invalid tokens from database
    if (invalidTokens.length > 0) await db.userFcmId.destroy({'where':{'fcm_id':invalidTokens}});
  
    // Success response
    return {'status':200, 'message':'Notification sent successfully.'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('FCM Internal Error:', error);

    // Send formatted error
    throw {'status':error.status || 500, 'message':error.message || 'Unknown error occurred while sending push notification.', 'skipRetry':error.skipRetry};
  }
};

module.exports = {sendPushNotification};