import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { INTEREST_TAGS } from '../config/constants';

const OnboardingPage = () => {
  const { user, updateProfile, completeOnboarding, loading } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-teal-600 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white dark:bg-slate-800 rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-12 animate-in slide-in-from-bottom-8">
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 mb-6">Tell us about yourself</h2>
        
        <div className="space-y-6">
          {/* Gender Selection */}
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
              Gender identity
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Female', 'Male', 'Non-binary'].map(g => (
                <button 
                  key={g} 
                  onClick={() => updateProfile({ gender: g })} 
                  className={`py-3 rounded-xl font-bold text-sm border-2 transition-all ${
                    user.gender === g 
                      ? 'bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-700 dark:text-teal-300' 
                      : 'bg-slate-50 dark:bg-slate-700 border-transparent text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Interest Selection */}
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
              Select Interests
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
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                    user.interests.includes(tag) 
                      ? 'bg-teal-600 border-teal-600 text-white' 
                      : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={completeOnboarding}
            disabled={user.interests.length === 0 || loading}
            className="w-full py-4 bg-teal-600 text-white rounded-2xl font-bold hover:bg-teal-700 disabled:opacity-50 transition-all"
          >
            {loading ? 'Saving...' : 'Start Connecting'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
