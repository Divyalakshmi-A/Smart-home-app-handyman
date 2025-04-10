const {getMessaging} = require('firebase-admin/messaging');
const admin = require('firebase-admin');

// Initialize Firebase App with Service Account
const serviceAccount = require('../../../config/smart-home-firebase-authentication-credential.json');

// Firebase should only be initialized once to avoid app duplication errors
if (!admin.apps.length) {
  // Initialize the Firebase Admin SDK with a service account credential
  admin.initializeApp({
    // The 'cert' method is used to provide a service account JSON key file that grants administrative access to Firebase services.
    'credential':admin.credential.cert(serviceAccount)  
  });
}

/**
 * Sends a push notification to a device using Firebase Cloud Messaging (FCM).
 *
 * @param {object} req - The Express request object containing body parameters
 * @param {string} fcmToken - The FCM token of the target device
 * @param {string} title - The title of the push notification
 * @param {string} body - The body content of the push notification
 * @returns {Promise<object>} - The result of the status update.
 * @throws {Error} -Will throw an error object with a `message` and `status` in case of validation or FCM failure
 */
const sendPushNotification = async (fcmToken, title, body) => {
  try {
    // Ensure FCM token exists and is a non-empty string and FCM requires a valid token to identify the target device
    if (!fcmToken || typeof fcmToken !== 'string' || !fcmToken.trim()) throw {'message':'FCM token is required and must be a valid string.', 'status':400};

    // Ensure notification title is provided and the title is what appears as the bold text in the push banner
    if (!title || typeof title !== 'string' || !title.trim()) throw {'message':'Notification title is required and must be a valid string.', 'status':400};

    // Ensure notification body is provided and the body is the main message shown in the notification
    if (!body || typeof body !== 'string' || !body.trim()) throw {'message':'Notification body is required and must be a valid string.', 'status':400};

    // Build the notification payload for FCM
    const payload = {
      'token':fcmToken,
      'notification':{title, body}
    };

    // Send the notification using Firebase Admin SDK
    await getMessaging().send(payload);

    // Return a minimal success object to controller
    return {
      'message':'Notification sent successfully',
      'status':200
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('FCM Error:', error.code, error.message);

    /**
     * FCM error mapping
     * Maps specific Firebase error codes to human-readable messages and HTTP status codes
     * This helps return consistent and user-friendly error responses to the frontend
     */
    const errorMap = {
      'messaging/invalid-argument':[400, 'Invalid parameters: Check token, payload, TTL, etc.'],
      'messaging/registration-token-not-registered':[404, 'FCM token is not registered or expired.'],
      'messaging/sender-id-mismatch':[403, 'Sender ID mismatch with FCM token.'],
      'messaging/quota-exceeded':[429, 'Quota exceeded: Too many messages sent.'],
      'messaging/unavailable':[503, 'FCM service temporarily unavailable. Retry later.'],
      'messaging/internal-error':[500, 'Internal server error. Retry later.']
    };

    // If the error code exists in the map, use it; otherwise return a generic 500
    const [status, message] = errorMap[error.code] || [500, `Unknown error: ${error.message}`];

    throw {message, status};
  }
};

module.exports = {sendPushNotification};
