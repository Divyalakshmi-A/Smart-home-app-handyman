const dbModel = require('../../models/db-connection');
const utils = require('./chat-with-user-encryption');

/**
 * Handyman chat with user
 * @param {Object} io - Socket.io instance 
 */
const chatWithUser = async(io) => {

  // Check if socket is connected
  io.on('connection', (socket) => {
    // eslint-disable-next-line no-console
    console.log('Connected to socket:', socket.id);

    /**
     * Listen to event to join chat room
     * Join chat room
     * @param {string} chat_id - Chat id
     */
    socket.on('joinChatRoom', (chat_id) => {
      socket.join(`chat_${chat_id}`);
    });

    // Listen to event to send message contains chat_id, handyman_id and message
    socket.on('sendMessage', async (data) => {

      // Destructure the data
      const {chat_id, handyman_id, message} = data;
      try {

        // Initialize models
        const db = await dbModel.initializeModels();

        // Check if chat is enabled
        const chatExist = await db.chat.findOne({
          'where':{chat_id, handyman_id}
        });

        // Throw error if chat is not enabled
        if (!chatExist) throw {'message':'Chat is not enabled', 'status':400};

        // Encrypt message using crypto
        const encryptedMessage = await utils.encryptMessage(message);

        // Throw error if encryption failed
        if (!encryptedMessage) throw {'message':'Encryption failed', 'status':500};

        // Query to save the message, sender_id, message, sender_type and read_status
        const messageEntry = await db.message.create({
          chat_id,
          'sender_id':handyman_id,
          'message':encryptedMessage,
          'sender_type':'handyman',
          'read_status':'Unread'
        });
        
        // Throw error if not saved
        if (!messageEntry) throw {'message':'Message not saved', 'status':500};

        // Emit success message if data is saved in database
        socket.emit('successMessage', messageEntry);

      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error sending message:', err);
        socket.emit('errorMessage', {
          'message':err.message,
          'status':err.status 
        });
      }
    });

    // Disconnect event
    socket.on('disconnect', () => {
      // eslint-disable-next-line no-console
      console.log('Socket disconnected');
    });
  });
};

module.exports = {chatWithUser};
