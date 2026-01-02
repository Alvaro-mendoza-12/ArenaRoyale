import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaTrophy, 
  FaStar, 
  FaFire, 
  FaCrown, 
  FaMedal, 
  FaChartLine,
  FaGamepad,
  FaUserFriends,
  FaBolt,
  FaGem,
  FaCoins
} from 'react-icons/fa';

function Profile() {
  const [userStats, setUserStats] = useState({
    username: 'Player123',
    level: 42,
    xp: 7800,
    xpToNextLevel: 10000,
    rank: 'Diamond',
    coins: 1500,
    gems: 250,
    wins: 156,
    totalGames: 230,
    streak: 15,
    achievements: [
      { id: 1, name: "First Victory", icon: <FaTrophy />, completed: true, progress: 100 },
      { id: 2, name: "Win Streak Master", icon: <FaFire />, completed: true, progress: 100 },
      { id: 3, name: "Tournament Champion", icon: <FaCrown />, completed: false, progress: 75 },
      { id: 4, name: "Grammar Expert", icon: <FaMedal />, completed: true, progress: 100 },
      { id: 5, name: "Social Butterfly", icon: <FaUserFriends />, completed: false, progress: 40 },
      { id: 6, name: "Quick Learner", icon: <FaBolt />, completed: false, progress: 60 }
    ]
  });

  const calculateWinRate = () => {
    return ((userStats.wins / userStats.totalGames) * 100).toFixed(1);
  };

  const getRankColor = (rank) => {
    const colors = {
      'Bronze': 'from-orange-400 to-orange-600',
      'Silver': 'from-gray-300 to-gray-500',
      'Gold': 'from-yellow-400 to-yellow-600',
      'Platinum': 'from-cyan-400 to-cyan-600',
      'Diamond': 'from-blue-400 to-blue-600',
      'Master': 'from-purple-400 to-purple-600'
    };
    return colors[rank] || 'from-blue-400 to-blue-600';
  };

  return (
    <div className="min-h-screen pt-16 pb-20 px-4">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <img
          src="/images/profile-bg.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 to-gray-900/70 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl"></div>
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Profile Picture */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center overflow-hidden">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-gray-900">
                {userStats.level}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-1">{userStats.username}</h1>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
                    <FaCrown className="text-yellow-400 mr-2" />
                    <span className="text-white text-sm font-medium">{userStats.rank}</span>
                  </div>
                </div>
                
                {/* Currency */}
                <div className="flex gap-4 ml-auto">
                  <div className="flex items-center gap-1">
                    <FaCoins className="text-yellow-400" />
                    <span className="text-white font-medium">{userStats.coins}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaGem className="text-blue-400" />
                    <span className="text-white font-medium">{userStats.gems}</span>
                  </div>
                </div>
              </div>
              
              {/* XP Progress */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Level {userStats.level}</span>
                  <span>{userStats.xp}/{userStats.xpToNextLevel} XP</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(userStats.xp / userStats.xpToNextLevel) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <StatCard
            icon={<FaChartLine className="text-blue-500" />}
            label="Win Rate"
            value={`${calculateWinRate()}%`}
          />
          <StatCard
            icon={<FaTrophy className="text-yellow-500" />}
            label="Total Wins"
            value={userStats.wins}
          />
          <StatCard
            icon={<FaFire className="text-orange-500" />}
            label="Win Streak"
            value={userStats.streak}
          />
        </div>

        {/* Achievements */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-900/80 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <FaStar className="text-yellow-500 mr-2" />
            Achievements
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {userStats.achievements.map((achievement) => (
              <Achievement key={achievement.id} achievement={achievement} />
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx="true">{`
        @keyframes tilt {
          0%, 50%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(2deg);
          }
          75% {
            transform: rotate(-2deg);
          }
        }
        .animate-tilt {
          animation: tilt 10s infinite;
        }
      `}</style>
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className="bg-gray-900/80 backdrop-blur-xl rounded-xl p-4 border border-blue-500/30 flex flex-col items-center text-center transition-all duration-200"
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-gray-400 text-sm">{label}</div>
      <div className="text-2xl font-bold text-white mt-1">{value}</div>
    </motion.div>
  );
}

function Achievement({ achievement }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      className={`relative bg-gray-800/50 rounded-lg p-4 flex flex-col items-center text-center border transition-all duration-200 ${
        achievement.completed ? 'border-yellow-500/50' : 'border-gray-700'
      }`}
    >
      <div className={`text-2xl mb-2 ${achievement.completed ? 'text-yellow-500' : 'text-gray-400'}`}>
        {achievement.icon}
      </div>
      <p className="text-sm text-white mb-2">{achievement.name}</p>
      <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${achievement.progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${
            achievement.completed
              ? 'bg-gradient-to-r from-yellow-500 to-yellow-300'
              : 'bg-gradient-to-r from-blue-500 to-purple-600'
          }`}
        />
      </div>
      <span className="text-xs text-gray-400 mt-1">{achievement.progress}%</span>
    </motion.div>
  );
}

export default Profile; 