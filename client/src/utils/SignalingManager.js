class SignalingManager {
  constructor() {
    this.socket = null;
    this.roomId = null;
    this.userId = null;
    this.onOffer = null;
    this.onAnswer = null;
    this.onIceCandidate = null;
    this.onUserJoined = null;
    this.onUserLeft = null;
    this.onError = null;
  }

  connect(serverUrl) {
    this.socket = new WebSocket(serverUrl);

    this.socket.onopen = () => {
      console.log('Connected to signaling server');
    };

    this.socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      this.handleMessage(message);
    };

    this.socket.onclose = () => {
      console.log('Disconnected from signaling server');
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      if (this.onError) {
        this.onError(error);
      }
    };
  }

  handleMessage(message) {
    switch (message.type) {
      case 'offer':
        if (this.onOffer) {
          this.onOffer(message.offer, message.userId);
        }
        break;
      case 'answer':
        if (this.onAnswer) {
          this.onAnswer(message.answer, message.userId);
        }
        break;
      case 'ice-candidate':
        if (this.onIceCandidate) {
          this.onIceCandidate(message.candidate, message.userId);
        }
        break;
      case 'user-joined':
        if (this.onUserJoined) {
          this.onUserJoined(message.userId);
        }
        break;
      case 'user-left':
        if (this.onUserLeft) {
          this.onUserLeft(message.userId);
        }
        break;
      default:
        console.warn('Unknown message type:', message.type);
    }
  }

  joinRoom(roomId, userId) {
    this.roomId = roomId;
    this.userId = userId;
    this.sendMessage({
      type: 'join',
      roomId,
      userId
    });
  }

  leaveRoom() {
    if (this.roomId) {
      this.sendMessage({
        type: 'leave',
        roomId: this.roomId,
        userId: this.userId
      });
      this.roomId = null;
    }
  }

  sendOffer(offer, targetUserId) {
    this.sendMessage({
      type: 'offer',
      offer,
      userId: this.userId,
      targetUserId
    });
  }

  sendAnswer(answer, targetUserId) {
    this.sendMessage({
      type: 'answer',
      answer,
      userId: this.userId,
      targetUserId
    });
  }

  sendIceCandidate(candidate, targetUserId) {
    this.sendMessage({
      type: 'ice-candidate',
      candidate,
      userId: this.userId,
      targetUserId
    });
  }

  sendMessage(message) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    } else {
      console.error('WebSocket is not connected');
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }

  setOnOffer(callback) {
    this.onOffer = callback;
  }

  setOnAnswer(callback) {
    this.onAnswer = callback;
  }

  setOnIceCandidate(callback) {
    this.onIceCandidate = callback;
  }

  setOnUserJoined(callback) {
    this.onUserJoined = callback;
  }

  setOnUserLeft(callback) {
    this.onUserLeft = callback;
  }

  setOnError(callback) {
    this.onError = callback;
  }
}

export const signalingManager = new SignalingManager(); 