import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState(1);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      const user = {
        username,
        avatar,
        friends: [],
        notifications: [],
        stats: {
          gamesPlayed: 0,
          wins: 0,
          level: 1,
          xp: 0
        }
      };
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/');
    }
  };

  const avatars = [1, 2, 3, 4, 5, 6];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900 p-4">
      <div className="bg-white/10 p-4 sm:p-8 rounded-2xl backdrop-blur-md w-full max-w-sm sm:max-w-md">
        <h2 className="text-2xl sm:text-4xl font-bold text-white text-center mb-6 sm:mb-8">
          Arena Royale
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-white text-base sm:text-lg mb-2">
              Choose your avatar
            </label>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
              {avatars.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAvatar(id)}
                  className={`p-1 sm:p-2 rounded-lg transition-all ${avatar === id
                      ? 'bg-blue-500 ring-2 ring-white'
                      : 'bg-white/5 hover:bg-white/20'
                    }`}
                >
                  <img
                    src={`/avatars/avatar${id}.png`}
                    alt={`Avatar ${id}`}
                    className="w-full rounded-lg"
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-white text-base sm:text-lg mb-2">
              Choose your username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              placeholder="Enter your username"
              required
              minLength={3}
              maxLength={15}
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 sm:py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 text-sm sm:text-base"
          >
            Start Playing
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login; 