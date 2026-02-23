import React from 'react';
import { Heart, Users, Bot, MessageSquare, ShieldCheck, Settings, Moon, Sun, UserCheck, BookOpen } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const SidebarItem = ({ icon: Icon, label, path, active, onClick, badge }) => (
  <button
    onClick={onClick}
    aria-current={active ? 'page' : undefined}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-standard ease-smooth relative hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${
      active ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/50' : 'text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-900/20'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{label}</span>
    {badge > 0 && (
      <span className="ml-auto w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
        {badge > 9 ? '9+' : badge}
      </span>
    )}
  </button>
);

const Sidebar = ({ currentView, onNavigate, requestCount = 0 }) => {
  const { user } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  if (!user) return null;

  const navItems = [
    { icon: Users, label: 'Peer Discovery', id: 'dashboard' },
    { icon: BookOpen, label: 'My Journal', id: 'journal' },
    { icon: Bot, label: 'AI Support', id: 'ai-buddy' },
    { icon: UserCheck, label: 'Friends', id: 'friends', badge: requestCount },
    { icon: MessageSquare, label: 'Conversations', id: 'chat' },
    { icon: ShieldCheck, label: 'Safety Center', id: 'safety' },
    { icon: Settings, label: 'Profile & Identity', id: 'settings' },
  ];

  return (
    <aside className="w-64 bg-white/70 dark:bg-slate-900 backdrop-blur-xl border-r border-violet-200/60 dark:border-violet-900/40 p-6 hidden md:flex flex-col shadow-elevation-3">
      {/* Logo */}
      <div 
        className="flex items-center space-x-2 mb-10 text-violet-600 dark:text-violet-400 cursor-pointer hover:text-violet-700 dark:hover:text-violet-300 transition-colors" 
        onClick={() => onNavigate('dashboard')}
      >
        <Heart fill="currentColor" size={28} />
        <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">SoulSync</h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        {navItems.map(item => (
          <SidebarItem 
            key={item.id}
            icon={item.icon} 
            label={item.label}
            badge={item.badge}
            active={currentView === item.id || (item.id === 'chat' && currentView === 'matches')}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </nav>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="flex items-center space-x-3 px-4 py-3 rounded-xl mb-4 text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all duration-standard ease-smooth hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
      >
        {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-violet-500" />}
        <span className="font-medium text-sm">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
      </button>

      {/* User Profile Card */}
      <div 
        onClick={() => onNavigate('settings')} 
        tabIndex={0}
        role="button"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNavigate('settings'); } }}
        className="mt-auto p-4 bg-violet-100/60 dark:bg-violet-900/20 backdrop-blur-md rounded-2xl border border-violet-200/70 dark:border-violet-800/50 cursor-pointer hover:bg-violet-100/80 dark:hover:bg-violet-900/30 transition-all duration-standard ease-smooth shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
      >
        <div className="flex items-center space-x-3">
          <img 
            src={user.avatar} 
            className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-700" 
            alt="Profile" 
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{user.name}</p>
            <div className="flex items-center text-[9px] text-violet-600 dark:text-violet-400 font-bold">
              <span className="w-1.5 h-1.5 bg-violet-500 rounded-full mr-1"></span>
              {user.isGuest ? 'Guest' : 'Member'}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
