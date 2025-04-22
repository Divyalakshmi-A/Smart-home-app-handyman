const {'io':connectToUser} = require('socket.io-client');
const socketToUser = connectToUser('http://localhost:3001');

const chatWithUser = (io) => {
  io.on('connection', (socket) => {
    console.log('🔧 Handyman connected:', socket.id);

    // Handyman joins room and notifies user server to sync
    socket.on('handymanJoinChatRoom', ({chat_id}) => {
      const roomName = `chat_${chat_id}`;
      socket.join(roomName);
      console.log(`🔧 Handyman joined room: ${roomName}`);

      const roomSize = io.sockets.adapter.rooms.get(roomName)?.size || 0;
      console.log(`👥 Clients in ${roomName}: ${roomSize}`);

      // Notify user server
      socketToUser.emit('syncJoinRoomFromHandyman', {chat_id});
    });

    // Listen for user sync event
    socketToUser.on('syncJoinRoomFromUser', ({chat_id}) => {
      const roomName = `chat_${chat_id}`;
      socket.join(roomName);
      console.log(`🔁 User synced into room: ${roomName} (via Handyman Server)`);

      const roomSize = io.sockets.adapter.rooms.get(roomName)?.size || 0;
      console.log(`👥 Clients in ${roomName}: ${roomSize}`);
    });

    socket.on('handymanSendMessage', (data) => {
      const roomName = `chat_${data.chat_id}`;
      console.log(`📤 Handyman message to ${roomName}:`, data.message);
      io.to(roomName).emit('userReceiveMessage', data);
      socketToUser.emit('forwardMessageFromHandyman', data);
    });

    socketToUser.on('forwardMessageFromUser', (msg) => {
      const roomName = `chat_${msg.chat_id}`;
      console.log(`📥 User message to ${roomName}:`, msg.message);
      io.to(roomName).emit('handymanReceiveMessage', msg);
    });

    socket.on('disconnect', () => {
      console.log('🔧 Handyman disconnected:', socket.id);
    });
  });
};

module.exports = {chatWithUser};
