import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, RefreshCw, ShieldAlert } from 'lucide-react';
import Login from './components/Auth/Login';
import Home from './components/Home';
import GameRoom from './components/GameRoom';
import Tournament from './components/Tournament';
import Practice from './components/Practice';
import Profile from './components/Profile/Profile';
import Settings from './components/Settings';
import Navigation from './components/Navigation';
import FriendsList from './components/Social/FriendsList';

// Initialize socket connection
// For mobile/APK, we need a dynamic host. 
// Use an environment variable or fallback to the current origin's host
const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || (window.location.hostname === 'localhost' ? 'http://localhost:8080' : `http://${window.location.hostname}:8080`);

const socket = io(SOCKET_URL, {
  transports: ['websocket'],
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: 10
});

// Socket event listeners
socket.on('connect', () => {
  console.log('Connected to server');
});

socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
});

function App() {
  const [user, setUser] = useState(null);
  const [friendsListOpen, setFriendsListOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      socket.emit('userConnected', { userId: parsedUser.username });
    }

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);
    const onDataSynced = (serverUser) => {
      localStorage.setItem('user', JSON.stringify(serverUser));
      setUser(serverUser);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('userDataSynced', onDataSynced);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('userDataSynced', onDataSynced);
    };
  }, []);

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" />;
    }
    return children;
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white flex flex-col selection:bg-indigo-500/30">
        {user && <Navigation onToggleFriends={() => setFriendsListOpen(!friendsListOpen)} />}

        <main className="flex-1 container mx-auto px-4 py-8 max-w-full overflow-x-hidden">
          <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home socket={socket} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/game/:roomId"
              element={
                <ProtectedRoute>
                  <GameRoom socket={socket} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tournament"
              element={
                <ProtectedRoute>
                  <Tournament socket={socket} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/practice"
              element={
                <ProtectedRoute>
                  <Practice />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {user && (
          <FriendsList
            socket={socket}
            isOpen={friendsListOpen}
            onClose={() => setFriendsListOpen(false)}
          />
        )}

        {/* Professional Offline Overlay */}
        <AnimatePresence>
          {!isConnected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="glass-card max-w-sm w-full p-8 text-center space-y-6 border-red-500/20 shadow-2xl shadow-red-500/10"
              >
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-20" />
                    <div className="relative p-4 bg-red-500/10 rounded-full">
                      <WifiOff className="w-12 h-12 text-red-500" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-black tracking-tight text-white uppercase">Link Severed</h2>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">
                    Attempting to re-establish connection to the Arena servers...
                  </p>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest">
                    <RefreshCw className="w-3 h-3 animate-spin" /> Retrying Link
                  </div>
                  <button
                    onClick={() => window.location.reload()}
                    className="w-full py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  >
                    <ShieldAlert className="w-4 h-4" /> Forced Signal Reset
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;