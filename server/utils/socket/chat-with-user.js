const dbModel = require('../../models/db-connection');
const utils = require('./encrypt-message');
const {getPaymentStatus} = require('./get-payment-status');

/**
 * Initializes WebSocket events for handyman-user chat communication
 * @param {Object} io - Socket.io instance 
 */
const chatWithUser = async(io) => {

  // Event triggered when a new client connects to the socket
  io.on('connection', (socket) => {
    // eslint-disable-next-line no-console
    console.log('Connected to socket:', socket.id);

    /**
     * Event to join a specific chat room
     * Each chat room is uniquely identified by chat_id
     * @param {string} chat_id - Unique ID for the chat
     */
    socket.on('joinChatRoom', async (chat_id) => {
      try {
        socket.join(`chat_${chat_id}`);
        socket.emit('successMessage', {
          'message':`Joined chat room ${chat_id}`
        });
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error joining chat room:', error);
        socket.emit('errorMessage', {
          'message':'Internal server error during room join.',
          'status':500
        });
      }
    });

    /**
     * Event to handle send message from the handyman,
     * contains chat_id, handyman_id and message
     * @param {Object} chatDetails - Object containing chat_id, handyman_id and message
     */
    socket.on('sendMessage', async (chatDetails) => {
      const {chat_id, handyman_id, message} = chatDetails;

      try {
        // Initialize models
        const db = await dbModel.initializeModels();

        // Check payment status every time before sending
        const {paymentStatus} = await getPaymentStatus(chat_id, db);
        
        // Throw error if payment is confirmed
        if (paymentStatus === 'Confirmed') {
          socket.emit('errorMessage', {
            'message':'Cannot send message.',
            'status':400
          });
          return;
        }

        // Check if chat belongs to the handyman or not
        const chatExist = await db.chat.findOne({
          'where':{chat_id, handyman_id}
        });

        // Throw error if chat is not enabled
        if (!chatExist) throw {'message':'Chat details not found', 'status':400};

        // Encrypt message using crypto
        const encryptedMessage = await utils.encryptMessage(message);

        // Throw error if encryption failed
        if (!encryptedMessage) throw {'message':'Encryption failed', 'status':500};

        // Save the message, sender_id, message, sender_type and read_status
        const messageEntry = await db.message.create({
          chat_id,
          'sender_id':handyman_id,
          'message':encryptedMessage,
          'sender_type':'handyman',
          'read_status':'Unread'
        });
        if (!messageEntry) throw {'message':'Failed to save message', 'status':500};

        // Emit the message back to sender to confirm successful save
        socket.emit('successMessage', messageEntry);

      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error sending message:', err);
        socket.emit('errorMessage', {
          'message':err.message || 'Something went wrong',
          'status':err.status || 500
        });
      }
    });

    // Event triggered when the client disconnects from the socket
    socket.on('disconnect', () => {
      // eslint-disable-next-line no-console
      console.log('Socket disconnected:', socket.id);
    });
  });
};

module.exports = {chatWithUser};
