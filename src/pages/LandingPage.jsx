import React from 'react';
import { Heart, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const LandingPage = () => {
  const { handleGoogleLogin, handleGuestLogin, googleLoading, anonymousLoading, error } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-emerald-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl md:rounded-[2.5rem] shadow-2xl p-6 md:p-10 border border-slate-100 dark:border-slate-700 text-center animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center mb-6">
          <div className="bg-teal-600 p-4 rounded-3xl shadow-xl text-white">
            <Heart size={40} fill="currentColor" />
          </div>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tight mb-2">SoulSync</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6 md:mb-10 leading-relaxed font-medium">
          Empathetic peer support for your mental health journey.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <button 
            onClick={handleGoogleLogin}
            disabled={googleLoading || anonymousLoading}
            className="w-full bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 py-4 px-6 rounded-2xl flex items-center justify-center space-x-3 hover:bg-slate-50 dark:hover:bg-slate-600 transition-all font-bold text-slate-700 dark:text-slate-200 shadow-sm disabled:opacity-50"
          >
            <img 
              src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" 
              className="w-6 h-6" 
              alt="Google" 
            />
            <span>{googleLoading ? 'Signing in...' : 'Sign in with Google'}</span>
          </button>
          
          <button
            onClick={handleGuestLogin}
            disabled={googleLoading || anonymousLoading}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <Users size={18} />
            <span>{anonymousLoading ? 'Loading...' : 'Continue Anonymously'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
