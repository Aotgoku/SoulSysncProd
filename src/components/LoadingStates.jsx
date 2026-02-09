import React from 'react';
import { Heart } from 'lucide-react';

// Full page splash screen (branded, no "loading" text)
export const FullPageLoader = ({ message }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
        <div className="bg-emerald-600 p-5 rounded-3xl shadow-2xl text-white mb-6">
          <Heart size={40} fill="currentColor" />
        </div>
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight mb-2">SoulSync</h1>
        <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">
          {message || 'Peer support for your mental health journey'}
        </p>
        <div className="mt-8 flex space-x-1.5">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.15s]" />
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.3s]" />
        </div>
      </div>
    </div>
  );
};

// Inline loading spinner
export const InlineLoader = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3'
  };

  return (
    <div className={`${sizeClasses[size]} border-emerald-200 rounded-full animate-spin border-t-emerald-600`}></div>
  );
};

// Skeleton loader for cards
export const CardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm animate-pulse">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
        <div className="space-y-2">
          <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
        </div>
      </div>
      <div className="h-3 w-full bg-slate-200 rounded mb-4"></div>
      <div className="h-10 w-full bg-slate-200 rounded-xl"></div>
    </div>
  );
};

// Skeleton loader for messages
export const MessageSkeleton = ({ isRight = false }) => {
  return (
    <div className={`flex ${isRight ? 'justify-end' : 'justify-start'} animate-pulse`}>
      <div className={`max-w-[75%] p-4 rounded-2xl ${isRight ? 'bg-emerald-100' : 'bg-slate-100'}`}>
        <div className="h-4 w-48 bg-slate-200 rounded mb-2"></div>
        <div className="h-4 w-32 bg-slate-200 rounded"></div>
      </div>
    </div>
  );
};

// Button loading state
export const LoadingButton = ({ loading, children, className, ...props }) => {
  return (
    <button 
      className={`${className} ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center space-x-2">
          <InlineLoader size="sm" />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

// Empty state component
export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="text-center py-12">
      {Icon && (
        <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon size={32} className="text-slate-400" />
        </div>
      )}
      <h3 className="text-lg font-bold text-slate-700 mb-2">{title}</h3>
      <p className="text-slate-500 mb-6 max-w-sm mx-auto">{description}</p>
      {action}
    </div>
  );
};

export default {
  FullPageLoader,
  InlineLoader,
  CardSkeleton,
  MessageSkeleton,
  LoadingButton,
  EmptyState
};
