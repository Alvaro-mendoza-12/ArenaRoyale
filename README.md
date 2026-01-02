# English Battle Arena 🎮

A multiplayer educational game for learning and practicing English in a fun, competitive environment.

## Features

- 🎯 Real-time multiplayer battles
- 👥 Team-based gameplay (2v2, 3v3, 4v4)
- 🏆 Tournament system
- 📚 Various exercise types (vocabulary, grammar, listening, reading)
- 🎙️ Voice chat support
- 🌎 Multiple language support
- 🎭 Character abilities and progression
- 📊 Statistics and achievements

## Tech Stack

- Frontend: React.js with Tailwind CSS
- Backend: Node.js with Express
- Real-time Communication: Socket.IO
- Database: MongoDB
- Authentication: Firebase Auth
- Voice Chat: WebRTC

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB
- Firebase account

## Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/english-battle-arena.git
cd english-battle-arena
```

2. Install dependencies:
```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_uri
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
FIREBASE_PROJECT_ID=your_firebase_project_id
```

4. Start the development servers:
```bash
# Start the backend server
npm run dev

# In a new terminal, start the frontend
cd client
npm start
```

The game will be available at `http://localhost:3000`

## Project Structure

```
english-battle-arena/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # React components
│       ├── context/        # React context
│       └── utils/          # Utility functions
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   └── socket/            # Socket.IO handlers
└── package.json
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Thanks to all contributors
- Special thanks to the open-source community
- Inspired by educational games and language learning platforms 