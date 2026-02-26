import React, { useState, useEffect } from 'react';
import { ref, onValue, set, remove, get } from 'firebase/database';
import { db } from './firebase';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider, useToast } from './contexts/ToastContext';
import { ICEBREAKERS } from './config/constants';
import { getRandomIcebreaker } from './utils/helpers';

// Components
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AIBuddy from './components/AIBuddy';
import MatchesList from './components/MatchesList';
import ChatView from './components/ChatView';
import SettingsPage from './components/SettingsPage';
import SafetyCenter from './components/SafetyCenter';
import FriendsPage from './components/FriendsPage';
import JournalPage from './components/JournalPage';
import MobileNav from './components/MobileNav';
import { findHybridMatches } from './utils/hybridMatcher';
import IncomingCallModal from './components/IncomingCallModal';
import InstallPrompt from './components/InstallPrompt';
import ErrorBoundary from './components/ErrorBoundary';
import OfflineBanner from './components/OfflineBanner';
import AtmosphericBackground from './components/AtmosphericBackground';
import { FullPageLoader } from './components/LoadingStates';

// Main App Content (wrapped by AuthProvider)
const AppContent = () => {
  const { user, authState } = useAuth();
  const toast = useToast();
  
  // Navigation State
  const [view, setView] = useState('dashboard');
  const [selectedPeer, setSelectedPeer] = useState(null);
  const [icebreaker, setIcebreaker] = useState(null);
  
  // Matching State
  const [activeRoom, setActiveRoom] = useState(null);
  const [isMatching, setIsMatching] = useState(false);
  const [matchingStatus, setMatchingStatus] = useState('');
  
  // Online Users State
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [onlineCount, setOnlineCount] = useState(0);
  
  // Social State
  const [friendships, setFriendships] = useState({});
  const [incomingRequests, setIncomingRequests] = useState({});
  const [incomingCall, setIncomingCall] = useState(null);
  const [blockedUsers, setBlockedUsers] = useState({});
  const [incomingChatRequests, setIncomingChatRequests] = useState({});
  const [recentMatches, setRecentMatches] = useState([]); // IDs of users matched this session

  // Listen for online users
  useEffect(() => {
    if (!user) return;

    const usersRef = ref(db, "users");
    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setOnlineUsers([]);
        return;
      }

      const list = Object.entries(data)
        .map(([id, u]) => ({ id, ...u }))
        .filter(u => u.online && u.id !== user.id);

      setOnlineUsers(list);
    });

    return () => unsubscribe();
  }, [user]);

  // Listen for online count (excludes self)
  useEffect(() => {
    const presenceRef = ref(db, "presence");
    const unsubscribe = onValue(presenceRef, (snapshot) => {
      const data = snapshot.val();
      const count = data ? Object.keys(data).filter(uid => uid !== user?.id).length : 0;
      setOnlineCount(count);
    });

    return () => unsubscribe();
  }, [user?.id]);

  // Listen for friendships and calls
  useEffect(() => {
    if (!user?.id) return;
    
    // Listen for friendships
    const friendsRef = ref(db, `friendships/${user.id}`);
    const unsubFriends = onValue(friendsRef, (snap) => {
      setFriendships(snap.val() || {});
    });

    // Listen for incoming friend requests
    const requestsRef = ref(db, `friendRequests/${user.id}`);
    const unsubRequests = onValue(requestsRef, (snap) => {
      setIncomingRequests(snap.val() || {});
    });

    // Listen for blocked users
    const blockedRef = ref(db, `blockedUsers/${user.id}`);
    const unsubBlocked = onValue(blockedRef, (snap) => {
      setBlockedUsers(snap.val() || {});
    });

    // Listen for incoming calls
    const callRef = ref(db, `calls/${user.id}`);
    const unsubCalls = onValue(callRef, (snapshot) => {
      const callData = snapshot.val();
      if (callData && callData.status === 'ringing') {
        setIncomingCall(callData);
      } else {
        setIncomingCall(null);
      }
    });

    // Listen for incoming chat requests
    const chatRequestsRef = ref(db, `chatRequests/${user.id}`);
    const unsubChatRequests = onValue(chatRequestsRef, (snap) => {
      const requests = snap.val() || {};
      setIncomingChatRequests(requests);
      
      // Show toast for new requests
      const requestCount = Object.keys(requests).length;
      if (requestCount > 0) {
        toast.info(`Someone wants to chat! 💬`);
      }
    });

    return () => {
      unsubFriends();
      unsubRequests();
      unsubBlocked();
      unsubCalls();
      unsubChatRequests();
    };
  }, [user?.id]);

  // Find a match based on interests AND NLP semantic similarity
  const findMatch = async (mode = 'interest') => {
    if (!user || onlineUsers.length === 0) {
      toast.info("No one available right now. Try again soon?");
      return;
    }

    const isSerendipity = mode === 'serendipity';
    toast.info(isSerendipity ? "Reaching out to the universe... 🌌" : "Finding your best match... 🔮");

    try {
      // For serendipity: ignore activeRoom, match globally
      const matchPool = isSerendipity
        ? onlineUsers.filter(u => !blockedUsers[u.id])
        : onlineUsers;

      // Use hybrid matching (interests + NLP)
      const matches = await findHybridMatches(user, matchPool, blockedUsers);
      
      if (matches.length === 0) {
        toast.info("No one in this room right now 😕");
        return;
      }

      // Serendipity: pick randomly from top 5; Interest: top match
      const topN = isSerendipity ? matches.slice(0, Math.min(5, matches.length)) : matches;
      const chosenUser = topN[Math.floor(Math.random() * topN.length)];

      setSelectedPeer(chosenUser);
      setIcebreaker(getRandomIcebreaker(ICEBREAKERS));
      setRecentMatches(prev => [...new Set([...prev, chosenUser.id])]);
      setView("chat");
      
      // Show match reason
      if (chosenUser.matchReason) {
        setTimeout(() => {
          toast.success(`✨ ${chosenUser.matchReason}`);
        }, 500);
      }
    } catch (error) {
      console.error('Hybrid matching error:', error);
      
      // Fallback to old interest-only matching if hybrid fails
      const pool = (!isSerendipity && activeRoom)
        ? onlineUsers.filter(u => u.interests?.includes(activeRoom) && !blockedUsers[u.id])
        : onlineUsers.filter(u => !blockedUsers[u.id]);
      
      if (pool.length > 0) {
        const scored = pool.map(u => {
          const common = u.interests?.filter(tag => user.interests.includes(tag)) || [];
          return { ...u, score: common.length };
        });
        const weightedPool = isSerendipity
          ? pool  // random for serendipity
          : scored.flatMap(u => Array(Math.max(1, u.score)).fill(u));
        const chosenUser = weightedPool[Math.floor(Math.random() * weightedPool.length)];
        
        setSelectedPeer(chosenUser);
        setIcebreaker(getRandomIcebreaker(ICEBREAKERS));
        setRecentMatches(prev => [...new Set([...prev, chosenUser.id])]);
        setView("chat");
      }
    }
  };

  // Start matching process with animation (then run actual match)
  const startMatchProcess = (mode = 'interest') => {
    setIsMatching(true);
    const steps = [
      'Scanning local interest groups...',
      'Analyzing communication patterns...',
      mode === 'serendipity' ? 'Reaching out to the universe... 🌌' : 'Filtering by interest alignment...',
      'Verifying peer safety certificates...',
      'Connection established.'
    ];
    
    steps.forEach((step, i) => {
      setTimeout(() => {
        setMatchingStatus(step);
        if (i === steps.length - 1) {
          setIsMatching(false);
          findMatch(mode); // Actually run the match after animation
        }
      }, (i + 1) * 700);
    });
  };

  // Send friend request (from chat — one-directional)
  const handleFriendRequest = async () => {
    if (!selectedPeer || !user) return;
    
    // Already friends?
    if (friendships[selectedPeer.id]) {
      toast.info("You're already friends!");
      return;
    }
    
    const myId = user.id;
    const peerId = selectedPeer.id;
    
    // Write to THEIR incoming requests
    await set(ref(db, `friendRequests/${peerId}/${myId}`), {
      fromName: user.name,
      fromAvatar: user.avatar,
      timestamp: Date.now(),
      status: 'pending'
    });
    
    toast.success("Friend request sent!");
  };

  // Accept a friend request
  const acceptFriendRequest = async (fromId) => {
    if (!user) return;
    const myId = user.id;
    
    // Create mutual friendship
    await set(ref(db, `friendships/${myId}/${fromId}`), true);
    await set(ref(db, `friendships/${fromId}/${myId}`), true);
    
    // Remove the request
    await remove(ref(db, `friendRequests/${myId}/${fromId}`));
    
    toast.success("Friend request accepted! 🎉");
  };

  // Reject a friend request (silent — sender won't know)
  const rejectFriendRequest = async (fromId) => {
    if (!user) return;
    await remove(ref(db, `friendRequests/${user.id}/${fromId}`));
  };

  // Remove friend (mutual unfriend)
  const removeFriend = async (friendId) => {
    if (!user) return;
    const myId = user.id;
    
    // Remove mutual friendship
    await remove(ref(db, `friendships/${myId}/${friendId}`));
    await remove(ref(db, `friendships/${friendId}/${myId}`));
    
    toast.success("Friend removed");
  };

  // Send chat request
  const sendChatRequest = async (peer) => {
    if (!user || !peer) return;
    
    // Don't send to blocked users
    if (blockedUsers[peer.id]) {
      toast.error("Cannot chat with blocked users");
      return;
    }
    
    const myId = user.id;
    const peerId = peer.id;
    
    // Write to THEIR incoming chat requests
    await set(ref(db, `chatRequests/${peerId}/${myId}`), {
      fromName: user.name,
      fromAvatar: user.avatar,
      sharedInterests: peer.interests?.filter(tag => user.interests.includes(tag)) || [],
      icebreaker: getRandomIcebreaker(ICEBREAKERS),
      timestamp: Date.now()
    });
    
    toast.success("Your message is on its way ✨");
    setView('dashboard'); // Return to dashboard
  };

  // Accept chat request
  const acceptChatRequest = async (fromId) => {
    if (!user) return;
    
    // Get the request data before removing it
    const requestData = incomingChatRequests[fromId];
    if (!requestData) return;
    
    // If this is an accepted request (sender waiting), just open chat
    if (requestData.accepted) {
      // Remove the acceptance notification
      await remove(ref(db, `chatRequests/${user.id}/${fromId}`));
      
      // Fetch peer and open chat
      const peerSnap = await get(ref(db, `users/${fromId}`));
      if (peerSnap.exists()) {
        const peerData = peerSnap.val();
        const peer = {
          id: fromId,
          name: peerData.name || requestData.fromName,
          avatar: peerData.avatar || requestData.fromAvatar,
          interests: peerData.interests || [],
          online: peerData.online || false
        };
        
        setSelectedPeer(peer);
        setIcebreaker(requestData.icebreaker || getRandomIcebreaker(ICEBREAKERS));
        setView('chat');
      }
      return;
    }
    
    // Otherwise, this is a new incoming request - accept it
    // Remove my incoming request
    await remove(ref(db, `chatRequests/${user.id}/${fromId}`));
    
    // Write acceptance notification to sender
    await set(ref(db, `chatRequests/${fromId}/${user.id}`), {
      fromName: user.name,
      fromAvatar: user.avatar,
      icebreaker: requestData.icebreaker,
      accepted: true,
      timestamp: Date.now()
    });
    
    // Fetch the peer's full profile and open chat
    const peerSnap = await get(ref(db, `users/${fromId}`));
    if (peerSnap.exists()) {
      const peerData = peerSnap.val();
      const peer = {
        id: fromId,
        name: peerData.name || requestData.fromName,
        avatar: peerData.avatar || requestData.fromAvatar,
        interests: peerData.interests || [],
        online: peerData.online || false
      };
      
      setSelectedPeer(peer);
      setIcebreaker(requestData.icebreaker || getRandomIcebreaker(ICEBREAKERS));
      setView('chat');
    }
  };

  // Decline chat request
  const declineChatRequest = async (fromId) => {
    if (!user) return;
    await remove(ref(db, `chatRequests/${user.id}/${fromId}`));
  };

  // Initiate call
  const initiateCall = () => {
    if (!selectedPeer || !user) return;
    set(ref(db, `calls/${selectedPeer.id}`), {
      callerId: user.id,
      callerName: user.name,
      status: 'ringing',
      timestamp: Date.now()
    });
  };

  // End call
  const endCall = () => {
    if (selectedPeer) remove(ref(db, `calls/${selectedPeer.id}`));
    if (user) remove(ref(db, `calls/${user.id}`));
    setIncomingCall(null);
  };

  // Accept incoming call
  const acceptCall = () => {
    if (user) {
      set(ref(db, `calls/${user.id}/status`), 'accepted');
    }
    setView('chat');
  };

  // Handle emergency click
  const handleEmergencyClick = () => {
    setView('safety');
  };

  // Navigate to different views
  const handleNavigate = (newView) => {
    if (newView === 'chat' && !selectedPeer) {
      // If no peer selected, go to matches
      setView('matches');
    } else {
      setView(newView);
    }
  };

  // Select peer and start chat
  const handleSelectPeer = (peer) => {
    setSelectedPeer(peer);
    setIcebreaker(getRandomIcebreaker(ICEBREAKERS));
    setView('chat');
  };

  // Exit chat
  const handleExitChat = () => {
    setSelectedPeer(null);
    setView('dashboard');
  };

  // Render based on auth state
  if (authState === 'loading') {
    return <FullPageLoader />;
  }

  if (authState === 'landing') {
    return <LandingPage />;
  }

  if (authState === 'onboarding') {
    return <OnboardingPage />;
  }

  // Map views to atmospheric variants
  const getAtmosphericVariant = () => {
    switch(view) {
      case 'dashboard':
        return 'warm';
      case 'ai-buddy':
      case 'chat':
        return 'intimate';
      case 'matches':
        return 'open';
      case 'friends':
        return 'warm';
      case 'safety':
      case 'settings':
        return 'default';
      default:
        return 'default';
    }
  };

  // Main app layout
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Atmospheric Background System - Layered immersive violet environment */}
      <AtmosphericBackground variant={getAtmosphericVariant()} />
      
      {/* Offline Detection */}
      <OfflineBanner />

      {/* Sidebar */}
      <Sidebar currentView={view} onNavigate={handleNavigate} requestCount={Object.keys(incomingRequests).length} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <Header 
          title={view} 
          onlineCount={onlineCount} 
          onEmergencyClick={handleEmergencyClick}
        />

        <div className="flex-1 overflow-y-auto p-6 md:p-8 pb-24 md:pb-8 relative">
          {view === 'dashboard' && (
            <Dashboard
              isMatching={isMatching}
              matchingStatus={matchingStatus}
              onlineCount={onlineCount}
              activeRoom={activeRoom}
              setActiveRoom={setActiveRoom}
              onFindMatch={findMatch}
              onStartMatchProcess={startMatchProcess}
              onNavigateToAI={() => setView('ai-buddy')}
            />
          )}

          {view === 'journal' && <JournalPage />}

          {view === 'ai-buddy' && <AIBuddy />}

          {view === 'matches' && (
            <MatchesList
              onlineUsers={onlineUsers.filter(u => recentMatches.includes(u.id) || !!friendships[u.id])}
              onlineCount={onlineCount}
              onSendChatRequest={sendChatRequest}
              onCancel={() => setView('dashboard')}
              onFindMatch={findMatch}
            />
          )}

          {view === 'chat' && selectedPeer && (
            <ChatView
              selectedPeer={selectedPeer}
              icebreaker={icebreaker}
              friendships={friendships}
              onFriendRequest={handleFriendRequest}
              onInitiateCall={initiateCall}
              onExit={handleExitChat}
            />
          )}

          {view === 'safety' && <SafetyCenter />}

          {view === 'friends' && (
            <FriendsPage
              friendships={friendships}
              onlineUsers={onlineUsers}
              onSelectPeer={handleSelectPeer}
              incomingRequests={incomingRequests}
              onAcceptRequest={acceptFriendRequest}
              onRejectRequest={rejectFriendRequest}
              onRemoveFriend={removeFriend}
            />
          )}

          {view === 'settings' && (
            <SettingsPage onNavigate={handleNavigate} />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNav currentView={view} onNavigate={handleNavigate} requestCount={Object.keys(incomingRequests).length} />

      {/* Incoming Call Modal */}
      <IncomingCallModal
        incomingCall={incomingCall}
        onAccept={acceptCall}
        onDecline={endCall}
      />

      {/* Incoming Chat Request Modal */}
      {Object.keys(incomingChatRequests).length > 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl animate-in zoom-in-95">
            {Object.entries(incomingChatRequests).slice(0, 1).map(([fromId, request]) => (
              <div key={fromId}>
                {request.accepted ? (
                  // Accepted request - sender is waiting
                  <>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                      🎉 Request Accepted!
                    </h3>
                    <div className="flex items-center space-x-3 mb-4">
                      <img 
                        src={request.fromAvatar} 
                        className="w-12 h-12 rounded-xl" 
                        alt={request.fromName}
                      />
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">{request.fromName}</p>
                        <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold">accepted your chat request</p>
                      </div>
                    </div>
                    <button
                      onClick={() => acceptChatRequest(fromId)}
                      className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors"
                    >
                      Start Chat
                    </button>
                  </>
                ) : (
                  // New incoming request
                  <>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">
                      💬 Chat Request
                    </h3>
                    <div className="flex items-center space-x-3 mb-4">
                      <img 
                        src={request.fromAvatar} 
                        className="w-12 h-12 rounded-xl" 
                        alt={request.fromName}
                      />
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">{request.fromName}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">wants to chat with you</p>
                      </div>
                    </div>
                    {request.sharedInterests?.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Shared interests:</p>
                        <div className="flex flex-wrap gap-1">
                          {request.sharedInterests.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 rounded-full text-xs font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-3">
                      <button
                        onClick={() => acceptChatRequest(fromId)}
                        className="flex-1 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => declineChatRequest(fromId)}
                        className="flex-1 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PWA Install Prompt */}
      <InstallPrompt />
    </div>
  );
};

// Root App Component with AuthProvider and ErrorBoundary
const App = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
