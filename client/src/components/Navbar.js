import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AudioManager } from '../utils/AudioManager';
import {
  PlayIcon,
  TournamentIcon,
  PracticeIcon,
  ProfileIcon,
  SearchIcon,
  BellIcon,
  SettingsIcon
} from './icons';

const Navbar = () => {
  const location = useLocation();
  const [showFriends, setShowFriends] = useState(false);
  const audioManager = new AudioManager();

  const navItems = [
    { path: '/', icon: PlayIcon, label: 'Play Now' },
    { path: '/tournaments', icon: TournamentIcon, label: 'Tournaments' },
    { path: '/practice', icon: PracticeIcon, label: 'Practice' },
    { path: '/profile', icon: ProfileIcon, label: 'Profile' }
  ];

  const handleNavClick = () => {
    audioManager.playSound('buttonClick');
  };

  return (
    <>
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg z-50">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white"
          >
            Arena Royale
          </motion.h1>
          
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-white hover:text-indigo-200"
              onClick={() => setShowFriends(!showFriends)}
            >
              <SearchIcon />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-white hover:text-indigo-200 relative"
            >
              <BellIcon />
              <span className="icon-badge">3</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-white hover:text-indigo-200"
            >
              <SettingsIcon />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 shadow-lg z-50">
        <div className="container mx-auto px-4 h-full">
          <div className="flex items-center justify-around h-full">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                onClick={handleNavClick}
                className="relative group"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center ${
                    location.pathname === path
                      ? 'text-indigo-600'
                      : 'text-gray-500 hover:text-indigo-600'
                  }`}
                >
                  <Icon />
                  <span className="text-xs mt-1">{label}</span>
                  {location.pathname === path && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-2 w-full h-1 bg-indigo-600 rounded-t-full"
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Friends Sidebar */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: showFriends ? '0%' : '100%' }}
        transition={{ type: 'spring', damping: 20 }}
        className="fixed top-16 right-0 w-80 h-[calc(100vh-4rem)] bg-white dark:bg-gray-800 shadow-lg z-40"
      >
        <div className="p-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search players..."
              className="w-full px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <SearchIcon className="absolute right-3 top-2.5 text-gray-400" />
          </div>
          
          <div className="mt-4 space-y-2">
            {/* Friend items would go here */}
            <div className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
              <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white">
                JD
              </div>
              <div className="ml-3">
                <p className="font-medium dark:text-white">John Doe</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Online</p>
              </div>
              <div className="ml-auto">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar; 