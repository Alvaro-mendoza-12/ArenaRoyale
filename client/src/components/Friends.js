import React, { useState, useEffect } from 'react';
import { FaUserFriends, FaSearch, FaUserPlus, FaCheck, FaTimes } from 'react-icons/fa';
import AudioManager from '../utils/AudioManager';

function Friends({ socket }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // Listen for friend requests
    socket.on('friendRequest', (request) => {
      setFriendRequests(prev => [...prev, request]);
      AudioManager.playSound('notification');
    });

    // Listen for friend request responses
    socket.on('friendRequestResponse', ({ userId, accepted }) => {
      if (accepted) {
        setFriends(prev => [...prev, userId]);
        AudioManager.playSound('correct');
      }
    });

    return () => {
      socket.off('friendRequest');
      socket.off('friendRequestResponse');
    };
  }, [socket]);

  const handleSearch = () => {
    setIsSearching(true);
    AudioManager.playSound('buttonClick');
    socket.emit('searchUsers', searchQuery, (results) => {
      setSearchResults(results);
      setIsSearching(false);
    });
  };

  const sendFriendRequest = (userId) => {
    AudioManager.playSound('buttonClick');
    socket.emit('sendFriendRequest', userId);
  };

  const handleFriendRequest = (requestId, accept) => {
    AudioManager.playSound('buttonClick');
    socket.emit('respondToFriendRequest', { requestId, accept });
    setFriendRequests(prev => prev.filter(req => req.id !== requestId));
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <FaUserFriends className="text-4xl text-blue-500" />
          <h1 className="text-4xl font-bold">Friends</h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              className="w-full bg-gray-700 rounded-lg pl-10 pr-4 py-2"
              placeholder="Search for players..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FaSearch /> Search
          </button>
        </div>

        {/* Search Results */}
        {isSearching ? (
          <div className="text-center mt-4">Searching...</div>
        ) : searchResults.length > 0 ? (
          <div className="mt-4 space-y-2">
            {searchResults.map(user => (
              <div key={user.id} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                <span>{user.username}</span>
                <button
                  onClick={() => sendFriendRequest(user.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg flex items-center gap-2"
                >
                  <FaUserPlus /> Add Friend
                </button>
              </div>
            ))}
          </div>
        ) : searchQuery && !isSearching && (
          <div className="text-center mt-4 text-gray-400">No users found</div>
        )}
      </div>

      {/* Friend Requests */}
      {friendRequests.length > 0 && (
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Friend Requests</h2>
          <div className="space-y-2">
            {friendRequests.map(request => (
              <div key={request.id} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                <span>{request.username}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleFriendRequest(request.id, true)}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg flex items-center gap-2"
                  >
                    <FaCheck /> Accept
                  </button>
                  <button
                    onClick={() => handleFriendRequest(request.id, false)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg flex items-center gap-2"
                  >
                    <FaTimes /> Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Friends List */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">My Friends</h2>
        {friends.length > 0 ? (
          <div className="space-y-2">
            {friends.map(friend => (
              <div key={friend.id} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg">
                <span>{friend.username}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {/* Invite to game logic */}}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg"
                  >
                    Invite to Game
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400">No friends added yet</div>
        )}
      </div>
    </div>
  );
}

export default Friends; 