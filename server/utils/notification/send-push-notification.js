// const {getMessaging} = require('firebase-admin/messaging');
// const admin = require('firebase-admin');

// // Initialize the Firebase app with your service account credentials
// const serviceAccount = require('../../../config/smart-home-firebase-authentication-credential.json');

// admin.initializeApp({
//   'credential':admin.credential.cert(serviceAccount)
// });

// /**
//  * Sends a push notification to a patient regarding their consultation status update.
//  * 
//  * @param {string} fcmToken - The FCM token of the patient to whom the notification will be sent.
//  * @param {string} title - The title of the notification.
//  * @param {string} body - The body of the notification.
//  * 
//  * @returns {Promise<{message: string}>} A success message indicating the notification was sent.
//  * 
//  * @throws {Error} Throws an error if the notification fails to send.
//  */
// const sendPushNotification = async (req) => {

//   const {fcmToken, title, body}=req.body;
//   try {
//     const notificationPayload = {
//       'token':fcmToken,
//       'notification':{
//         'title':title,  
//         'body':body 
//       }
//     };

//     // Send the notification
//     await getMessaging().send(notificationPayload);

//     // Return a success message
//     return {'message':'Notification sent successfully'};
//   } catch (error) {
//     throw new Error('Failed to send push notification');
//   }
// };

// module.exports = {sendPushNotification};

const {getMessaging} = require('firebase-admin/messaging');
const admin = require('firebase-admin');

// Initialize Firebase only once (important if this file is imported multiple times)
if (!admin.apps.length) {
  const serviceAccount = require('../../../config/smart-home-firebase-authentication-credential.json');
  admin.initializeApp({
    'credential':admin.credential.cert(serviceAccount)
  });
}

/**
 * Sends a push notification.
 * 
 * @param {object} req - Request object with body { fcmToken, title, body }.
 * @returns {Promise<{message: string}>}
 */
const sendPushNotification = async (req) => {
  const {fcmToken, title, body} = req.body;

  // Basic validation
  if (!fcmToken || typeof fcmToken !== 'string') {
    throw new Error('FCM token is missing or invalid');
  }

  try {
    const notificationPayload = {
      'token':fcmToken,
      'notification':{
        title,
        body
      }
    };

    // Send the notification
    const response = await getMessaging().send(notificationPayload);
    // eslint-disable-next-line no-console
    console.log('Notification sent. Firebase response:', response);

    return {'message':'Notification sent successfully'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error sending notification:', error.code, error.message);
    throw new Error(`Failed to send push notification: ${error.message}`);
  }
};

module.exports = {sendPushNotification};
