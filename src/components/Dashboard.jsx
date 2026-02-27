import React from 'react';
import { Zap, Sparkles, Volume2, Bot } from 'lucide-react'; // CHANGED: removed Ghost (unused)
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
      {/* Main Matching Card - Violet Etheria Premium Hero */}
      <div className="bg-gradient-to-br from-violet-600 via-violet-500 to-purple-600 rounded-2xl md:rounded-[2.5rem] p-6 md:p-12 text-white shadow-2xl relative overflow-hidden" style={{ boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.15), 0 25px 50px -12px rgba(124, 58, 237, 0.5)' }}>
        {/* Layered Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-violet-400/20 via-transparent to-purple-900/40 pointer-events-none"></div>
        
        {/* Ambient Glowing Orbs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-violet-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Subtle Animated Gradient Shift */}
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 via-transparent to-indigo-500/10 animate-gradient-shift pointer-events-none"></div>
        
        {isMatching ? (
          <div className="relative z-10 flex flex-col items-center justify-center py-12">
            <Zap size={56} className="text-violet-200 mb-6 drop-shadow-glow" />
            <h3 className="text-3xl md:text-4xl font-bold mb-3 text-white drop-shadow-lg">{matchingStatus}</h3>
            <p className="text-violet-100 text-base">
              Cross-referencing {onlineCount} active profiles...
            </p>
          </div>
        ) : (
          <div className="relative z-10">
            <div className="flex items-center space-x-2 text-violet-200 mb-6 font-bold text-sm">
              <Sparkles size={18} className="animate-pulse" />
              <span>Intelligent Matching</span>
            </div>
            
            {/* Emotional Premium Headline */}
            <h3 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-white drop-shadow-2xl" style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.3), 0 0 30px rgba(255, 255, 255, 0.1)' }}>
              You're not alone.<br/>Connect with someone who gets it.
            </h3>
            
            {/* Emotional Tagline with Heart */}
            <div className="flex items-center space-x-2 mb-8">
              <svg className="w-5 h-5 text-pink-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span className="text-violet-100 text-sm font-semibold">Safe · Anonymous · Compassionate</span>
            </div>
            
            <p className="text-violet-50/90 max-w-lg mb-8 leading-relaxed font-medium text-base">
              Select how you'd like to connect. Our engine ensures anonymity and safety at every step.
            </p>
            
            {/* Interest Room Filters - Glass Morphism */}
            <div className="flex flex-wrap gap-2 mb-6">
              {INTEREST_TAGS.slice(0, 6).map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveRoom(tag)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-standard backdrop-blur-sm border focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 ${
                    activeRoom === tag 
                      ? "bg-teal-500 text-white shadow-lg shadow-teal-500/50 border-teal-400 scale-105" 
                      : "bg-white/20 text-white border-white/30 hover:bg-white/30"
                  }`}
                >
                  {tag}
                </button>
              ))}
              <button
                onClick={() => setActiveRoom(null)}
                className="px-4 py-2.5 rounded-full text-xs font-bold bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2"
              >
                All
              </button>
            </div>

            {/* REPLACED: Two clear differentiated match buttons */}
            <div className="space-y-3">
              {/* PRIMARY: Smart 3-tier — NLP > Interests > Available */}
              <button
                onClick={() => onFindMatch('smart')}
                className="w-full py-4 px-6 bg-white text-violet-700 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] shadow-elevation-3 hover:shadow-elevation-3-hover transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
              >
                <span className="block text-base">💜 Find My Support Peer</span>
                <span className="block text-xs font-normal opacity-60 mt-0.5">
                  Journal · interests · availability — auto-matched
                </span>
              </button>

              {/* SECONDARY: Purely random — honest, no algorithm */}
              <button
                onClick={() => onFindMatch('random')}
                className="w-full py-3 px-6 bg-white/10 text-white border border-white/30 backdrop-blur-md rounded-2xl font-medium hover:bg-white/20 hover:scale-[1.01] active:scale-[0.98] transition-all duration-standard text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 flex items-center justify-center gap-2"
              >
                <span>🎲</span>
                <span>Random Connect</span>
                <span className="opacity-60 text-xs">— talk to anyone online</span>
              </button>
            </div>
          </div>
        )}
        
        {/* Pulse Visualization - Violet Bars */}
        <div className="absolute right-4 md:right-8 bottom-4 md:bottom-8 opacity-20 pointer-events-none flex items-end space-x-1 h-24 md:h-32">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="w-1.5 md:w-2 bg-violet-200 rounded-full shadow-lg" 
              style={{ 
                height: `${35 + (i * 5)}%`,
                opacity: 0.3 + (i * 0.06)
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
              className="bg-white text-teal-700 px-6 py-3 rounded-xl font-bold text-sm hover:bg-teal-50"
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
