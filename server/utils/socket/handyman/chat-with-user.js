const dbModel = require('../../../models/db-connection');
const {getPaymentStatus} = require('../common/get-payment-status');
const {createNotification} = require('./create-notification');
const {createMessage} = require('./create-message');

/**
 * Initializes WebSocket events for user-handyman chat communication
 * @param {Object} io - Socket.io instance 
 * @param {Object} socket - Socket instance
 */
const chatWithUser = async(socket, io) => {
  /**
   * Event to handle send message from the handyman
   * @param {Object} chatDetails - Object containing chat_id, handyman_id and message
   */
  socket.on('handymanSendMessage', async (chatDetails) => {
    try {
      if (typeof chatDetails === 'string') chatDetails = JSON.parse(chatDetails);
      const {chat_id, handyman_id, message} = chatDetails;
      
      // Throw error if message is empty
      if (!message) throw {'message':'Message cannot be empty', 'status':400};

      // Initialize models
      const db = await dbModel.initializeModels();

      // Check if chat belongs to the handyman or not
      const chatExist = await db.chat.findOne({
        'where':{chat_id, handyman_id},
        'attributes':['user_id', 'booking_id']
      });

      // Throw error if chat is not enabled
      if (!chatExist) throw {'message':'Chat details not found', 'status':400};

      // Check payment status while sending message
      const {paymentStatus} = await getPaymentStatus(chat_id, db);

      // Throw error if payment is confirmed or paid
      if (paymentStatus === 'Confirmed' || paymentStatus === 'Paid') {
        socket.emit('handymanStatusErrorMessage', {
          'message':'Chat is disabled cannot send message.',
          'status':400
        });
        return;
      }

      // Count how many clients are in the room
      const room = io.sockets.adapter.rooms.get(`chat_${chat_id}`);
      const numberOfClients = room ? room.size : 0;
      // eslint-disable-next-line no-console
      console.log(`Number of clients in room chat_${chat_id}:`, numberOfClients);

      // Initialize read_status
      let status = 'Unread'; 
      // If more than one client gets connected, set read_status to read
      if (numberOfClients >=2) status = 'Read';

      // Save the message, sender_id, message, sender_type and read_status
      const messageEntry = await createMessage(db, chat_id, handyman_id, message, status);

      // Emit the message back to sender to confirm successful save
      socket.emit('handymanSuccessMessage', messageEntry);
        
      // Emit to the room (to the user)
      io.to(`chat_${chat_id}`).emit('forwardMessageToUser', messageEntry);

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
};

module.exports = {chatWithUser};
