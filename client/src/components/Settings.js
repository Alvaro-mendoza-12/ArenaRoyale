import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AudioManager from '../utils/AudioManager';
import { Settings as SettingsIcon, Volume2, Monitor, Globe, Bell, ChevronRight, Moon, Shield, Music, Laptop } from 'lucide-react';

function Settings() {
  const [settings, setSettings] = useState({
    sound: true,
    music: true,
    notifications: true,
    voiceChat: true,
    language: 'en',
    graphics: 'medium',
    theme: 'dark'
  });

  useEffect(() => {
    setSettings(prev => ({
      ...prev,
      sound: !AudioManager.isMuted,
      music: !AudioManager.isMuted
    }));
  }, []);

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));

    if (setting === 'sound' || setting === 'music') {
      AudioManager.toggleMute(!value);
    }
  };

  const SettingRow = ({ icon: Icon, label, description, children }) => (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-indigo-500/10 rounded-xl">
          <Icon className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <div className="font-bold text-sm tracking-tight">{label}</div>
          {description && <div className="text-xs text-slate-500">{description}</div>}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );

  const Toggle = ({ checked, onChange }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none ${checked ? 'bg-indigo-600' : 'bg-white/10'
        }`}
    >
      <motion.div
        animate={{ x: checked ? 26 : 2 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
      />
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="flex flex-col items-center text-center gap-4 py-8">
        <div className="p-4 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-500/20">
          <SettingsIcon className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight">PREFERENCES</h1>
          <p className="text-slate-400 text-sm font-medium">Fine-tune your arena experience</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Audio Section */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-2">
            <Volume2 className="w-3 h-3" /> Audio & Sound
          </h2>
          <div className="space-y-2">
            <SettingRow label="Sound Effects" description="UI and gameplay interactions" icon={Volume2}>
              <Toggle checked={settings.sound} onChange={(v) => handleSettingChange('sound', v)} />
            </SettingRow>
            <SettingRow label="Arena Music" description="Background match soundtracks" icon={Music}>
              <Toggle checked={settings.music} onChange={(v) => handleSettingChange('music', v)} />
            </SettingRow>
          </div>
        </section>

        {/* Display Section */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-2">
            <Monitor className="w-3 h-3" /> Visual Experience
          </h2>
          <div className="space-y-2">
            <SettingRow label="Graphics Quality" icon={Laptop}>
              <select
                className="bg-transparent text-sm font-bold text-indigo-400 focus:outline-none cursor-pointer"
                value={settings.graphics}
                onChange={(e) => handleSettingChange('graphics', e.target.value)}
              >
                <option value="low">Basic</option>
                <option value="medium">Standard</option>
                <option value="high">Ultra</option>
              </select>
            </SettingRow>
            <SettingRow label="Visual Theme" icon={Moon}>
              <select
                className="bg-transparent text-sm font-bold text-indigo-400 focus:outline-none cursor-pointer"
                value={settings.theme}
                onChange={(e) => handleSettingChange('theme', e.target.value)}
              >
                <option value="dark">Oblivion</option>
                <option value="light">Nova</option>
              </select>
            </SettingRow>
          </div>
        </section>

        {/* Interface Section */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-2">
            <Globe className="w-3 h-3" /> Localization
          </h2>
          <div className="space-y-2">
            <SettingRow label="Language" description="Interface text & voice" icon={Globe}>
              <select
                className="bg-transparent text-sm font-bold text-indigo-400 focus:outline-none cursor-pointer"
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
              >
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </SettingRow>
          </div>
        </section>

        {/* System Section */}
        <section className="space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 px-2">
            <Bell className="w-3 h-3" /> System
          </h2>
          <div className="space-y-2">
            <SettingRow label="Notifications" description="Arena news & invites" icon={Bell}>
              <Toggle checked={settings.notifications} onChange={(v) => handleSettingChange('notifications', v)} />
            </SettingRow>
            <SettingRow label="Security Mode" description="Enhanced privacy protection" icon={Shield}>
              <Toggle checked={true} onChange={() => { }} />
            </SettingRow>
          </div>
        </section>
      </div>

      <div className="p-8 glass-card flex flex-col items-center gap-4 text-center">
        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">App Version</div>
        <div className="text-lg font-black tracking-tight text-white">v1.0.0-PROFESSIONAL</div>
        <button className="px-8 py-3 bg-white/5 rounded-2xl border border-white/10 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all">
          Check for Updates
        </button>
      </div>
    </motion.div>
  );
}

export default Settings;