const {getMessaging} = require('firebase-admin/messaging');
const admin = require('firebase-admin');
const model = require('../../models/db-connection');
const serviceAccount = require('../../../config/smart-home-firebase-authentication-credential.json');

// Initialize Firebase
if (!admin.apps.length) {
  admin.initializeApp({
    'credential':admin.credential.cert(serviceAccount)
  });
}

/**
 * Sends push notifications to all FCM tokens of a user.
 * Invalid tokens will be removed from the DB.
 */
const sendPushNotification = async (req) => {
  const db = await model.initializeModels();
  const {user_id, title, body} = req.body;

  // Basic validations for request body
  if (!user_id || typeof user_id !== 'number') {
    return {'success':false, 'statusCode':400, 'message':'Valid user_id is required.'};
  }

  if (!title || typeof title !== 'string' || !title.trim()) {
    return {'success':false, 'statusCode':400, 'message':'Notification title is required and must be a valid string.'};
  }

  if (!body || typeof body !== 'string' || !body.trim()) {
    return {'success':false, 'statusCode':400, 'message':'Notification body is required and must be a valid string.'};
  }

  try {
    // Get all FCM tokens for the user from DB
    const tokensData = await db.userFcmId.findAll({'where':{user_id}});

    console.log(tokensData);
    
    if (!tokensData.length) {
      return {'success':false, 'statusCode':404, 'message':'No FCM tokens found for this user.'};
    }

    // Remove duplicates (if any) from the tokens
    const fcmTokens = [...new Set(tokensData.map(t => t.token))];

    // Validate tokens using Firebase Admin SDK
    const validTokens = [];
    const invalidTokens = [];

    // Check each token's validity
    for (const token of fcmTokens) {
      try {
        // Send a request to Firebase to check token validity
        await getMessaging().sendToDevice(token, {'notification':{title, body}});
        validTokens.push(token);  
      } catch (error) {
        // If error occurs, it's an invalid token
        const errorCode = error.code;
        if (
          errorCode === 'messaging/invalid-argument'
          || errorCode === 'messaging/registration-token-not-registered'
        ) {
          invalidTokens.push(token);
        }
      }
    }

    // Send notifications only to valid tokens
    if (validTokens.length > 0) {
      const messages = validTokens.map(token => ({
        token,
        'notification':{title, body}
      }));

      // Send all valid notifications
      await getMessaging().sendEach(messages);
    }

    // Clean up invalid tokens from the DB
    if (invalidTokens.length > 0) {
      await db.userFcmId.destroy({'where':{'fcm_id':invalidTokens}});
      // eslint-disable-next-line no-console
      console.log('Removed invalid tokens:', invalidTokens);
    }

    return {
      'success':true,
      'statusCode':200,
      'message':`Notification sent to ${validTokens.length} valid devices. ${invalidTokens.length} invalid tokens removed.`
    };

  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('FCM Error:', error.code, error.message);

    const errorMap = {
      'messaging/invalid-argument':[400, 'Invalid parameters: Check token, payload, TTL, etc.'],
      'messaging/registration-token-not-registered':[404, 'FCM token is not registered or expired.'],
      'messaging/sender-id-mismatch':[403, 'Sender ID mismatch with FCM token.'],
      'messaging/quota-exceeded':[429, 'Quota exceeded: Too many messages sent.'],
      'messaging/unavailable':[503, 'FCM service temporarily unavailable. Retry later.'],
      'messaging/internal-error':[500, 'Internal server error. Retry later.'],
      'messaging/third-party-auth-error':[401, 'Invalid/missing APNs or Web Push credentials.']
    };

    const [statusCode, message] = errorMap[error.code] || [500, `Unknown error: ${error.message}`];
    return {'success':false, statusCode, message};
  }
};

module.exports = {sendPushNotification};
