import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, BarChart, Users, Zap, Shield, Target } from 'lucide-react';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) return (
    <div className="flex items-center justify-center p-20">
      <div className="text-slate-500 animate-pulse">Loading profile...</div>
    </div>
  );

  const calculateLevel = (xp) => Math.floor(xp / 1000) + 1;
  const calculateProgress = (xp) => (xp % 1000) / 10;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      {/* Profile Header */}
      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Shield className="w-40 h-40" />
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-3xl bg-indigo-500/20 border-2 border-indigo-500/30 flex items-center justify-center overflow-hidden">
              {user.avatar ? (
                <img src={`/avatars/avatar${user.avatar}.png`} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <Users className="w-16 h-16 text-indigo-400" />
              )}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-black shadow-lg">
              LVL {calculateLevel(user.stats?.xp || 0)}
            </div>
          </div>

          <div className="text-center sm:text-left space-y-2">
            <h1 className="text-4xl font-black tracking-tight">{user.username}</h1>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-slate-400 font-medium">
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {user.friends?.length || 0} Friends</span>
              <span className="flex items-center gap-1"><Zap className="w-4 h-4 text-yellow-500" /> {user.stats?.xp || 0} Total XP</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-8 space-y-3">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Progress to Next Level</span>
            <span>{user.stats?.xp % 1000 || 0} / 1000 XP</span>
          </div>
          <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${calculateProgress(user.stats?.xp || 0)}%` }}
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 p-1 glass-card rounded-2xl w-fit">
        {[
          { id: 'stats', label: 'Overview', icon: BarChart },
          { id: 'achievements', label: 'Milestones', icon: Trophy }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeTab === 'stats' ? (
          <>
            <div className="glass-card p-6 border-b-2 border-indigo-500/30">
              <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Total Matches</div>
              <div className="text-4xl font-black">{user.stats?.gamesPlayed || 0}</div>
            </div>
            <div className="glass-card p-6 border-b-2 border-green-500/30">
              <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Victories</div>
              <div className="text-4xl font-black">{user.stats?.wins || 0}</div>
            </div>
            <div className="glass-card p-6 border-b-2 border-purple-500/30">
              <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Win Ratio</div>
              <div className="text-4xl font-black">
                {user.stats?.gamesPlayed ? Math.round((user.stats.wins / user.stats.gamesPlayed) * 100) : 0}%
              </div>
            </div>
          </>
        ) : (
          [
            { name: 'First Win', desc: 'Win your first arena match', done: (user.stats?.wins || 0) > 0, icon: Star },
            { name: 'Socialite', desc: 'Add 5 arena friends', done: (user.friends?.length || 0) >= 5, icon: Users },
            { name: 'Combatant', desc: 'Win 10 total games', done: (user.stats?.wins || 0) >= 10, icon: Shield },
            { name: 'Veteran', desc: 'Play 50 arena matches', done: (user.stats?.gamesPlayed || 0) >= 50, icon: Target }
          ].map((ach, idx) => (
            <div key={idx} className={`glass-card p-6 flex flex-col gap-3 ${ach.done ? 'border-indigo-500/20' : 'opacity-50'}`}>
              <div className={`p-3 w-fit rounded-xl ${ach.done ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                <ach.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-tight">{ach.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{ach.desc}</p>
              </div>
              {ach.done && <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Completed</div>}
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default Profile;