import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserPlus, Bell, MessageCircle, X, Search, Send, Shield } from 'lucide-react';

const FriendsList = ({ socket, isOpen, onClose }) => {
  const [friends, setFriends] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState({});

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsed = JSON.parse(userData);
      setFriends(parsed.friends || []);
      setNotifications(parsed.notifications || []);
    }

    socket.on('friendRequest', (data) => {
      setNotifications(prev => [...prev, {
        type: 'friendRequest',
        from: data.from,
        timestamp: new Date().toISOString()
      }]);
    });

    socket.on('privateMessage', (data) => {
      setChatMessages(prev => ({
        ...prev,
        [data.from]: [...(prev[data.from] || []), {
          from: data.from,
          message: data.message,
          timestamp: new Date().toISOString()
        }]
      }));
    });

    return () => {
      socket.off('friendRequest');
      socket.off('privateMessage');
    };
  }, [socket]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      socket.emit('searchUsers', { query });
    } else {
      setSearchResults([]);
    }
  };

  const sendMessage = () => {
    if (message.trim() && selectedChat) {
      socket.emit('privateMessage', { to: selectedChat, message: message.trim() });
      setChatMessages(prev => ({
        ...prev,
        [selectedChat]: [...(prev[selectedChat] || []), {
          from: 'me',
          message: message.trim(),
          timestamp: new Date().toISOString()
        }]
      }));
      setMessage('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-full max-w-sm glass-card !rounded-none border-l border-white/10 z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <Users className="w-5 h-5 text-indigo-400" />
                </div>
                <h2 className="text-xl font-black tracking-tight">FRIENDS</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
              {/* Search Section */}
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Find warriors..."
                    className="input-field pl-10 text-sm"
                  />
                </div>

                {searchResults.length > 0 && (
                  <div className="space-y-2 animate-fade-in">
                    {searchResults.map(user => (
                      <div key={user.username} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                        <span className="font-bold text-sm">{user.username}</span>
                        <button
                          onClick={() => socket.emit('sendFriendRequest', { to: user.username })}
                          className="p-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors"
                        >
                          <UserPlus className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Notifications */}
              {notifications.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Bell className="w-3 h-3 text-yellow-500" /> Incoming Requests
                  </h3>
                  <div className="space-y-2">
                    {notifications.map((n, idx) => (
                      <div key={idx} className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4 space-y-3">
                        <p className="text-xs font-medium text-indigo-200">
                          <span className="font-bold text-white">{n.from}</span> wants to battle together!
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              socket.emit('acceptFriendRequest', { from: n.from });
                              setFriends(prev => [...prev, n.from]);
                              setNotifications(prev => prev.filter(x => x.from !== n.from));
                            }}
                            className="flex-1 py-2 bg-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-500 transition-colors"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => setNotifications(prev => prev.filter((_, i) => i !== idx))}
                            className="px-3 py-2 bg-white/5 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors"
                          >
                            Ignore
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Friends List */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Your Squad</h3>
                <div className="space-y-2">
                  {friends.length > 0 ? friends.map(friend => (
                    <div
                      key={friend}
                      onClick={() => setSelectedChat(friend)}
                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border ${selectedChat === friend
                        ? 'bg-indigo-600/20 border-indigo-500/30 text-indigo-400'
                        : 'bg-white/5 border-transparent hover:border-white/10 text-slate-300'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs">
                          {friend.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-sm tracking-tight">{friend}</span>
                      </div>
                      <MessageCircle className="w-4 h-4 opacity-50" />
                    </div>
                  )) : (
                    <div className="text-center py-8 opacity-20 flex flex-col items-center gap-3">
                      <Shield className="w-12 h-12" />
                      <p className="text-xs font-bold">SOLO WARRIOR</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Chat Overlay */}
            <AnimatePresence>
              {selectedChat && (
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  className="absolute inset-x-0 bottom-0 top-[88px] bg-slate-900/95 backdrop-blur-xl z-10 flex flex-col"
                >
                  <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                        <MessageCircle className="w-4 h-4 text-indigo-400" />
                      </div>
                      <span className="font-bold tracking-tight">{selectedChat}</span>
                    </div>
                    <button onClick={() => setSelectedChat(null)} className="p-2 hover:bg-white/10 rounded-lg">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                    {(chatMessages[selectedChat] || []).map((msg, idx) => (
                      <div key={idx} className={`flex flex-col ${msg.from === 'me' ? 'items-end' : 'items-start'}`}>
                        <div className={`px-3 py-2 rounded-2xl text-xs max-w-[85%] ${msg.from === 'me'
                          ? 'bg-indigo-600 text-white rounded-tr-none'
                          : 'bg-white/10 text-slate-200 rounded-tl-none border border-white/5'
                          }`}>
                          {msg.message}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 border-t border-white/5">
                    <div className="relative">
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder="Type message..."
                        className="input-field pr-12 text-xs"
                      />
                      <button onClick={sendMessage} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-400">
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FriendsList;