const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./server/models/User');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/arena_royale';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Arena'))
  .catch(err => console.error('MongoDB connection error:', err));

// Game rooms management
const rooms = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Handle user connection and data sync
  socket.on('userConnected', async ({ userId }) => {
    try {
      socket.username = userId; // Store on socket for easy access
      let user = await User.findOne({ username: userId });
      if (!user) {
        user = await User.create({ username: userId });
        console.log(`New warrior registered: ${userId}`);
      }
      socket.emit('userDataSynced', user);
      console.log(`Warrior ${userId} synced with database`);
    } catch (err) {
      console.error('Data sync error:', err);
    }
  });

  // Handle room creation
  socket.on('createRoom', (roomData) => {
    const roomId = Math.random().toString(36).substring(2, 8);
    rooms.set(roomId, {
      ...roomData,
      players: [],
      gameState: 'waiting'
    });
    socket.join(roomId);
    socket.emit('roomCreated', { roomId });
  });

  // Handle joining a room
  socket.on('joinRoom', ({ roomId, player }) => {
    const room = rooms.get(roomId);
    if (room && room.players.length < room.maxPlayers) {
      socket.join(roomId);
      room.players.push({ ...player, socketId: socket.id });
      io.to(roomId).emit('playerJoined', room.players);
    } else {
      socket.emit('joinError', 'Room is full or does not exist');
    }
  });

  // Handle game actions
  socket.on('gameAction', ({ roomId, action, data }) => {
    io.to(roomId).emit('gameUpdate', { action, data });
  });

  // Handle chat messages
  socket.on('chatMessage', ({ roomId, message, player }) => {
    io.to(roomId).emit('newMessage', { message, player });
  });

  // Social: Search Users
  socket.on('searchUsers', async ({ query }) => {
    try {
      const users = await User.find({
        username: { $regex: '^' + query, $options: 'i' },
        username: { $ne: socket.username } // Don't find yourself
      }).limit(5).select('username avatar');
      socket.emit('searchResults', users);
    } catch (err) {
      console.error('Search error:', err);
    }
  });

  // Social: Send Friend Request
  socket.on('sendFriendRequest', async ({ to }) => {
    try {
      const recipient = await User.findOne({ username: to });
      if (recipient) {
        // Prevent duplicate requests
        const alreadyNotified = recipient.notifications.some(n => n.from === socket.username);
        if (!alreadyNotified) {
          recipient.notifications.push({
            type: 'friendRequest',
            from: socket.username,
            timestamp: new Date()
          });
          await recipient.save();
          // Emit to recipient if online
          io.emit('friendRequest', { to, from: socket.username });
        }
      }
    } catch (err) {
      console.error('Friend request error:', err);
    }
  });

  // Social: Accept Friend Request
  socket.on('acceptFriendRequest', async ({ from }) => {
    try {
      const user = await User.findOne({ username: socket.username });
      const friend = await User.findOne({ username: from });

      if (user && friend) {
        if (!user.friends.includes(from)) user.friends.push(from);
        if (!friend.friends.includes(socket.username)) friend.friends.push(socket.username);

        // Remove notification
        user.notifications = user.notifications.filter(n => n.from !== from);

        await user.save();
        await friend.save();

        socket.emit('userDataSynced', user);
      }
    } catch (err) {
      console.error('Accept friend error:', err);
    }
  });

  // Stats: Update after game
  socket.on('updateStats', async (statsUpdate) => {
    try {
      const user = await User.findOne({ username: socket.username });
      if (user) {
        user.stats.gamesPlayed += 1;
        if (statsUpdate.won) user.stats.wins += 1;
        user.stats.xp += statsUpdate.xp || 10;

        // Simple leveling logic
        const nextLevelXP = user.stats.level * 100;
        if (user.stats.xp >= nextLevelXP) {
          user.stats.level += 1;
          user.stats.xp -= nextLevelXP;
        }

        await user.save();
        socket.emit('userDataSynced', user);
      }
    } catch (err) {
      console.error('Update stats error:', err);
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    // Clean up rooms when players disconnect
    rooms.forEach((room, roomId) => {
      room.players = room.players.filter(p => p.socketId !== socket.id);
      if (room.players.length === 0) {
        rooms.delete(roomId);
      } else {
        io.to(roomId).emit('playerLeft', room.players);
      }
    });
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 