const dbModel = require('../../models/db-connection');
const utils = require('../../utils/handyman/chat-with-user');

/**
 * Handle real-time chat using socket.io
 * @param {object} io - Socket.io instance
 */
const chatWithUser = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Listen for incoming messages from the handyman
    socket.on('sendMessage', async (data) => {
      try {
        const {chat_id, handyman_id, message} = data;

        // Initialized Models
        const db = await dbModel.initializeModels();

        // Check if chat exists
        const chatExist = await db.chat.findOne({
          'where':{chat_id, handyman_id}
        });

        if (!chatExist) {
          socket.emit('errorMessage', {'message':'Chat is not enabled', 'status':400});
          return;
        }

        // Encrypt the message
        const messageEncrypt = await utils.encryptMessage(message);
        if (!messageEncrypt) {
          socket.emit('errorMessage', {'message':'Unable to encrypt message', 'status':500});
          return;
        }

        // Store the message in the database
        const messageEntry = await db.message.create({
          chat_id,
          'sender_id':handyman_id,
          'message':messageEncrypt,
          'sender_type':'handyman',
          'read_status':'Unread'
        });

        if (!messageEntry) {
          socket.emit('errorMessage', {'message':'Unable to send message', 'status':500});
          return;
        }

        // Emit message to the specific user (receiver)
        io.to(`chat_${chat_id}`).emit('receiveMessage', {
          chat_id,
          'sender_id':handyman_id,
          'message':message,
          'sender_type':'handyman',
          'read_status':'Unread'
        });

        // Send success response to the sender
        socket.emit('successMessage', {'message':'Message sent successfully', 'status':200});
      } catch (error) {
        console.error('Error while sending message:', error);
        socket.emit('errorMessage', {'message':error.message, 'status':500});
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = {chatWithUser};
