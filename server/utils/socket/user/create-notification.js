/**
 * Creates a new notification for a specific chat
 * @param {Object} db - Database instance
 * @param {String} chat_id - Unique ID for the chat 
 * @param {String} handyman_id - Unique ID for the handyman 
 * @param {String} booking_id - Unique ID for the booking 
 * @returns {Boolean} - Returns true if notification entry is created
 */
const createNotification = async (db, chat_id, handyman_id, booking_id) => {
  try { 

    // Check if a notification already exists 
    const existingNotification = await db.notification.findOne({
      'where':{
        'recipient_id':handyman_id,
        'booking_id':booking_id,
        'chat_id':chat_id,
        'read_status':'Unread'
      }
    });

    // If no existing notification, create a new one
    if (!existingNotification) {
      // Create new notification
      await db.notification.create({
        'recipient_id':handyman_id,
        'recipient_type':'Handyman',
        'booking_id':booking_id,
        'title':'New message',
        'message':`Message is received for this booking #${booking_id}`,
        'read_status':'Unread',
        'chat_id':chat_id
      });
    }

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creating notification entry:', error);
  }
};

module.exports = {createNotification};