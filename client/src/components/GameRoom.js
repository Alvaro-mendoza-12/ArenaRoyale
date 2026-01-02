import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Clock, Users, Trophy, MessageSquare, ArrowLeft, Shield } from 'lucide-react';

function GameRoom({ socket }) {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [players, setPlayers] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [score, setScore] = useState({ team1: 0, team2: 0 });
  const [timeLeft, setTimeLeft] = useState(300);
  const chatEndRef = useRef(null);

  useEffect(() => {
    socket.emit('joinRoom', {
      roomId,
      player: {
        id: socket.id,
        name: 'Player ' + Math.floor(Math.random() * 1000),
        team: players.length % 2 === 0 ? 'team1' : 'team2'
      }
    });

    socket.on('playerJoined', (updatedPlayers) => setPlayers(updatedPlayers));
    socket.on('playerLeft', (updatedPlayers) => setPlayers(updatedPlayers));
    socket.on('gameUpdate', ({ action, data }) => {
      switch (action) {
        case 'newQuestion': setCurrentQuestion(data); break;
        case 'scoreUpdate': setScore(data); break;
        case 'timeUpdate': setTimeLeft(data); break;
      }
    });

    socket.on('newMessage', (message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      socket.off('playerJoined');
      socket.off('playerLeft');
      socket.off('gameUpdate');
      socket.off('newMessage');
    };
  }, [roomId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAnswer = (answer) => {
    socket.emit('gameAction', { roomId, action: 'answer', data: { answer } });
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      socket.emit('chatMessage', {
        roomId,
        message: newMessage,
        player: { id: socket.id, name: 'You' }
      });
      setNewMessage('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-140px)] flex flex-col gap-4">
      {/* Header Bar */}
      <div className="glass-card px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20">
            <Shield className="w-4 h-4 text-indigo-400" />
            <span className="font-bold text-indigo-400 uppercase tracking-wider text-sm">{roomId}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/20">
            <Clock className="w-4 h-4 text-purple-400" />
            <span className="font-mono font-bold text-purple-400">
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-slate-400" />
          <span className="font-bold">{players.length}</span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 overflow-hidden">
        {/* Main Game Area */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* Scoreboard */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 flex flex-col items-center">
              <span className="text-xs font-bold text-slate-400 uppercase">TEAM ALPHA</span>
              <span className="text-3xl font-black text-indigo-400">{score.team1}</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center">
              <span className="text-xs font-bold text-slate-400 uppercase">TEAM OMEGA</span>
              <span className="text-3xl font-black text-purple-400">{score.team2}</span>
            </div>
          </div>

          {/* Question Area */}
          <div className="flex-1 glass-card p-8 flex flex-col items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              {currentQuestion ? (
                <motion.div
                  key={currentQuestion.question}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="w-full max-w-2xl text-center space-y-8"
                >
                  <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                    {currentQuestion.question}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(option)}
                        className="btn-secondary py-6 text-lg hover:border-indigo-500/50 hover:bg-indigo-500/10"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="text-slate-500 flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                  <p className="font-medium">Waiting for next challenge...</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Chat Sidebar */}
        <div className="glass-card flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/5 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold uppercase tracking-wider text-sm">Combat Logs</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {messages.map((msg, index) => (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                key={index}
                className={`flex flex-col ${msg.player.id === socket.id ? 'items-end' : 'items-start'}`}
              >
                <span className="text-[10px] font-bold text-slate-500 mb-1 px-1">
                  {msg.player.name}
                </span>
                <div className={`px-3 py-2 rounded-2xl text-sm max-w-[90%] ${msg.player.id === socket.id
                    ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/30 rounded-tr-none'
                    : 'bg-white/5 text-slate-300 border border-white/10 rounded-tl-none'
                  }`}>
                  {msg.message}
                </div>
              </motion.div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={sendMessage} className="p-4 bg-white/5 mt-auto">
            <div className="relative group">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="input-field pr-12 text-sm"
                placeholder="Send message..."
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-400 hover:text-white transition-colors"
                disabled={!newMessage.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GameRoom; 