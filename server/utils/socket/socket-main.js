const {chatWithUser} = require('./handyman/chat-with-user');
const {chatWithHandyman} = require('./user/chat-with-handyman');

/**
 * Used to initialize WebSocket events
 * @param {Object} io - Socket.io instance
 */
const socket = async (io) => {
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
          'message':`Handyman joined chat room ${chat_id}`
        });
        const room = io.sockets.adapter.rooms.get(`chat_${chat_id}`);
        const numberOfClients = room ? room.size : 0;
        // eslint-disable-next-line no-console
        console.log(`Number of clients in room chat_${chat_id}:`, numberOfClients);

        // Pass the socket and io to chatWithUser and chatWithHandyman functions
        chatWithUser(socket, io);  
        chatWithHandyman(socket, io);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error joining chat room:', error);
        socket.emit('errorMessage', {
          'message':'Failed to join chat room',
          'status':500
        });
      }
    });
  });
};

module.exports = {socket};
