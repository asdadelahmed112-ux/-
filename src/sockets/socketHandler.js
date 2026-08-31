const Message = require('../models/Message');

const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on('joinEventRoom', ({ eventId }) => {
      socket.join(`event_${eventId}`);
      console.log(`User ${socket.id} joined room event_${eventId}`);
    });

    socket.on('leaveEventRoom', ({ eventId }) => {
      socket.leave(`event_${eventId}`);
      console.log(`User ${socket.id} left room event_${eventId}`);
    });

    socket.on('sendAnnouncement', async ({ eventId, senderId, text }) => {
      try {
        const message = await Message.create({ event: eventId, sender: senderId, text });
        const populatedMsg = await message.populate('sender', 'name email');
        
        io.to(`event_${eventId}`).emit('newAnnouncement', populatedMsg);
      } catch (err) {
        console.error('Socket error:', err);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};

module.exports = socketHandler;
