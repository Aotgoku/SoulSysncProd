import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Users, UserCheck, Circle, Clock, MessageSquare, Search, UserPlus, Check, X } from 'lucide-react';

const FriendsPage = ({ friendships, onlineUsers, onSelectPeer, onChatWithFriend, incomingRequests = {}, onAcceptRequest, onRejectRequest, onRemoveFriend }) => {
  const { user } = useAuth();
  const [friendProfiles, setFriendProfiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, online, offline
  const [confirmRemove, setConfirmRemove] = useState(null); // { id, name }

  // Fetch friend profiles from Firebase
  useEffect(() => {
    if (!friendships || Object.keys(friendships).length === 0) {
      setFriendProfiles([]);
      return;
    }

    const friendIds = Object.keys(friendships);
    const unsubscribes = [];

    friendIds.forEach(friendId => {
      const userRef = ref(db, `users/${friendId}`);
      const unsub = onValue(userRef, (snap) => {
        if (snap.exists()) {
          const data = snap.val();
          setFriendProfiles(prev => {
            const filtered = prev.filter(f => f.id !== friendId);
            return [...filtered, {
              id: friendId,
              name: data.name || 'Unknown',
              avatar: data.avatar,
              online: data.online || false,
              lastActive: data.lastActive,
              interests: data.interests || [],
              mood: data.mood || 'Neutral'
            }].sort((a, b) => {
              // Online friends first, then sort by name
              if (a.online && !b.online) return -1;
              if (!a.online && b.online) return 1;
              return a.name.localeCompare(b.name);
            });
          });
        }
      });
      unsubscribes.push(unsub);
    });

    return () => unsubscribes.forEach(unsub => unsub());
  }, [friendships]);

  const getTimeAgo = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const diff = Date.now() - timestamp;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  // Filter and search
  const filteredFriends = friendProfiles.filter(friend => {
    const matchesSearch = friend.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || 
      (filter === 'online' && friend.online) || 
      (filter === 'offline' && !friend.online);
    return matchesSearch && matchesFilter;
  });

  const onlineCount = friendProfiles.filter(f => f.online).length;
  const totalCount = friendProfiles.length;

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in duration-300 bg-transparent">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          Friends
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          {onlineCount} online · {totalCount} total
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search friends..."
            className="w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-slate-800 backdrop-blur-md border border-violet-300/70 dark:border-slate-700 rounded-2xl text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus-visible:border-violet-400 focus-visible:ring-2 focus-visible:ring-violet-300/30 transition-all duration-standard shadow-elevation-1"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'online', 'offline'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
                filter === f
                  ? 'bg-teal-600 text-white shadow-lg'
                  : 'bg-white/60 dark:bg-slate-800 backdrop-blur-lg text-slate-500 dark:text-slate-400 border border-violet-200/70 dark:border-slate-700 hover:border-violet-300/80 shadow-elevation-1'
              }`}
            >
              {f === 'online' && `Online (${onlineCount})`}
              {f === 'offline' && `Offline (${totalCount - onlineCount})`}
              {f === 'all' && `All (${totalCount})`}
            </button>
          ))}
        </div>
      </div>

      {/* Incoming Friend Requests */}
      {Object.keys(incomingRequests).length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 mb-3 flex items-center">
            <UserPlus size={14} className="mr-2" />
            Friend Requests ({Object.keys(incomingRequests).length})
          </h3>
          <div className="space-y-2">
            {Object.entries(incomingRequests).map(([fromId, req]) => (
              <div
                key={fromId}
                className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800 animate-in slide-in-from-top-2"
              >
                <div className="flex items-center space-x-3">
                  {req.fromAvatar ? (
                    <img src={req.fromAvatar} alt={req.fromName} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-700" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-teal-200 dark:bg-teal-800 flex items-center justify-center text-teal-700 dark:text-teal-300 font-bold">
                      {(req.fromName || '?')[0]}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{req.fromName || 'Someone'}</p>
                    <p className="text-xs text-slate-400">wants to be friends</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onAcceptRequest(fromId)}
                    className="p-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                    title="Accept"
                  >
                    <Check size={16} />
                  </button>
                  <button
                    onClick={() => onRejectRequest(fromId)}
                    className="p-2 bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-xl hover:bg-rose-100 hover:text-rose-500 dark:hover:bg-rose-900/30 dark:hover:text-rose-400 transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
                    title="Decline"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Friends List */}
      {filteredFriends.length > 0 ? (
        <div className="space-y-3">
          {filteredFriends.map(friend => (
            <div
              key={friend.id}
              className="flex items-center justify-between p-4 bg-white/60 dark:bg-slate-800 backdrop-blur-lg rounded-2xl border border-violet-200/70 dark:border-slate-700 hover:border-violet-300/80 hover:shadow-elevation-1-hover hover:scale-[1.005] transition-all duration-standard group shadow-elevation-1"
            >
              <div className="flex items-center space-x-4">
                {/* Avatar with status indicator */}
                <div className="relative">
                  {friend.avatar ? (
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-700 shadow-sm"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400 font-bold text-lg">
                      {friend.name[0]}
                    </div>
                  )}
                  {/* Online/Offline dot */}
                  <span className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white dark:border-slate-800 ${
                    friend.online ? 'bg-teal-500' : 'bg-slate-300 dark:bg-slate-600'
                  }`}>
                  </span>
                </div>

                {/* Info */}
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                    {friend.name}
                  </h3>
                  <div className="flex items-center space-x-2 mt-0.5">
                    {friend.online ? (
                      <span className="flex items-center text-xs text-teal-600 dark:text-teal-400 font-semibold">
                        <Circle size={8} className="fill-teal-500 text-teal-500 mr-1" />
                        Online now
                      </span>
                    ) : (
                      <span className="flex items-center text-xs text-slate-400 dark:text-slate-500">
                        <Clock size={12} className="mr-1" />
                        Last seen {getTimeAgo(friend.lastActive)}
                      </span>
                    )}
                  </div>
                  {/* Shared interests */}
                  {friend.interests.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {friend.interests.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full text-[10px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                      {friend.interests.length > 3 && (
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                          +{friend.interests.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => (onChatWithFriend ? onChatWithFriend(friend) : onSelectPeer(friend))}
                  className="flex items-center space-x-2 px-4 py-2.5 bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-xl font-bold text-xs uppercase hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-all"
                >
                  <MessageSquare size={14} />
                  <span>Chat</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmRemove({ id: friend.id, name: friend.name });
                  }}
                  className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                  title="Remove friend"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="bg-slate-100 dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            {totalCount === 0 ? (
              <Users size={36} className="text-slate-400" />
            ) : (
              <UserCheck size={36} className="text-slate-400" />
            )}
          </div>
          <h3 className="text-xl font-bold text-slate-600 dark:text-slate-300 mb-2">
            {totalCount === 0
              ? 'No friends yet'
              : searchQuery
                ? 'No friends match your search'
                : filter === 'online'
                  ? 'No friends are online right now'
                  : 'No offline friends'
            }
          </h3>
          <p className="text-slate-400 dark:text-slate-500 text-sm max-w-sm mx-auto">
            {totalCount === 0
              ? 'Start chatting with peers and send friend requests to build your support network!'
              : 'Try adjusting your search or filter.'
            }
          </p>
        </div>
      )}

      {/* Remove Friend Confirmation Modal */}
      {confirmRemove && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/70 dark:bg-slate-800 backdrop-blur-xl rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-violet-200/70 dark:border-slate-700">
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">
              Remove Friend?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Are you sure you want to remove <strong>{confirmRemove.name}</strong> from your friends list?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  onRemoveFriend(confirmRemove.id);
                  setConfirmRemove(null);
                }}
                className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700"
              >
                Remove
              </button>
              <button
                onClick={() => setConfirmRemove(null)}
                className="flex-1 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-300 dark:hover:bg-slate-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FriendsPage;
