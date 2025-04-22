const {chatWithUser} = require('./chat-with-user');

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

        // Pass the socket and io to chatWithUser function
        chatWithUser(socket, io);  // Ensure to pass io here so that chatWithUser can emit messages to the room.

      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error joining chat room:', error);
        socket.emit('errorMessage', {
          'message':'Handyman failed to join chat room',
          'status':500
        });
      }
    });

    // Additional socket events can be handled here as needed.
  });
};

module.exports = {socket};
