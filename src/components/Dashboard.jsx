import React from 'react';
import { Zap, Sparkles, Ghost, Volume2, Bot } from 'lucide-react';
import { INTEREST_TAGS } from '../config/constants';

const Dashboard = ({ 
  isMatching, 
  matchingStatus, 
  onlineCount,
  activeRoom,
  setActiveRoom,
  onFindMatch,
  onStartMatchProcess,
  onNavigateToAI
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Main Matching Card */}
      <div className="bg-slate-900 rounded-2xl md:rounded-[2.5rem] p-5 md:p-10 text-white shadow-2xl relative overflow-hidden group">
        {isMatching ? (
          <div className="relative z-10 flex flex-col items-center justify-center py-10">
            <Zap size={48} className="text-emerald-400 mb-4" />
            <h3 className="text-2xl font-black mb-2">{matchingStatus}</h3>
            <p className="text-slate-400 text-sm">
              Cross-referencing {onlineCount} active profiles...
            </p>
          </div>
        ) : (
          <div className="relative z-10">
            <div className="flex items-center space-x-2 text-emerald-400 mb-4 font-black text-xs uppercase tracking-widest">
              <Sparkles size={16} />
              <span>Intelligent Matching</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-black mb-4 leading-tight">
              Find someone who<br/>truly understands.
            </h3>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed font-medium">
              Select how you'd like to connect. Our engine ensures anonymity and safety at every step.
            </p>
            
            {/* Interest Room Filters */}
            <div className="flex flex-wrap gap-2 mb-4">
              {INTEREST_TAGS.slice(0, 6).map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveRoom(tag)}
                  className={`px-4 py-2 rounded-full text-xs font-bold ${
                    activeRoom === tag 
                      ? "bg-teal-600 text-white" 
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {tag}
                </button>
              ))}
              <button
                onClick={() => setActiveRoom(null)}
                className="px-4 py-2 rounded-full text-xs font-bold bg-slate-300"
              >
                All
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onFindMatch}
                className="bg-teal-500 text-white px-5 py-3 md:px-8 md:py-4 rounded-2xl font-black hover:bg-teal-600 transition-all flex items-center justify-center space-x-3 shadow-lg shadow-teal-900/20"
              >
                <Zap size={20} />
                <span>Match by Interest</span>
              </button>

              <button 
                onClick={() => onStartMatchProcess('serendipity')} 
                className="bg-slate-800 text-emerald-400 border border-slate-700 px-5 py-3 md:px-8 md:py-4 rounded-2xl font-black hover:bg-slate-700 transition-all flex items-center justify-center space-x-3"
              >
                <Ghost size={20} />
                <span>Serendipity Mode</span>
              </button>
            </div>
          </div>
        )}
        
        {/* Background Animation */}
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none p-4 flex items-end space-x-1 h-32">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i} 
              className="w-1 bg-emerald-400 rounded-full" 
              style={{ 
                height: `${30 + (i * 4)}%`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Community Pulse */}
        <div className="bg-white dark:bg-slate-800 p-5 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center">
            <Volume2 size={18} className="mr-2 text-teal-500"/> 
            Community Pulse
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
            Most active topics right now: <b>{INTEREST_TAGS[0]}</b>, <b>{INTEREST_TAGS[2]}</b>, and <b>{INTEREST_TAGS[4]}</b>.
          </p>
          <div className="flex space-x-2">
            <span className="px-3 py-1 bg-teal-50 text-teal-600 text-[10px] font-bold rounded-full uppercase">
              Kind Community
            </span>
            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full uppercase">
              24/7 Support
            </span>
          </div>
        </div>
        
        {/* AI Voice Support Card */}
        <div className="bg-teal-600 rounded-2xl md:rounded-3xl p-5 md:p-8 text-white shadow-xl flex flex-col justify-center relative overflow-hidden">
          <div className="relative z-10">
            <Bot size={32} className="mb-4" />
            <h4 className="text-xl font-bold mb-1">AI Voice Support</h4>
            <p className="text-xs text-emerald-100 mb-6 font-medium">
              Talk to your Health AI for immediate session relief.
            </p>
            <button 
              onClick={onNavigateToAI} 
              className="bg-white text-teal-700 px-6 py-3 rounded-xl font-black text-sm hover:bg-teal-50"
            >
              Enter Voice Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
