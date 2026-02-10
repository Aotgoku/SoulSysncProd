import React from 'react';
import { AlertCircle, Users } from 'lucide-react';
import { CardSkeleton, EmptyState } from './LoadingStates';

const MatchesList = ({ 
  onlineUsers, 
  onlineCount, 
  onSendChatRequest, 
  onCancel,
  onFindMatch,
  isLoading = false
}) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in slide-in-from-bottom-4">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">Your SmartMatches</h3>
          <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">
            Found among {onlineCount} active souls.
          </p>
        </div>
        <button onClick={onCancel} className="text-emerald-600 font-bold text-sm">
          Cancel Match
        </button>
      </div>

      {/* User Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {isLoading ? (
          // Loading skeletons
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : onlineUsers.length > 0 ? (
          onlineUsers.map(peer => (
            <div key={peer.id} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3 mb-3">
                <img 
                  src={peer.avatar} 
                  className="w-12 h-12 rounded-xl object-cover"
                  alt={peer.name}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop';
                  }}
                />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">{peer.name}</h4>
                  <span className="text-[10px] text-green-500 font-bold uppercase flex items-center">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse"></span>
                    Online
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                {peer.interests?.join(", ") || "No interests listed"}
              </p>
              <button
                onClick={() => onSendChatRequest(peer)}
                className="w-full bg-slate-900 text-white py-2 rounded-xl font-bold hover:bg-slate-800 transition-colors"
              >
                Start a Conversation
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-3">
            <EmptyState
              icon={Users}
              title="No matches found"
              description="Try adjusting your interests or wait for more users to come online."
            />
          </div>
        )}
      </div>

      {/* Serendipity Mode CTA */}
      <div className="bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-600 rounded-2xl md:rounded-[2.5rem] p-5 md:p-10 text-center mt-10">
        <AlertCircle size={32} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
        <h4 className="font-bold text-slate-700 dark:text-slate-200">Looking for a fresh perspective?</h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 max-w-sm mx-auto">
          Sometimes talking to someone completely different can help. Try our random stranger connection.
        </p>
        <button 
          onClick={onFindMatch}
          className="px-5 py-3 md:px-8 md:py-4 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-2xl font-bold text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 transition-all shadow-sm"
        >
          Explore Serendipity Mode
        </button>
      </div>
    </div>
  );
};

export default MatchesList;
