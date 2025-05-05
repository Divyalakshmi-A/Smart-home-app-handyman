const dbModel = require('../../models/db-connection');
const {chatWithUser} = require('./handyman/chat-with-user');
const {chatWithHandyman} = require('./user/chat-with-handyman');

// To track participants across sockets per chat
const roomTypesMap = new Map();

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
    socket.on('joinChatRoom', async (data) => {
      try {
        // Initialize models
        const db = await dbModel.initializeModels();

        // Destructure chat_id and type
        const {chat_id, type} = data;

        // Join chat room based on chat_id
        const roomName = `chat_${chat_id}`;
        socket.join(roomName);

        // Store chat_id and type in socket
        socket.chatContext = {
          chat_id,
          type
        };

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
        const numberOfUniqueParticipants = roomTypesMap.get(chat_id).size;

        socket.emit('successMessage', {
          'message':`Joined the chat room ${chat_id}`
        });

        // eslint-disable-next-line no-console
        console.log(`Count: ${numberOfUniqueParticipants}`);

        // Check if there are any unread messages
        const statusCount = await db.message.count({
          'where':{
            chat_id,
            'read_status':'Unread'
          }
        });

        // eslint-disable-next-line no-console
        console.log('Before Emit Status count:', statusCount);

        // Emit isLastMessageStatus if there are any unread messages
        if (statusCount > 0) io.to(roomName).emit('isLastMessageStatus', true);

        // eslint-disable-next-line no-console
        console.log('Status count:', statusCount);

        // Pass socket, io and number of unique participant count instead of raw socket count
        chatWithUser(socket, io, type, roomTypesMap);
        chatWithHandyman(socket, io, type, roomTypesMap);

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
