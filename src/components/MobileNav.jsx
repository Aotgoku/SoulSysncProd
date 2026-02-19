import React from 'react';
import { Users, Bot, ShieldCheck, UserCheck, Settings } from 'lucide-react';

const MobileNav = ({ currentView, onNavigate, requestCount = 0 }) => {
  const navItems = [
    { icon: Users, label: 'Discover', id: 'dashboard' },
    { icon: Bot, label: 'AI', id: 'ai-buddy' },
    { icon: UserCheck, label: 'Friends', id: 'friends', badge: requestCount },
    { icon: ShieldCheck, label: 'Safety', id: 'safety' },
    { icon: Settings, label: 'Settings', id: 'settings' },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 
      bg-white/75 dark:bg-slate-900/50 
      backdrop-blur-xl 
      border-t border-violet-200/60 dark:border-white/10 
      px-2 py-1 z-50 safe-area-bottom shadow-elevation-4"
    >
      <div className="flex items-center justify-around">
        {navItems.map(item => {
          const isActive =
            currentView === item.id ||
            (item.id === 'dashboard' && currentView === 'matches');

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all duration-fast ease-snappy min-w-[56px] relative active:scale-[0.95] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${
                isActive
                  ? 'text-violet-600 dark:text-violet-400'
                  : 'text-slate-500 dark:text-white/50 hover:text-slate-700 dark:hover:text-white/80'
              }`}
            >
              <item.icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
              />

              {item.badge > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}

              <span className="text-[10px] mt-0.5 font-semibold">
                {item.label}
              </span>

              {isActive && (
                <span className="w-1 h-1 bg-violet-600 rounded-full mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
