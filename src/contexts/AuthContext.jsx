import React, { createContext, useContext, useState, useEffect } from 'react';
import { ref, onValue, onDisconnect, set, remove, get } from 'firebase/database';
import { signInWithPopup, signInAnonymously, onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { auth, provider, db } from '../firebase';
import { AVATARS } from '../config/constants';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Save user profile to Firebase
const saveUserProfile = async (userData) => {
  await set(ref(db, `users/${userData.id}`), {
    name: userData.name,
    avatar: userData.avatar,
    interests: userData.interests || [],
    online: true,
    lastActive: Date.now(),
    isGuest: userData.isGuest || false,
  });
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authState, setAuthState] = useState('loading'); // loading, landing, onboarding, main
  const [googleLoading, setGoogleLoading] = useState(false);
  const [anonymousLoading, setAnonymousLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔥 FIX: Restore session on page refresh using onAuthStateChanged
  useEffect(() => {
    // Safety timeout — if auth takes too long, show landing page
    const timeout = setTimeout(() => {
      setAuthState(prev => prev === 'loading' ? 'landing' : prev);
    }, 4000);

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      clearTimeout(timeout);
      if (fbUser) {
        // User is signed in — restore from Firebase
        try {
          const userSnap = await get(ref(db, `users/${fbUser.uid}`));
          if (userSnap.exists()) {
            const data = userSnap.val();
            const restoredUser = {
              id: fbUser.uid,
              name: data.name || fbUser.displayName || "User",
              email: fbUser.email || null,
              avatar: data.avatar || fbUser.photoURL || AVATARS[0],
              gender: data.gender || 'Not Specified',
              background: data.background || '',
              interests: data.interests || [],
              isGuest: fbUser.isAnonymous,
              mood: data.mood || 'Neutral'
            };
            setUser(restoredUser);
            
            // If no interests picked yet → send to onboarding
            if (!data.interests || data.interests.length === 0) {
              setAuthState('onboarding');
            } else {
              await saveUserProfile(restoredUser);
              setAuthState('main');
            }
          } else {
            // User exists in Auth but not in DB (fresh Google user)
            // IMPORTANT: Override Google photo with anonymous avatar for privacy
            const randomAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
            const newUser = {
              id: fbUser.uid,
              name: fbUser.displayName || "User",
              email: fbUser.email,
              avatar: randomAvatar,
              gender: 'Not Specified',
              background: '',
              interests: [],
              isGuest: fbUser.isAnonymous,
              mood: 'Neutral'
            };
            setUser(newUser);
            await saveUserProfile(newUser);
            setAuthState('onboarding'); // 🔥 FIX: Google users also get onboarding
          }
        } catch (err) {
          console.error("Session restore error:", err);
          setAuthState('landing');
        }
      } else {
        // No user signed in
        setUser(null);
        setAuthState('landing');
      }
    });

    return () => {
      clearTimeout(timeout);
      unsubscribe();
    };
  }, []);

  // Handle Google Login
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, provider);
      // onAuthStateChanged will handle the rest
    } catch (err) {
      console.error("Google Sign-In Error:", err);
      setError("Google sign-in failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  // Handle Guest Login
  const handleGuestLogin = async () => {
    setAnonymousLoading(true);
    setError(null);
    try {
      const result = await signInAnonymously(auth);
      // onAuthStateChanged will handle the rest
    } catch (err) {
      console.error("Guest login failed:", err);
      setError("Guest login failed. Please try again.");
    } finally {
      setAnonymousLoading(false);
    }
  };

  // Update user profile
  const updateProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  // Complete onboarding
  const completeOnboarding = async () => {
    if (user) {
      await saveUserProfile(user);
      setAuthState('main');
    }
  };

  // 🔥 FIX: Sign out properly — clean Firebase + call Firebase signOut
  const signOut = async () => {
    try {
      if (user?.id) {
        // Clean up presence and online status
        await set(ref(db, `users/${user.id}/online`), false);
        await set(ref(db, `users/${user.id}/lastActive`), Date.now());
        await remove(ref(db, `presence/${user.id}`));
      }
      await firebaseSignOut(auth);
      // onAuthStateChanged will handle setting user=null and authState='landing'
    } catch (err) {
      console.error("Sign out error:", err);
      // Force cleanup even if Firebase fails
      setUser(null);
      setAuthState('landing');
    }
  };

  // Handle presence tracking
  useEffect(() => {
    if (!user?.id) return;

    const userPresenceRef = ref(db, `presence/${user.id}`);
    const userProfileOnlineRef = ref(db, `users/${user.id}/online`);
    const connectedRef = ref(db, ".info/connected");

    const unsub = onValue(connectedRef, (snap) => {
      if (snap.val() === true) {
        onDisconnect(userPresenceRef).remove();
        onDisconnect(userProfileOnlineRef).set(false);

        set(userPresenceRef, {
          online: true,
          name: user.name,
          avatar: user.avatar,
          lastActive: Date.now(),
        });

        set(userProfileOnlineRef, true);
      }
    });

    return () => {
      unsub();
      // onDisconnect handlers will clean up automatically
    };
  }, [user?.id]);

  const value = {
    user,
    authState,
    googleLoading,
    anonymousLoading,
    error,
    handleGoogleLogin,
    handleGuestLogin,
    updateProfile,
    completeOnboarding,
    signOut,
    saveUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
