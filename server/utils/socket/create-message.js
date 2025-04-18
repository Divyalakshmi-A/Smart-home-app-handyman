const moment = require('moment');

/**
 * Message creation for a specific chat
 * @param {Object} db - Database instance
 * @param {String} chat_id - Unique ID for the chat 
 * @param {String} handyman_id - Unique ID for the handyman 
 * @param {String} message - message from the user
 * @returns {Object} - Returns object with chat_id, sender_type, message, read_status and createdAt
 * @throws {Error} - Throws error if message entry is not created
 */
const createMessage = async (db, chat_id, handyman_id, message) => {
  try {
    // Throw error if message is empty
    if(!message) throw {'status':400, 'message':'Message cannot be empty'};
    
    // Save the message, sender_id, message, sender_type and read_status
    const messageEntry = await db.message.create({
      chat_id,
      'sender_id':handyman_id,
      'message':message,
      'sender_type':'handyman',
      'read_status':'Unread',
      'createdAt':moment.utc().toDate()
    });

    // Throw error if message entry is not created
    if (!messageEntry) throw {'status':400, 'message':'Failed to send message please try again later'};

    return {
      'chat_id':messageEntry?.chat_id,
      'sender_type':messageEntry?.sender_type,
      'message':messageEntry?.message,
      'read_status':messageEntry?.read_status,
      'created_at':messageEntry?.createdAt
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error creating message for chat id: ${chat_id}`, error);
    throw error;
  }
};

module.exports = {createMessage};