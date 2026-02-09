import React, { useState, useEffect } from 'react';
import { ref, onValue, set, remove } from 'firebase/database';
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
import MobileNav from './components/MobileNav';
import IncomingCallModal from './components/IncomingCallModal';
import InstallPrompt from './components/InstallPrompt';
import ErrorBoundary from './components/ErrorBoundary';
import OfflineBanner from './components/OfflineBanner';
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

  // Listen for online count
  useEffect(() => {
    const presenceRef = ref(db, "presence");
    const unsubscribe = onValue(presenceRef, (snapshot) => {
      const data = snapshot.val();
      setOnlineCount(data ? Object.keys(data).length : 0);
    });

    return () => unsubscribe();
  }, []);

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

    return () => {
      unsubFriends();
      unsubRequests();
      unsubBlocked();
      unsubCalls();
    };
  }, [user?.id]);

  // Find a match based on interests
  const findMatch = () => {
    if (!user || onlineUsers.length === 0) {
      toast.info("No one is online right now 😕");
      return;
    }

    const pool = activeRoom
      ? onlineUsers.filter(u => u.interests?.includes(activeRoom) && !blockedUsers[u.id])
      : onlineUsers.filter(u => !blockedUsers[u.id]);

    if (pool.length === 0) {
      toast.info("No one in this room right now 😕");
      return;
    }

    // Score users by shared interests
    const scored = pool.map(u => {
      const common = u.interests?.filter(tag => user.interests.includes(tag)) || [];
      return { ...u, score: common.length };
    });

    // Weight pool - users with more shared interests appear more often
    const weightedPool = scored.flatMap(u => Array(Math.max(1, u.score)).fill(u));
    const chosenUser = weightedPool[Math.floor(Math.random() * weightedPool.length)];

    setSelectedPeer(chosenUser);
    setIcebreaker(getRandomIcebreaker(ICEBREAKERS));
    setView("chat");
  };

  // Start matching process with animation
  const startMatchProcess = (mode = 'interest') => {
    setIsMatching(true);
    const steps = [
      'Scanning local interest groups...',
      'Analyzing communication patterns...',
      mode === 'serendipity' ? 'Searching for global serendipity...' : 'Filtering by interest alignment...',
      'Verifying peer safety certificates...',
      'Connection established.'
    ];
    
    steps.forEach((step, i) => {
      setTimeout(() => {
        setMatchingStatus(step);
        if (i === steps.length - 1) {
          setIsMatching(false);
          setView('matches');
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

  // Main app layout
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 overflow-hidden">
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

        <div className="flex-1 overflow-y-auto p-6 md:p-8 pb-24 md:pb-8 dark:bg-slate-900">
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

          {view === 'ai-buddy' && <AIBuddy />}

          {view === 'matches' && (
            <MatchesList
              onlineUsers={onlineUsers}
              onlineCount={onlineCount}
              onSelectPeer={handleSelectPeer}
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
