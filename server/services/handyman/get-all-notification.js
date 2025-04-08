const model = require('../../models/db-connection');

/**
 * Get all notifications for a specific handyman.
 * @param {number} handyman_id - The ID of the handyman whose notifications are to be fetched.
 * @returns {object[]} An array of notifications for the specified handyman.
 */
const getAllNotification = async (handyman_id) => {
  try {
    const db = await model.initializeModels();

    /**
     * Query to retrieve all notifications for a specific handyman.
     * 'where': Filters notifications based on recipient_id and recipient_type ('Handyman').
     * 'attributes': Specifies the exact fields to retrieve from the notification table.
     * The resulting data is formatted into an array of structured objects containing
     * notification_id, booking_id, quote_id, recipient_id, recipient_type, title, message, and read_status.
     */
    const notifications = await db.notification.findAll({
      'where':{
        'recipient_id':handyman_id,
        'recipient_type':'Handyman' 
      },
      'attributes':[
        'notification_id',
        'booking_id',
        'quote_id',
        'recipient_id',
        'recipient_type',
        'chat_id',
        'title',
        'message',
        'read_status'
      ]
    });

    if (!notifications || notifications.length === 0) throw {'status':400, 'message':'No notifications found for this handyman'};
    
    /**
     * Format notifications into a clean JSON array with selected fields
     * Each object represents one notification for the handyman
     */
    const formattedNotifications = notifications.map(notification => ({
      'notification_id':notification.notification_id,
      'booking_id':notification.booking_id,
      'quote_id':notification.quote_id,
      'recipient_id':notification.recipient_id,
      'recipient_type':notification.recipient_type,
      'chat_id':notification.chat_id,
      'title':notification.title,
      'message':notification.message,
      'read_status':notification.read_status
    }));

    return formattedNotifications;
  } catch (error) {
    throw error;
  }
};

module.exports = {getAllNotification};
