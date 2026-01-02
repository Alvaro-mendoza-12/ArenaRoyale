import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Users, Trophy, Target, Settings as SettingsIcon } from 'lucide-react';
import AudioManager from '../utils/AudioManager';

function Home({ socket }) {
  const navigate = useNavigate();
  const [teamSize, setTeamSize] = useState(2);
  const [roomCode, setRoomCode] = useState('');

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const handleCreateGame = () => {
    AudioManager.playSound('buttonClick');
    socket.emit('createGame', { gameMode: 'quick', teamSize });

    socket.on('roomCreated', ({ roomId }) => {
      navigate(`/game/${roomId}`);
    });
  };

  const handleJoinGame = () => {
    AudioManager.playSound('buttonClick');
    if (roomCode) {
      socket.emit('joinGame', { roomCode });
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <div className="text-center space-y-4">
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400"
        >
          ARENA ROYALE
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-slate-400 text-lg sm:text-xl font-medium"
        >
          Master English in the ultimate battle arena
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Play Card */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-indigo-500/20 rounded-xl">
                <Play className="w-6 h-6 text-indigo-400" />
              </div>
              <h2 className="text-2xl font-bold">Quick Battle</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-3 ml-1">SELECT TEAM SIZE</label>
                <div className="grid grid-cols-3 gap-3">
                  {[2, 3, 4].map((size) => (
                    <button
                      key={size}
                      onClick={() => setTeamSize(size)}
                      className={`py-3 rounded-xl font-bold transition-all ${teamSize === size
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                          : 'bg-white/5 text-slate-400 hover:bg-white/10'
                        }`}
                    >
                      {size} vs {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleCreateGame}
            className="btn-primary w-full mt-8 flex items-center justify-center gap-2 group"
          >
            START MATCH
            <Play className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Join Game Card */}
        <motion.div variants={itemVariants} className="glass-card p-8 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-purple-500/20 rounded-xl">
              <Users className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold">Join Room</h2>
          </div>

          <div className="space-y-6 flex-1">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-400 ml-1">ROOM CODE</label>
              <input
                type="text"
                className="input-field uppercase tracking-widest text-center text-xl font-bold"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="EX: XJ39K"
              />
            </div>
          </div>

          <button
            onClick={handleJoinGame}
            disabled={!roomCode}
            className="btn-secondary w-full mt-8"
          >
            ENTER ARENA
          </button>
        </motion.div>
      </div>

      {/* Game Modes Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { icon: Target, title: 'Quick Match', desc: 'Fast-paced 5min battles', color: 'indigo' },
          { icon: Trophy, title: 'Tournament', desc: 'Elite elimination brackets', color: 'purple' },
          { icon: Target, title: 'Practice', desc: 'Refine your skills solo', color: 'slate' }
        ].map((mode, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="glass-card p-6 flex items-center gap-4 group cursor-pointer"
          >
            <div className={`p-3 bg-${mode.color}-500/10 rounded-xl group-hover:scale-110 transition-transform`}>
              <mode.icon className={`w-6 h-6 text-${mode.color}-400`} />
            </div>
            <div>
              <h3 className="font-bold">{mode.title}</h3>
              <p className="text-sm text-slate-400">{mode.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Home; 