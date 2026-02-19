import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { INTEREST_TAGS, AVATARS } from '../config/constants';

const SettingsPage = ({ onNavigate }) => {
  const { user, updateProfile, signOut, saveUserProfile } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  if (!user) return null;

  const handleSaveAndNavigate = async () => {
    await saveUserProfile(user);
    onNavigate('dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 bg-transparent">
      <div className="bg-white/60 dark:bg-slate-800 backdrop-blur-xl rounded-2xl md:rounded-[2.5rem] border border-violet-200/70 dark:border-slate-700 p-5 md:p-10 shadow-elevation-2 relative overflow-hidden">
        {/* Profile Header */}
        <div className="flex items-center space-x-4 md:space-x-8 mb-6 md:mb-10 relative z-10">
          <div className="relative group">
            <img 
              src={user.avatar} 
              className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl object-cover border-4 border-emerald-50 shadow-lg" 
              alt="Profile" 
            />
          </div>
          <div>
            <h3 className="text-xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">{user.name}</h3>
            <p className="text-slate-400 dark:text-slate-500 font-medium">SoulSync User #{user.id.substr(-4)}</p>
          </div>
        </div>
        
        {/* Settings Form */}
        <div className="space-y-8 relative z-10">
          {/* Avatar Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-3">
              Choose Avatar
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {AVATARS.map((av, i) => (
                <button
                  key={i}
                  onClick={() => updateProfile({ avatar: av })}
                  className={`w-full aspect-square rounded-2xl border-3 transition-all duration-standard overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                    user.avatar === av 
                      ? 'border-teal-500 ring-2 ring-teal-500/30 scale-105' 
                      : 'border-slate-200 dark:border-slate-600 hover:border-emerald-300'
                  }`}
                >
                  <img src={av} alt={`Avatar ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Display Name */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-3">
              Display Name
            </label>
            <input 
              type="text" 
              value={user.name} 
              onChange={(e) => updateProfile({ name: e.target.value })} 
              maxLength={50}
              className="w-full bg-slate-50 dark:bg-slate-700 border-none rounded-2xl p-4 text-slate-800 dark:text-slate-100 font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 transition-all duration-standard shadow-inner" 
            />
          </div>
          
          {/* Gender Identity */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-3">
              Gender identity
            </label>
            <div className="flex gap-3">
              {['Female', 'Male', 'Other'].map(g => (
                <button 
                  key={g} 
                  onClick={() => updateProfile({ gender: g })} 
                  className={`px-6 py-3 rounded-xl text-xs font-bold border-2 transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                    user.gender === g 
                      ? 'bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-700 dark:text-teal-300' 
                      : 'bg-white dark:bg-slate-700 border-slate-100 dark:border-slate-600 text-slate-400 dark:text-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-3">
              Identity Bio
            </label>
            <textarea 
              value={user.background || ''} 
              onChange={(e) => updateProfile({ background: e.target.value })} 
              placeholder="Tell others a bit about yourself..."
              maxLength={500}
              className="w-full h-32 bg-slate-50 dark:bg-slate-700 border-none rounded-2xl p-4 text-slate-700 dark:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 resize-none shadow-inner" 
            />
          </div>
          
          {/* Interests */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-4">
              Interests (Used for Matching)
            </label>
            <div className="flex flex-wrap gap-2">
              {INTEREST_TAGS.map(tag => (
                <button 
                  key={tag} 
                  onClick={() => {
                    const hasTag = user.interests.includes(tag);
                    updateProfile({ 
                      interests: hasTag 
                        ? user.interests.filter(i => i !== tag) 
                        : [...user.interests, tag] 
                    });
                  }} 
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-standard border-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                    user.interests.includes(tag) 
                      ? 'bg-teal-600 border-teal-600 text-white shadow-md' 
                      : 'bg-white dark:bg-slate-700 border-slate-100 dark:border-slate-600 text-slate-400 dark:text-slate-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
            <label className="block text-xs font-bold text-slate-400 mb-4">
              Appearance
            </label>
            <button
              onClick={toggleDarkMode}
              className="flex items-center space-x-3 px-6 py-4 bg-slate-50 dark:bg-slate-700 rounded-2xl w-full hover:bg-slate-100 dark:hover:bg-slate-600 transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
            >
              {darkMode ? (
                <Sun size={20} className="text-amber-400" />
              ) : (
                <Moon size={20} className="text-slate-500" />
              )}
              <div className="flex-1 text-left">
                <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                </p>
              </div>
              <div className={`w-12 h-7 rounded-full p-1 transition-colors ${
                darkMode ? 'bg-teal-600' : 'bg-slate-300'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                  darkMode ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </div>
            </button>
          </div>

          {/* Actions */}
          <div className="pt-8 border-t border-slate-100 dark:border-slate-700 flex flex-col-reverse sm:flex-row gap-4 sm:justify-between sm:items-center">
            <button 
              onClick={signOut} 
              className="text-slate-400 font-bold text-sm hover:text-rose-500 transition-colors text-center sm:text-left"
            >
              Sign Out & Delete Session
            </button>
            <button 
              onClick={handleSaveAndNavigate} 
              className="bg-teal-600 text-white px-6 py-3 md:px-10 md:py-4 rounded-2xl font-bold shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-transform duration-standard w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2"
            >
              Update Identity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
