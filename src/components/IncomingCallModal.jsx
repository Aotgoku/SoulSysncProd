import React from 'react';
import { Volume2 } from 'lucide-react';

const IncomingCallModal = ({ incomingCall, onAccept, onDecline }) => {
  if (!incomingCall) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-6">
      <div className="bg-white dark:bg-slate-800 rounded-2xl md:rounded-[2.5rem] p-6 md:p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="bg-teal-100 dark:bg-teal-900/40 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600 dark:text-teal-400">
          <Volume2 size={40} />
        </div>
        <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">
          {incomingCall.callerName}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">
          Incoming SoulSync Voice Request...
        </p>
        <div className="flex gap-4">
          <button 
            onClick={onAccept} 
            className="flex-1 bg-teal-600 text-white py-4 rounded-2xl font-black hover:bg-teal-700 transition-all"
          >
            Accept
          </button>
          <button 
            onClick={onDecline} 
            className="flex-1 bg-rose-100 text-rose-600 py-4 rounded-2xl font-black hover:bg-rose-200 transition-all"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncomingCallModal;
