import React, { useState, useEffect, useRef } from 'react';
import { UserPlus, CheckCircle2, EyeOff, Send, Check, CheckCheck, Search, X } from 'lucide-react';
import { ref, onValue, set, update, push } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { getChatId, formatTime } from '../utils/helpers';
import { ReportModal, BlockModal, ReportBlockButtons } from './ReportBlock';

const ChatView = ({ 
  selectedPeer, 
  icebreaker,
  friendships,
  onFriendRequest,
  onInitiateCall,
  onExit,
  onLeaveSafely,
  onPeerLeft,   // FIXED: called when OTHER peer leaves — distinct from our own leave
}) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  // ADDED: Peer-left notification state
  const [peerLeft, setPeerLeft] = useState(false);
  const messagesEndRef = useRef(null);
  // FIXED: stable ref so the peer-left setTimeout always calls the latest exit handler
  const exitHandlerRef = useRef(null);
  exitHandlerRef.current = () => {
    if (onPeerLeft) onPeerLeft(selectedPeer?.id);
    else if (onExit)  onExit();
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Listen for messages
  useEffect(() => {
    if (!user?.id || !selectedPeer?.id) return;
    
    const chatId = getChatId(user.id, selectedPeer.id);
    const chatRef = ref(db, `conversations/${chatId}`);
    
    const unsubscribe = onValue(chatRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const chatMsgs = Object.entries(data)
          .filter(([key]) => key !== 'meta') // FIXED: exclude the peer-left meta node from messages
          .map(([key, val]) => ({ key, ...val }))
          .sort((a, b) => a.unixTime - b.unixTime);
        setMessages(chatMsgs);
      } else {
        setMessages([]);
      }
    });

    return () => unsubscribe();
  }, [user?.id, selectedPeer?.id]);

  // Mark messages as read when chat is open
  useEffect(() => {
    if (!user?.id || !selectedPeer?.id || messages.length === 0) return;

    const chatId = getChatId(user.id, selectedPeer.id);
    
    // Find unread messages from the OTHER user
    const unreadMessages = messages.filter(
      msg => msg.sender !== user.id && msg.status !== 'read'
    );

    if (unreadMessages.length === 0) return;

    // Batch update all unread messages to 'read'
    const updates = {};
    unreadMessages.forEach(msg => {
      updates[`conversations/${chatId}/${msg.key}/status`] = 'read';
      updates[`conversations/${chatId}/${msg.key}/readAt`] = Date.now();
    });

    update(ref(db), updates).catch(err => {
      console.error('Failed to mark messages as read:', err);
    });
  }, [messages, user?.id, selectedPeer?.id]);

  // ADDED: Listen for peer leaving the session
  useEffect(() => {
    if (!user?.id || !selectedPeer?.id) return;
    const chatId = getChatId(user.id, selectedPeer.id);
    const metaRef = ref(db, `conversations/${chatId}/meta`);
    const unsub = onValue(metaRef, (snap) => {
      if (!snap.exists()) return;
      const meta = snap.val();
      // FIXED: Only react if the OTHER person left (not us)
      if (!meta.peerLeft || meta.leftBy === user.id) return;
      // FIXED: Ignore stale meta from previous sessions (older than 5 minutes)
      const ageMs = Date.now() - (meta.leftAt || 0);
      if (ageMs > 5 * 60 * 1000) return;
      // Show banner and auto-exit after 6 seconds
      setPeerLeft(true);
      const timer = setTimeout(() => {
        exitHandlerRef.current?.(); // FIXED: always calls latest handler, avoids stale closure
      }, 6000); // FIXED: 6 seconds instead of 4
      return () => clearTimeout(timer); // cleanup if component unmounts before timer fires
    });
    return () => unsub();
  }, [user?.id, selectedPeer?.id]); // exitHandlerRef is a ref, intentionally omitted

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedPeer) return;
    
    const chatId = getChatId(user.id, selectedPeer.id);
    const msgRef = push(ref(db, `conversations/${chatId}`));
    const msgData = {
      sender: user.id,
      text: newMessage.trim().slice(0, 2000),
      timestamp: formatTime(),
      unixTime: Date.now(),
      status: 'sent' // Read receipt: starts as 'sent'
    };
    
    try {
      await set(msgRef, msgData);
      setNewMessage('');
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  // Read receipt indicator component
  const ReadReceipt = ({ message }) => {
    if (message.sender !== user.id) return null; // Only show for MY messages

    if (message.status === 'read') {
      return (
        <span className="ml-1 inline-flex" title={`Read${message.readAt ? ' at ' + new Date(message.readAt).toLocaleTimeString() : ''}`}>
          <CheckCheck size={14} className="text-blue-400" />
        </span>
      );
    }

    // Default: sent
    return (
      <span className="ml-1 inline-flex" title="Sent">
        <Check size={14} className="opacity-60" />
      </span>
    );
  };

  // Handle blocking a user
  const handleBlockUser = async (peer) => {
    await set(ref(db, `blockedUsers/${user.id}/${peer.id}`), {
      name: peer.name,
      blockedAt: Date.now()
    });
    onExit(); // Exit chat after blocking
  };

  if (!selectedPeer) return null;

  return (
    <div className="h-full flex flex-col bg-white dark:bg-slate-800 rounded-xl md:rounded-[2.5rem] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-xl animate-in zoom-in-95 duration-300">
      {/* Report & Block Modals */}
      <ReportModal 
        peer={selectedPeer} 
        isOpen={showReportModal} 
        onClose={() => setShowReportModal(false)} 
      />
      <BlockModal 
        peer={selectedPeer} 
        isOpen={showBlockModal} 
        onClose={() => setShowBlockModal(false)}
        onBlock={handleBlockUser}
      />
      {/* Chat Header */}
      <div className="p-3 md:p-5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50/20 dark:bg-slate-800">
        <div className="flex items-center space-x-2 md:space-x-3 min-w-0">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-sm md:text-base shrink-0">
            {selectedPeer.name[0]}
          </div>
          <div className="min-w-0">
            <h4 className="font-bold text-slate-800 dark:text-slate-100 leading-none text-sm md:text-base truncate">{selectedPeer.name}</h4>
            <span className="text-[10px] text-green-500 font-bold flex items-center mt-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
              Online
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 md:space-x-2 shrink-0">
          {/* Search Button */}
          <button
            onClick={() => { setSearchOpen(!searchOpen); setSearchQuery(''); }}
            className={`p-2 rounded-xl transition-all ${
              searchOpen 
                ? 'bg-teal-100 dark:bg-teal-900/50 text-teal-600' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
            title="Search messages"
          >
            <Search size={18} />
          </button>

          {/* Report/Block */}
          <ReportBlockButtons
            peer={selectedPeer}
            onReportClick={() => setShowReportModal(true)}
            onBlockClick={() => setShowBlockModal(true)}
          />

          {/* Friend Request Button */}
          <button 
            onClick={onFriendRequest} 
            disabled={!!friendships[selectedPeer.id]}
            className={`p-2 rounded-xl transition-all ${
              friendships[selectedPeer.id] 
                ? 'bg-teal-100 dark:bg-teal-900/50 text-teal-600 cursor-default' 
                : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-teal-600'
            }`}
            title={friendships[selectedPeer.id] ? "Already friends" : "Send friend request"}
          >
            {friendships[selectedPeer.id] ? <CheckCircle2 size={20}/> : <UserPlus size={20} />}
          </button>

          {/* Leave Safely */}
          <button 
            onClick={onLeaveSafely || onExit} 
            className="flex items-center space-x-1 md:space-x-2 px-2 py-2 md:px-4 bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl font-bold text-[10px] uppercase hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
            title="Exit chat"
          >
            <EyeOff size={14}/> <span className="hidden sm:inline">Leave Safely</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-100 dark:border-slate-700 flex items-center space-x-3 animate-in slide-in-from-top-2 duration-200">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search messages..."
            autoFocus
            className="flex-1 bg-transparent border-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          {searchQuery && (
            <span className="text-xs text-slate-400 font-bold">
              {messages.filter(m => m.text.toLowerCase().includes(searchQuery.toLowerCase())).length} found
            </span>
          )}
          <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <X size={16} className="text-slate-400" />
          </button>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 md:p-6 space-y-3 md:space-y-4 bg-white dark:bg-slate-900/50">
        {/* Icebreaker */}
        <div className="flex flex-col items-center mb-8">
          {icebreaker && (
            <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-xl text-sm text-emerald-800 dark:text-emerald-200">
              💬 Icebreaker: {icebreaker}
            </div>
          )}
          <div className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-full border border-slate-100 dark:border-slate-700 text-[10px] text-slate-400 font-bold uppercase shadow-sm">
            🛡️ Safe & Supportive Peer Session
          </div>
        </div>

        {/* ADDED: Peer-left notification banner */}
        {peerLeft && (
          <div className="flex flex-col items-center py-6">
            <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-2xl px-6 py-5 text-center max-w-xs shadow-sm">
              <p className="text-3xl mb-2">👋</p>
              <p className="font-bold text-rose-700 dark:text-rose-300 text-sm">
                {selectedPeer.name} has left the session
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Returning to dashboard in a moment…
              </p>
            </div>
          </div>
        )}

        {/* Messages */}
        {messages
          .filter(msg => !searchQuery || msg.text.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((msg, i) => {
          const isMe = msg.sender === user.id;
          const isHighlighted = searchQuery && msg.text.toLowerCase().includes(searchQuery.toLowerCase());
          return (
            <div key={i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[75%] p-4 rounded-2xl shadow-sm ${
                  isMe 
                    ? 'bg-teal-600 text-white rounded-br-none'
                    : 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-900 dark:text-indigo-100 rounded-bl-none border border-indigo-200 dark:border-indigo-800'
                } ${isHighlighted ? 'ring-2 ring-amber-400 ring-offset-2 dark:ring-offset-slate-900' : ''}`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <div className="flex justify-between items-center mt-2 opacity-60">
                  <p className="text-[9px] font-bold">
                    {isMe ? 'You' : selectedPeer.name}
                  </p>
                  <div className="flex items-center">
                    <p className="text-[9px] font-bold">{msg.timestamp}</p>
                    <ReadReceipt message={msg} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 md:p-5 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 flex items-center space-x-2 md:space-x-4">
        <input 
          type="text" 
          value={newMessage} 
          onChange={(e) => setNewMessage(e.target.value)} 
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()} 
          placeholder="Type a supportive message..." 
          maxLength={2000} 
          className="flex-1 bg-slate-50 dark:bg-slate-700 border-none rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-teal-500 transition-all" 
        />
        <button 
          onClick={sendMessage} 
          className="p-4 bg-teal-600 text-white rounded-xl shadow-lg hover:bg-teal-700 transition-all active:scale-95"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default ChatView;
