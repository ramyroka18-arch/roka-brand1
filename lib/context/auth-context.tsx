'use client';

/**
 * Auth context provider.
 *
 * Subscribes to Firebase onAuthStateChange, fetches the Firestore
 * user profile, and exposes a typed `useAuth()` hook to the rest of
 * the application. When Firebase is not configured the provider
 * gracefully falls back to a guest state so the UI stays functional.
 */

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '@/lib/firebase/client';
import { getUserProfile, recordLogin } from '@/lib/services/user-service';
import type { UserProfile, UserRole } from '@/lib/types';

type AuthContextValue = {
  firebaseUser: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  isAuthenticated: boolean;
  isAnonymous: boolean;
  role: UserRole;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          await recordLogin(user.uid);
          const p = await getUserProfile(user.uid);
          setProfile(p);
        } catch {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const refreshProfile = async () => {
    if (firebaseUser) {
      const p = await getUserProfile(firebaseUser.uid);
      setProfile(p);
    }
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      firebaseUser,
      profile,
      loading,
      isAuthenticated: Boolean(firebaseUser && !firebaseUser.isAnonymous),
      isAnonymous: Boolean(firebaseUser?.isAnonymous),
      role: profile?.role ?? 'customer',
      refreshProfile,
    }),
    [firebaseUser, profile, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
