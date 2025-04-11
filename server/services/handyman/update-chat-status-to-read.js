const model = require('../../models/db-connection');

/**
 * Update chat status to read.
 * @param {number} booking_id - Booking ID
 * @param {number} handyman_id - Handyman ID
 * @throws {Object} Throws an error if there is any failure occurred.
 * @returns {Promise<Object>} A success message indicating the chat status was updated.
 */
const getSpecificChat = async (chat_id, handyman_id) => {
  try {
    // Initialize the db models.
    const db = await model.initializeModels();

    const chat = await db.chat.findOne({
      'where':{chat_id, handyman_id},
      'attributes':['user_id']
    });
    
    // If chat not found throws an error.
    if (!chat) throw {'status':400, 'message':'Chat not found.'};
    
    const updateReadStatus = db.message.update({
      'read_status':'Read',
      'where':{'read_status':false, 'sender_id':chat.user_id, 'sender_type':'user', 'chat_id':chat_id}
    });
    
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error fetching chat messages:', error);
    throw error;
  }
};

module.exports = {getSpecificChat};