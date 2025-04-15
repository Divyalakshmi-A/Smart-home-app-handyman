const model = require('../../models/db-connection');

/**
 * Update chat status to read.
 * @param {number} chat_id -The unique id for chat. 
 * @param {number} handyman_id - The unique id for handyman.
 * @throws {Object} Throws an error if the handyman is not found, the file type is invalid, or the database update fails.
 * @returns {Promise<Object>} A success message indicating the handyman's chat status was updated.
 */
const updateChatStatusToRead = async (chat_id, handyman_id) => {
  try {
    // Initialize the db models.
    const db = await model.initializeModels();

    // Fetch chat details for the handyman.
    const chat = await db.chat.findOne({
      'where':{chat_id, handyman_id},
      'attributes':['user_id']
    });

    // Chat not found for the handyman throws an error.
    if (!chat) throw {'status':400, 'message':'Chat not found.'};

    /**
     * Perform update operation in message table.
     * The message status to read when the status is unread, sender_id contains user_id, sender_type is user and chat_id.
     */
    const updateReadStatus = await db.message.update(
      {'read_status':'Read'},
      {
        'where':{
          'read_status':'Unread',
          'sender_id':chat.user_id,
          'sender_type':'user',
          'chat_id':chat_id
        }
      });

    if (updateReadStatus[0] > 0) return {'status':200, 'message':'Message marked as read.'};
    else throw {'status':400, 'message':'No unread messages to update.'};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error updating chat messages:', error);
    throw error;
  }
};

module.exports = {updateChatStatusToRead};