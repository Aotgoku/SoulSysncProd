import React from 'react';
import { ShieldAlert } from 'lucide-react';

const Header = ({ title, onlineCount, onEmergencyClick }) => {
  return (
    <header className="h-14 md:h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-3 md:px-8 flex items-center justify-between z-10">
      <div className="flex items-center space-x-3 md:space-x-4">
        <h2 className="text-base md:text-lg font-bold text-slate-800 dark:text-slate-100 capitalize">
          {title.replace('-', ' ')}
        </h2>
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
        <div className="hidden sm:flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-black text-slate-400 uppercase tracking-tighter">
            {onlineCount.toLocaleString()} Online Now
          </span>
        </div>
      </div>
      
      <button 
        onClick={onEmergencyClick}
        className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center tracking-wider animate-pulse cursor-pointer hover:bg-rose-100 transition-colors"
        title="I need help"
      >
        <ShieldAlert size={14} className="mr-1" /> 
        EMERGENCY HELP
      </button>
    </header>
  );
};

export default Header;
