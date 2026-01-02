import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Tournament({ socket }) {
  const navigate = useNavigate();
  const [tournaments, setTournaments] = useState([]);
  const [newTournament, setNewTournament] = useState({
    name: '',
    maxTeams: 8,
    teamSize: 2,
    prize: ''
  });

  useEffect(() => {
    // Fetch active tournaments
    socket.emit('getTournaments');
    socket.on('tournamentsList', (tournamentList) => {
      setTournaments(tournamentList);
    });

    return () => {
      socket.off('tournamentsList');
    };
  }, []);

  const handleCreateTournament = () => {
    socket.emit('createTournament', newTournament);
    setNewTournament({
      name: '',
      maxTeams: 8,
      teamSize: 2,
      prize: ''
    });
  };

  const handleJoinTournament = (tournamentId) => {
    socket.emit('joinTournament', { tournamentId });
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Tournaments</h1>
        <p className="text-xl text-gray-300">Join or create a tournament</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Create Tournament */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Create Tournament</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Tournament Name</label>
              <input
                type="text"
                className="w-full bg-gray-700 rounded p-2"
                value={newTournament.name}
                onChange={(e) => setNewTournament({ ...newTournament, name: e.target.value })}
                placeholder="Enter tournament name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Max Teams</label>
              <select
                className="w-full bg-gray-700 rounded p-2"
                value={newTournament.maxTeams}
                onChange={(e) => setNewTournament({ ...newTournament, maxTeams: Number(e.target.value) })}
              >
                <option value={4}>4 Teams</option>
                <option value={8}>8 Teams</option>
                <option value={16}>16 Teams</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Team Size</label>
              <select
                className="w-full bg-gray-700 rounded p-2"
                value={newTournament.teamSize}
                onChange={(e) => setNewTournament({ ...newTournament, teamSize: Number(e.target.value) })}
              >
                <option value={2}>2 Players</option>
                <option value={3}>3 Players</option>
                <option value={4}>4 Players</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Prize</label>
              <input
                type="text"
                className="w-full bg-gray-700 rounded p-2"
                value={newTournament.prize}
                onChange={(e) => setNewTournament({ ...newTournament, prize: e.target.value })}
                placeholder="Enter prize description"
              />
            </div>
            <button
              onClick={handleCreateTournament}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Create Tournament
            </button>
          </div>
        </div>

        {/* Active Tournaments */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Active Tournaments</h2>
          <div className="space-y-4">
            {tournaments.map((tournament) => (
              <div key={tournament.id} className="bg-gray-700 p-4 rounded">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold">{tournament.name}</h3>
                    <p className="text-gray-300">
                      {tournament.teams.length}/{tournament.maxTeams} Teams
                    </p>
                  </div>
                  <button
                    onClick={() => handleJoinTournament(tournament.id)}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Join
                  </button>
                </div>
                <div className="mt-2">
                  <p className="text-sm text-gray-400">Prize: {tournament.prize}</p>
                  <p className="text-sm text-gray-400">Team Size: {tournament.teamSize} players</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tournament; 