/**
 * Creates a new notification for a specific chat
 * @param {Object} db - Database instance
 * @param {String} chat_id - Unique ID for the chat 
 * @param {String} user_id - Unique ID for the user 
 * @param {String} booking_id - Unique ID for the booking 
 * @returns {Object} notificationEntry
 */
const createNotification = async (db, chat_id, user_id, booking_id) => {
  try { 
    // Create a new notification entry
    const notificationEntry = await db.notification.create({
      'recipient_id':user_id,
      'recipient_type':'User',
      'booking_id':booking_id,
      'title':'New message',
      'message':'New message received',
      'read_status':'Unread',
      'chat_id':chat_id
    });

    // Throw error if notification entry is not created
    if (!notificationEntry) {
      // eslint-disable-next-line no-console
      console.error(`Failed to entry the notification for chat id: ${chat_id}`);
      return;
    }

    return notificationEntry;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creating notification entry:', error);
  }
};

module.exports = {createNotification};