/**
 * Message creation for a specific chat
 * @param {Object} db - Database instance
 * @param {String} chat_id - Unique ID for the chat 
 * @param {String} handyman_id - Unique ID for the handyman 
 * @param {String} encryptedMessage - Encrypted message
 * @returns {Boolean} - Returns true if message entry is created
 * @throws {Error} - Throws error if message entry is not created
 */
const createMessage = async (db, chat_id, handyman_id, encryptedMessage) => {
  try {
    // Save the message, sender_id, message, sender_type and read_status
    const messageEntry = await db.message.create({
      chat_id,
      'sender_id':handyman_id,
      'message':encryptedMessage,
      'sender_type':'handyman',
      'read_status':'Unread'
    });

    // Throw error if message entry is not created
    if (!messageEntry) throw {'status':400, 'message':'Failed to send message please try again later'};

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error creating message for chat id: ${chat_id}`, error);
    throw error;
  }
};

module.exports = {createMessage};