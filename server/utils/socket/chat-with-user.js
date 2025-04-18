const dbModel = require('../../models/db-connection');
const {getPaymentStatus} = require('./get-payment-status');
const {createNotification} = require('./create-notification');
const {createMessage} = require('./create-message');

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
    socket.on('handymanJoinChatRoom', async (chat_id) => {
      try {
        socket.join(`chat_${chat_id}`);
        socket.emit('handymanSuccessMessage', {
          'message':`Handyman joined chat room ${chat_id}`
        });
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error joining chat room:', error);
        socket.emit('handymanErrorMessage', {
          'message':'Failed to join chat room',
          'status':500
        });
      }
    });

    /**
     * Event to handle send message from the handyman
     * @param {Object} chatDetails - Object containing chat_id, handyman_id and message
     */
    socket.on('handymanSendMessage', async (chatDetails) => {
      const {chat_id, handyman_id, message} = chatDetails;

      try {
        // Initialize models
        const db = await dbModel.initializeModels();

        // Check if chat belongs to the handyman or not
        const chatExist = await db.chat.findOne({
          'where':{chat_id, handyman_id},
          'attributes':['user_id', 'booking_id']
        });

        // Throw error if chat is not enabled
        if (!chatExist) throw {'message':'Chat details not found', 'status':400};

        // Check payment status every time before sending
        const {paymentStatus} = await getPaymentStatus(chat_id, db);

        // Throw error if payment is confirmed
        if (paymentStatus === 'Confirmed') {
          socket.emit('handymanErrorMessage', {
            'message':'Chat is disabled cannot send message.',
            'status':400
          });
          return;
        }

        // Save the message, sender_id, message, sender_type and read_status
        const messageEntry = await createMessage(db, chat_id, handyman_id, message);

        // Emit the message back to sender to confirm successful save
        socket.emit('handymanSuccessMessage', messageEntry);
        
        // Emit to the room (to the user)
        io.to(`chat_${chat_id}`).emit('handymanReceiveMessage', messageEntry);
        
        // Count how many clients are in the room
        const room = io.sockets.adapter.rooms.get(`chat_${chat_id}`);
        const numberOfClients = room ? room.size : 0;

        // eslint-disable-next-line no-console
        console.log(`Number of clients in room ${chat_id}: ${numberOfClients}`);

        // If only one client gets connected, create notification
        if (numberOfClients <= 1) await createNotification(db, chat_id, chatExist.user_id, chatExist.booking_id);

      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Error sending message:', err);
        socket.emit('handymanErrorMessage', {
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
