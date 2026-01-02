require('dotenv').config();
const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const cors = require('cors');

const app = express();
app.use(cors());

class SignalingServer {
  constructor(port) {
    this.port = port;
    this.rooms = new Map(); // roomId -> Set of user IDs
    this.clients = new Map(); // userId -> WebSocket
    this.server = null;
    this.wss = null;
  }

  start() {
    // Create HTTP server with Express
    this.server = http.createServer(app);

    // Create WebSocket server
    this.wss = new WebSocket.Server({ server: this.server });

    // Health check endpoint
    app.get('/health', (req, res) => {
      res.json({ status: 'ok', rooms: this.rooms.size });
    });

    this.wss.on('connection', (ws) => {
      let userId = null;
      let roomId = null;

      ws.on('message', (message) => {
        try {
          const data = JSON.parse(message);
          this.handleMessage(ws, data);
        } catch (error) {
          console.error('Error parsing message:', error);
        }
      });

      ws.on('close', () => {
        if (userId && roomId) {
          this.handleUserLeft(roomId, userId);
        }
      });
    });

    this.server.listen(this.port, () => {
      console.log(`Signaling server running on port ${this.port}`);
      console.log(`Health check available at http://localhost:${this.port}/health`);
    });
  }

  handleMessage(ws, message) {
    switch (message.type) {
      case 'join':
        this.handleJoin(ws, message.roomId, message.userId);
        break;
      case 'leave':
        this.handleLeave(message.roomId, message.userId);
        break;
      case 'offer':
      case 'answer':
      case 'ice-candidate':
        this.handleSignalingMessage(message);
        break;
      default:
        console.warn('Unknown message type:', message.type);
    }
  }

  handleJoin(ws, roomId, userId) {
    // Store client connection
    this.clients.set(userId, ws);

    // Add user to room
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Set());
    }
    this.rooms.get(roomId).add(userId);

    // Notify other users in the room
    this.broadcastToRoom(roomId, {
      type: 'user-joined',
      userId
    }, userId);

    console.log(`User ${userId} joined room ${roomId}`);
  }

  handleLeave(roomId, userId) {
    this.handleUserLeft(roomId, userId);
  }

  handleUserLeft(roomId, userId) {
    // Remove user from room
    if (this.rooms.has(roomId)) {
      this.rooms.get(roomId).delete(userId);
      
      // Notify other users in the room
      this.broadcastToRoom(roomId, {
        type: 'user-left',
        userId
      }, userId);

      // Clean up empty rooms
      if (this.rooms.get(roomId).size === 0) {
        this.rooms.delete(roomId);
        console.log(`Room ${roomId} deleted (empty)`);
      }
    }

    // Remove client connection
    this.clients.delete(userId);
    console.log(`User ${userId} left room ${roomId}`);
  }

  handleSignalingMessage(message) {
    const { type, userId, targetUserId } = message;
    const targetClient = this.clients.get(targetUserId);

    if (targetClient && targetClient.readyState === WebSocket.OPEN) {
      targetClient.send(JSON.stringify({
        type,
        [type]: message[type],
        userId
      }));
    }
  }

  broadcastToRoom(roomId, message, excludeUserId = null) {
    if (this.rooms.has(roomId)) {
      this.rooms.get(roomId).forEach(userId => {
        if (userId !== excludeUserId) {
          const client = this.clients.get(userId);
          if (client && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(message));
          }
        }
      });
    }
  }

  stop() {
    if (this.wss) {
      this.wss.close(() => {
        console.log('WebSocket server closed');
      });
    }
    if (this.server) {
      this.server.close(() => {
        console.log('HTTP server closed');
      });
    }
  }
}

// Create and start the signaling server
const port = process.env.PORT || 8080;
const signalingServer = new SignalingServer(port);
signalingServer.start();

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  signalingServer.stop();
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  signalingServer.stop();
}); 