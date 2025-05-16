const dbModel = require('../../../models/db-connection');
const {getPaymentStatus} = require('../common/get-payment-status');
const {createNotification} = require('./create-notification');
const {createMessage} = require('./create-message');

/**
 * Initializes WebSocket events for user-handyman chat communication
 * @param {Object} io - Socket.io instance 
 * @param {Object} socket - Socket instance
 * @param {String} type - Type of the participant (handyman or user)
 * @param {Map} roomTypesMap - Map to track participants across sockets per chat
 * @param {String} chat_id - Unique ID for the chat 
 * @param {String} handyman_id - Unique ID for the handyman
 */
const chatWithUser = async(socket, io, type, roomTypesMap, chat_id, handyman_id) => {
  // Initialize number of clients
  let numberOfClients = 0;

  // Initialize room id
  let roomId = chat_id;

  // Initialize message pattern
  const pattern = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

  /**
   * Event to handle send message from the handyman
   * @param {Object} chatDetails - Object containing chat_id, handyman_id and message
   */
  socket.on('handymanSendMessage', async (chatDetails) => {
    try {
      // Check if chatDetails is a string or not if it is a string, parse it
      if (typeof chatDetails === 'string') chatDetails = JSON.parse(chatDetails);
      const {message} = chatDetails;

      // Throw error if roomId is not equal to chat_id
      if (chat_id !== roomId) throw {'message':'Invalid chat id', 'status':400};

      // Throw error if message is not encoded      
      if (!pattern.test(message)) throw {'message':'Invalid message', 'status':400};
      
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

      /**
         * Check if this chat_id (i.e. room) is already being tracked.
         * If not, it initializes a new Set() to hold the participant types ('user' or 'handyman') for that chat room.
         */
      if (!roomTypesMap.has(chat_id)) roomTypesMap.set(chat_id, new Set());

      /**
        * Add the current participant's type (either 'user' or 'handyman') into the set for this chat_id.
        * This ensures you don’t double-count the same role.
        */
      roomTypesMap.get(chat_id).add(type); 

      // Count unique participant types
      numberOfClients = roomTypesMap.get(chat_id).size;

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

    // Destructure chat_id and type
    const {chat_id, type} = socket.chatContext;

    /**
     * Remove the current participant's type (either 'user' or 'handyman') from the set for this chat_id.
     * This ensures you don’t double-count the same role.
     */
    if (chat_id && type) {
      const numberOfClients = roomTypesMap.get(chat_id);
      if (numberOfClients) {
        numberOfClients.delete(type);

        // eslint-disable-next-line no-console
        console.log(`Updated Count: ${numberOfClients.size}`);

        // Clean up if no participants left
        if (numberOfClients.size === 0) {
          roomTypesMap.delete(chat_id);
        }
      }
    }
  });
};

module.exports = {chatWithUser};
