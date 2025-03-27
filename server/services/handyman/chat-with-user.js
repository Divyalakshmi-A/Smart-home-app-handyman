const dbModel = require('../../models/db-connection');
const utils = require('../../utils/handyman/chat-with-user');

/**
 * Send a message to a user
 * @param {number} chat_id - The unique ID of the chat.
 * @param {number} handyman_id - The unique ID of the handyman.
 * @param {string} message - The message to send.
 * @returns {object} returns a success message indicating the message was sent successfully.
 * @throws {object} throws an error if the message was not sent successfully.
 */
const chatWithUser = async (chat_id, handyman_id, message) => {
  try {
    // Initialized Models
    const db = await dbModel.initializeModels();

    // Creating the database Query to check if chat exist
    const chatExist = await db.chat.findOne({
      'where':{'chat_id':chat_id, 'handyman_id':handyman_id}
    });

    // Throw error if chat not found
    if (!chatExist) throw {'message':'Chat is not enable', 'status':400};

    // Encrypting the message
    const messageEncrypt = await utils.encryptMessage(message);
    
    // Throw error if message not encrypted
    if (!messageEncrypt) throw {'message':'Unable to encrypt message', 'status':500};

    // Creating the database Query to store message in message table
    const messageEntry = await db.message.create({
      'chat_id':chat_id,
      'sender_id':handyman_id,
      'message':messageEncrypt,
      'sender_type':'handyman',
      'read_status':'Unread'
    });

    // Throw error if message not sent
    if (!messageEntry) throw {'message':'Unable to send message', 'status':500};

    return {'message':'Message sent successfully', 'status':200};
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error while sending message', error);
    throw error;
  } 
};

module.exports = {chatWithUser};