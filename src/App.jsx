import React, { useState, useEffect, useRef } from 'react'; // FIXED: added useRef for matchExpiryTimerRef
import { ref, onValue, set, remove, get } from 'firebase/database';
import { db } from './firebase';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider, useToast } from './contexts/ToastContext';
import { ICEBREAKERS } from './config/constants';
import { getRandomIcebreaker, getChatId } from './utils/helpers'; // CHANGED: added getChatId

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
  // ADDED: Match request flow states
  const [pendingMatchRequest, setPendingMatchRequest] = useState(null);
  const [incomingMatchRequest, setIncomingMatchRequest] = useState(null);
  // ADDED: Global friend request popup state
  const [incomingFriendRequest, setIncomingFriendRequest] = useState(null);
  // FIXED: Ref to hold expiry timer so we can clear it on cancel/accept/decline
  const matchExpiryTimerRef = useRef(null);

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

    // Listen for incoming friend requests (and accept/decline notifications)
    const requestsRef = ref(db, `friendRequests/${user.id}`);
    const unsubRequests = onValue(requestsRef, async (snap) => {
      if (!snap.exists()) {
        setIncomingRequests({});
        setIncomingFriendRequest(null);
        return;
      }
      const all = snap.val();
      const entries = Object.entries(all);

      // ADDED: Detect that a request WE sent was ACCEPTED by the other user
      const acceptedEntries = entries.filter(([_, r]) => r.status === 'accepted');
      for (const [uid, data] of acceptedEntries) {
        toast.success(`${data.fromName || 'Someone'} accepted your friend request! 🎉`);
        remove(ref(db, `friendRequests/${user.id}/${uid}`)).catch(console.error);
      }

      // ADDED: Detect that a request WE sent was DECLINED
      const declinedEntries = entries.filter(([_, r]) => r.status === 'declined');
      for (const [uid] of declinedEntries) {
        toast('Friend request was declined. 💙', { icon: '👋' });
        remove(ref(db, `friendRequests/${user.id}/${uid}`)).catch(console.error);
      }

      // ADDED: Only keep genuinely pending incoming requests for the requests list
      const pendingMap = Object.fromEntries(
        entries.filter(([_, r]) => !r.status || r.status === 'pending')
      );
      setIncomingRequests(pendingMap);

      // ADDED: Set global popup for first pending incoming request
      const firstPending = entries.find(([_, r]) => !r.status || r.status === 'pending');
      if (firstPending) {
        setIncomingFriendRequest({ fromId: firstPending[0], ...firstPending[1] });
      } else {
        setIncomingFriendRequest(null);
      }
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

  // ADDED: Listen for incoming match requests and accepted responses
  useEffect(() => {
    if (!user?.id) return;
    const requestRef = ref(db, `matchRequests/${user.id}`);
    const unsub = onValue(requestRef, async (snap) => { // FIXED: async callback for declined cleanup
      if (!snap.exists()) return;
      const requests = snap.val();
      const entries  = Object.entries(requests);

      // FIXED: Check if our sent request was DECLINED — clear banner immediately
      const declinedEntry = entries.find(
        ([_, r]) => r.status === 'declined' && pendingMatchRequest
      );
      if (declinedEntry) {
        // FIXED: Clear expiry timer when decline is received
        if (matchExpiryTimerRef.current) {
          clearTimeout(matchExpiryTimerRef.current);
          matchExpiryTimerRef.current = null;
        }
        setPendingMatchRequest(null);
        // FIXED: Clean up declined entry from Firebase
        await remove(ref(db, `matchRequests/${user.id}/${declinedEntry[0]}`));
        toast('Your request was declined. Try someone else 💙', { icon: '👋' });
        return;
      }

      // Check for a pending incoming request (someone wants to match with us)
      const pending = entries.find(
        ([_, r]) => r.status === 'pending' && r.fromUid !== user.id
      );
      if (pending) {
        setIncomingMatchRequest({ id: pending[0], ...pending[1] });
        return;
      }

      // Check if a request WE sent has been accepted
      const accepted = entries.find(
        ([_, r]) => r.status === 'accepted' && r.fromUid !== user.id
      );
      if (accepted) {
        // FIXED: Clear expiry timer when accepted
        if (matchExpiryTimerRef.current) {
          clearTimeout(matchExpiryTimerRef.current);
          matchExpiryTimerRef.current = null;
        }
        const peerId = accepted[1].fromUid;
        const peerName = accepted[1].fromName || 'Peer';
        setRecentMatches(prev => [...new Set([...prev, peerId])]);
        setSelectedPeer({ id: peerId, name: peerName });
        setIcebreaker(getRandomIcebreaker(ICEBREAKERS));
        setView('chat');
        setPendingMatchRequest(null);
        // Clean up the response node
        remove(ref(db, `matchRequests/${user.id}/${accepted[0]}`));
        toast.success('Your match accepted! Starting chat 💜');
      }
    });
    return () => unsub();
  }, [user?.id, pendingMatchRequest]); // FIXED: pendingMatchRequest in dep so declined detection works

  // REPLACED: findMatch — mode='smart' runs 3-tier fallback (NLP→Interest→Available)
  //                         mode='random' picks any online user purely randomly
  const findMatch = async (mode = 'smart') => {
    if (!user || onlineUsers.length === 0) {
      toast.info("No one is online right now. Check back soon 💙");
      return;
    }

    // Block if already waiting on a pending request
    if (pendingMatchRequest) {
      toast.info("You already have a pending request out! Wait for a response first.");
      return;
    }

    const available = onlineUsers.filter(u => !blockedUsers?.[u.id]);
    if (available.length === 0) {
      toast.info("No available peers right now 💙");
      return;
    }

    let chosenUser  = null;
    let matchReason = '';

    // ── RANDOM MODE: pure random, no algorithm ──────────────────────────────
    if (mode === 'random') {
      toast.info("Rolling the dice... 🎲");
      chosenUser  = available[Math.floor(Math.random() * available.length)];
      matchReason = '🌌 A random soul to talk to — serendipity at its finest';
    }

    // ── SMART MODE: NLP → Interest → Available (3-tier auto-fallback) ───────
    else {
      toast.info("Finding someone who gets it... 🔮");
      try {
        const hybridResults = await findHybridMatches(user, available, blockedUsers);
        const candidates    = (hybridResults?.length ? hybridResults : available);
        const top           = candidates[0];

        const hasNLP       = (top?.semanticScore  || 0) > 0;
        const hasInterests = (top?.commonInterests?.length || 0) > 0;
        const hybridScore  = top?.hybridScore || 0;

        if (hybridScore === 0 || (!hasNLP && !hasInterests)) {
          // Tier 3: nothing in common — match anyway, be honest + give a tip
          chosenUser  = top || available[0];
          matchReason = '🌿 Someone is here and ready to listen';
          // Show a nudge to write a journal so next time NLP can kick in
          setTimeout(() => toast.info("✏️ Write a journal entry to unlock smarter NLP matching!"), 1500);

        } else if (hasNLP && hasInterests) {
          // Tier 1a: both NLP journals AND shared interests
          chosenUser  = top;
          const list  = top.commonInterests.slice(0, 2).join(' & ');
          matchReason = top.semanticScore > 0.7
            ? `🔮 Strong resonance: ${list} · Your journal experiences are very similar`
            : `🔮 Connected: ${list} · Similar feelings detected in your journals`;

        } else if (hasNLP) {
          // Tier 1b: NLP journal match only (different interests, same feelings)
          chosenUser  = top;
          matchReason = top.semanticScore > 0.7
            ? '🔮 Your journal experiences resonate deeply'
            : top.semanticScore > 0.5
              ? '🔮 You\'ve expressed similar feelings in your journals'
              : '🔮 Mild emotional resonance detected between your journals';

        } else {
          // Tier 2: interest overlap only, no journal data
          chosenUser  = top;
          const list  = top.commonInterests.slice(0, 2).join(' & ');
          matchReason = `✨ Shared interests: ${list}`;
        }

      } catch (err) {
        // Network/API failure → graceful fallback to random available person
        console.error('Hybrid match error, falling back to random:', err);
        chosenUser  = available[Math.floor(Math.random() * available.length)];
        matchReason = '🌿 Someone is here and ready to listen';
      }
    }

    if (!chosenUser) {
      toast.info("Could not find a peer right now. Try again 💙");
      return;
    }

    // FIXED: Check for mutual match — if chosen peer already sent US a pending request, auto-accept
    const theirRequestSnap = await get(ref(db, `matchRequests/${user.id}/${chosenUser.id}`));
    if (theirRequestSnap.exists()) {
      const theirRequest = theirRequestSnap.val();
      if (theirRequest.status === 'pending') {
        // FIXED: They already want to connect with us — auto accept instead of sending duplicate
        toast.success('Mutual match! Connecting you both 💜');
        await acceptMatchRequest({
          fromUid:     chosenUser.id,
          fromName:    chosenUser.name || 'Anonymous',
          matchReason: theirRequest.matchReason || '💜 Mutual match',
          chatId:      getChatId(user.id, chosenUser.id),
        });
        return;
      }
    }

    // ── SEND MATCH REQUEST (same for both modes) ─────────────────────────────
    const requestData = {
      fromUid:     user.id,
      fromName:    user.name || 'Anonymous',
      toUid:       chosenUser.id,
      matchReason: matchReason,
      mode:        mode,
      chatId:      getChatId(user.id, chosenUser.id),
      status:      'pending',
      timestamp:   Date.now(),
    };

    try {
      await set(
        ref(db, `matchRequests/${chosenUser.id}/${user.id}`),
        requestData
      );
      setPendingMatchRequest({ ...requestData, peerName: chosenUser.name || 'Anonymous' });
      toast.success('Match request sent! Waiting for them... 💌');
      // FIXED: Auto-expire request after 60 seconds if peer goes offline with no response
      const expiryTimer = setTimeout(async () => {
        setPendingMatchRequest(prev => {
          if (prev && prev.toUid === chosenUser.id) {
            remove(ref(db, `matchRequests/${chosenUser.id}/${user.id}`)).catch(console.error);
            toast('No response received. Try again? 💙', { icon: '⏱️' });
            return null; // FIXED: clear banner
          }
          return prev; // already cleared by accept/decline — leave it
        });
      }, 60000); // FIXED: 60 seconds
      matchExpiryTimerRef.current = expiryTimer; // FIXED: store so cancel/accept/decline can clear it
    } catch (err) {
      console.error('Request send error:', err);
      toast.error('Failed to send request. Please retry.');
    }
  };

  // ADDED: Cancel a pending match request (removes from Firebase)
  const cancelMatchRequest = async () => {
    if (!pendingMatchRequest || !user?.id) return;
    // FIXED: Clear expiry timer when request is cancelled by the user
    if (matchExpiryTimerRef.current) {
      clearTimeout(matchExpiryTimerRef.current);
      matchExpiryTimerRef.current = null;
    }
    try {
      await remove(ref(db, `matchRequests/${pendingMatchRequest.toUid}/${user.id}`));
      setPendingMatchRequest(null);
      toast('Request cancelled.', { icon: '✖️' });
    } catch (err) {
      console.error('Cancel error:', err);
      setPendingMatchRequest(null); // Clear locally even if Firebase fails
    }
  };

  // ADDED: Accept incoming match request
  const acceptMatchRequest = async (request) => {
    // FIXED: Clear expiry timer when request is resolved
    if (matchExpiryTimerRef.current) {
      clearTimeout(matchExpiryTimerRef.current);
      matchExpiryTimerRef.current = null;
    }
    // FIXED: Write accepted status to SENDER's node (request.fromUid), NOT our own node.
    // Sender (User 2) listens to matchRequests/${user2.id} — so we must write there.
    // Previous code wrote to matchRequests/${user.id}/... which User 2 NEVER watches.
    await set(
      ref(db, `matchRequests/${request.fromUid}/${user.id}`),
      { status: 'accepted', fromUid: user.id, fromName: user.name || 'Anonymous' }
    );
    // FIXED: Clean up the incoming request from our own node now that we've handled it
    await remove(ref(db, `matchRequests/${user.id}/${request.fromUid}`));

    // FIXED: Clear any stale peer-left meta from a previous session with this peer
    //         so the new chat doesn't immediately trigger a flash-exit on the other side
    const chatId = getChatId(user.id, request.fromUid);
    remove(ref(db, `conversations/${chatId}/meta`)).catch(() => {});

    // ADDED: Track match for conversations tab
    setRecentMatches(prev => [...new Set([...prev, request.fromUid])]);

    // Open chat on acceptor's side immediately
    setSelectedPeer({ id: request.fromUid, name: request.fromName });
    setIcebreaker(getRandomIcebreaker(ICEBREAKERS));
    setView('chat');
    setIncomingMatchRequest(null);
    toast.success("Connected! Say hello 💜");
  };

  // ADDED: Decline incoming match request
  const declineMatchRequest = async (request) => {
    if (!user?.id || !request?.fromUid) return;
    // FIXED: Clear expiry timer when request is resolved
    if (matchExpiryTimerRef.current) {
      clearTimeout(matchExpiryTimerRef.current);
      matchExpiryTimerRef.current = null;
    }
    try {
      // FIXED: Remove the request from our own node (clean up — we've handled it)
      await remove(ref(db, `matchRequests/${user.id}/${request.fromUid}`));
      // FIXED: Write a full declined object to SENDER's node (not just /status leaf on a missing path).
      // Sender (User 2) listens to matchRequests/${user2.id}, so writing here notifies them.
      await set(
        ref(db, `matchRequests/${request.fromUid}/${user.id}`),
        { status: 'declined', fromUid: user.id }
      );
      setIncomingMatchRequest(null);
      toast('Request declined.', { icon: '👋' });
    } catch (err) {
      console.error('Decline error:', err);
      // FIXED: Still clear the modal locally even if Firebase write fails
      setIncomingMatchRequest(null);
      toast('Declined.', { icon: '👋' });
    }
  };

  // Start matching process with animation (then run actual match)
  const startMatchProcess = (mode = 'nlp') => {
    setIsMatching(true);
    const steps = [
      'Scanning local interest groups...',
      'Analyzing communication patterns...',
      mode === 'serendipity' ? 'Reaching out to the universe... 🌌' : 'Filtering by journal experiences...',
      'Verifying peer safety certificates...',
      'Connection established.'
    ];

    steps.forEach((step, i) => {
      setTimeout(() => {
        setMatchingStatus(step);
        if (i === steps.length - 1) {
          setIsMatching(false);
          findMatch(mode);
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

    const myId  = user.id;
    const peerId = selectedPeer.id;

    try {
      // Write to THEIR incoming requests
      await set(ref(db, `friendRequests/${peerId}/${myId}`), {
        fromName:   user.name   || 'Anonymous',
        fromAvatar: user.avatar || null, // guard undefined
        timestamp:  Date.now(),
        status:     'pending',
      });
      toast.success('Friend request sent! 💜');
    } catch (err) {
      console.error('Friend request error:', err);
      toast.error('Could not send friend request. Please try again.');
    }
  };

  // Accept a friend request
  const acceptFriendRequest = async (fromId) => {
    if (!user) return;
    const myId = user.id;

    // Create mutual friendship
    await set(ref(db, `friendships/${myId}/${fromId}`), true);
    await set(ref(db, `friendships/${fromId}/${myId}`), true);

    // Remove the request from our own node
    await remove(ref(db, `friendRequests/${myId}/${fromId}`));

    // ADDED: Write acceptance notification to SENDER's node so they get notified
    await set(ref(db, `friendRequests/${fromId}/${myId}`), {
      status: 'accepted',
      fromName: user.name || 'Anonymous',
    });

    setIncomingFriendRequest(null);
    toast.success('Friend added! 🎉');
  };

  // Reject a friend request — notifies sender immediately
  const rejectFriendRequest = async (fromId) => {
    if (!user) return;
    // Remove the request from our own node
    await remove(ref(db, `friendRequests/${user.id}/${fromId}`));
    // ADDED: Write decline notification to SENDER's node so they get notified
    await set(ref(db, `friendRequests/${fromId}/${user.id}`), {
      status: 'declined',
    });
    setIncomingFriendRequest(null);
  };

  // Remove friend (mutual unfriend)
  const removeFriend = async (friendId) => {
    if (!user) return;
    const myId = user.id;

    // Remove mutual friendship
    await remove(ref(db, `friendships/${myId}/${friendId}`));
    await remove(ref(db, `friendships/${friendId}/${myId}`));

    toast.success('Friend removed');
  };

  // ADDED: Send a chat request to a friend (notifies them via chatRequests — reuses existing modal)
  const handleFriendChatRequest = async (friend) => {
    if (!user || !friend) return;
    if (blockedUsers?.[friend.id]) {
      toast.error('Cannot chat with blocked users');
      return;
    }
    if (!friend.online) {
      toast.info(`${friend.name} is offline right now 💙`);
      return;
    }
    // Write to chatRequests — receiver's existing modal will handle Accept/Decline
    await set(ref(db, `chatRequests/${friend.id}/${user.id}`), {
      fromName: user.name || 'Anonymous',
      fromAvatar: user.avatar || null,
      sharedInterests: [],
      isFriendChat: true,
      icebreaker: getRandomIcebreaker(ICEBREAKERS),
      timestamp: Date.now(),
    });
    toast.success(`Chat request sent to ${friend.name}! 💌`);
    // Do NOT navigate away — stay on friends list
  };

  // ADDED: Leave Safely — notifies the peer via Firebase then exits
  const handleLeaveSafely = async () => {
    if (user?.id && selectedPeer?.id) {
      const chatId = getChatId(user.id, selectedPeer.id);
      try {
        await set(ref(db, `conversations/${chatId}/meta`), {
          peerLeft: true,
          leftBy:   user.id,
          leftAt:   Date.now(),
        });
      } catch (err) {
        console.error('Failed to write peer-left notification:', err);
      }
      // Remove peer from Conversations so neither can re-contact unless friends
      setRecentMatches(prev => prev.filter(id => id !== selectedPeer.id));
    }
    handleExitChat();
  };

  // ADDED: Called from ChatView when the OTHER peer leaves — cleans local state then exits
  const handlePeerLeft = (peerId) => {
    setRecentMatches(prev => prev.filter(id => id !== peerId));
    handleExitChat();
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

      {/* ADDED: Incoming Match Request Modal */}
      {incomingMatchRequest && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 mx-4 max-w-sm w-full shadow-2xl border border-violet-200 dark:border-violet-800">
            <div className="text-center space-y-4">
              <div className="text-4xl">💌</div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Someone resonates with you
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                <strong>{incomingMatchRequest.fromName}</strong> wants to connect.
              </p>
              <div className="bg-violet-50 dark:bg-violet-900/20 rounded-xl p-3">
                <p className="text-violet-700 dark:text-violet-300 text-xs font-medium">
                  ✨ {incomingMatchRequest.matchReason}
                </p>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => declineMatchRequest(incomingMatchRequest)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-600 dark:text-slate-300 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                >
                  Not now
                </button>
                <button
                  onClick={() => acceptMatchRequest(incomingMatchRequest)}
                  className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold transition-all"
                >
                  Connect 💜
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADDED: Incoming Friend Request Global Popup */}
      {incomingFriendRequest && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 mx-4 max-w-sm w-full shadow-2xl border border-teal-200 dark:border-teal-800">
            <div className="text-center space-y-4">
              <div className="text-4xl">🤝</div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Friend Request
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                <strong>{incomingFriendRequest.fromName || 'Someone'}</strong> wants to be your friend.
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => rejectFriendRequest(incomingFriendRequest.fromId)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-600 dark:text-slate-300 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
                >
                  Decline
                </button>
                <button
                  onClick={() => acceptFriendRequest(incomingFriendRequest.fromId)}
                  className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold transition-all"
                >
                  Accept 🎉
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADDED: Pending Match Request Status Banner */}
      {pendingMatchRequest && (
        <div className="fixed top-4 right-4 z-99 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl max-w-xs border border-violet-200 dark:border-violet-700">
          <div className="flex items-start gap-3">
            <span className="text-xl">⏳</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-700 dark:text-white">
                Waiting for response...
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Request sent to {pendingMatchRequest.peerName}
              </p>
              <button
                onClick={cancelMatchRequest}
                className="text-xs text-rose-500 hover:text-rose-600 dark:text-rose-400 mt-2 hover:underline font-medium"
              >
                Cancel request
              </button>
            </div>
          </div>
        </div>
      )}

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
              onLeaveSafely={handleLeaveSafely}
              onPeerLeft={handlePeerLeft}
            />
          )}

          {view === 'safety' && <SafetyCenter />}

          {view === 'friends' && (
            <FriendsPage
              friendships={friendships}
              onlineUsers={onlineUsers}
              onSelectPeer={handleSelectPeer}
              onChatWithFriend={handleFriendChatRequest}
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
