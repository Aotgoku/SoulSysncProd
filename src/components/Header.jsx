import React from 'react';
import { ShieldAlert } from 'lucide-react';

const Header = ({ title, onlineCount, onEmergencyClick }) => {
  return (
    <header className="h-14 md:h-16 bg-white/70 dark:bg-slate-800 backdrop-blur-lg border-b border-violet-200/60 dark:border-slate-700 px-3 md:px-8 flex items-center justify-between z-10 shadow-elevation-2">
      <div className="flex items-center space-x-3 md:space-x-4">
        <h2 className="text-base md:text-lg font-bold text-slate-800 dark:text-slate-100 capitalize">
          {title.replace('-', ' ')}
        </h2>
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
        <div className="hidden sm:flex items-center space-x-2">
          <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
          <span className="text-xs font-bold text-slate-400">
            {onlineCount.toLocaleString()} Online Now
          </span>
        </div>
      </div>
      
      <button 
        onClick={onEmergencyClick}
        className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center cursor-pointer hover:bg-rose-100 hover:scale-[1.01] active:scale-[0.99] transition-colors duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
        title="I need help"
      >
        <ShieldAlert size={14} className="mr-1" /> 
        EMERGENCY HELP
      </button>
    </header>
  );
};

export default Header;
