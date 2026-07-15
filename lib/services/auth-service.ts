/**
 * Authentication service.
 *
 * Wraps Firebase Auth with a clean, typed API. Supports:
 *  - Email/password sign-up, sign-in, email verification
 *  - Password reset (send reset email)
 *  - Google sign-in (popup)
 *  - Apple sign-in (architecture prepared — requires Apple developer config)
 *  - Anonymous guest mode
 *  - Remember-me via persistence selection
 *  - Sign-out
 *
 * Every method returns a typed result so callers can branch on
 * success/error without try/catch boilerplate.
 */

import {
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signInAnonymously,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '@/lib/firebase/client';
import { createUserProfile, getUserProfile } from '@/lib/services/user-service';

export type AuthResult = {
  success: boolean;
  user?: FirebaseUser;
  error?: string;
  code?: string;
};

const googleProvider = new GoogleAuthProvider();
const appleProvider = new OAuthProvider('apple.com');

/** Sign in with email and password. */
export async function signInWithEmail(
  email: string,
  password: string,
  remember: boolean = true,
): Promise<AuthResult> {
  if (!isFirebaseConfigured) return mockAuthResult(email);
  try {
    await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
    const cred = await signInWithEmailAndPassword(auth, email, password);
    await syncUserProfile(cred.user);
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/** Register a new account with email and password. */
export async function registerWithEmail(
  email: string,
  password: string,
  fullName: string,
): Promise<AuthResult> {
  if (!isFirebaseConfigured) return mockAuthResult(email, fullName);
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: fullName });
    await createUserProfile(cred.user.uid, {
      uid: cred.user.uid,
      fullName,
      email,
      role: 'customer',
      membershipLevel: 'bronze',
      loyaltyPoints: 0,
      isAnonymous: false,
      emailVerified: false,
      providerIds: ['password'],
      createdAt: Date.now(),
      lastLoginAt: Date.now(),
    });
    await sendEmailVerification(cred.user);
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/** Sign in with Google via popup. */
export async function signInWithGoogle(): Promise<AuthResult> {
  if (!isFirebaseConfigured) return mockAuthResult('google-user@roka.com', 'Google User');
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    await syncUserProfile(cred.user, ['google.com']);
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/**
 * Sign in with Apple.
 *
 * Architecture prepared — requires an Apple Developer account and
 * a configured OAuth key in the Firebase console. The OAuthProvider
 * is already set up; once credentials are configured this works
 * out of the box.
 */
export async function signInWithApple(): Promise<AuthResult> {
  if (!isFirebaseConfigured) return mockAuthResult('apple-user@roka.com', 'Apple User');
  try {
    const cred = await signInWithPopup(auth, appleProvider);
    await syncUserProfile(cred.user, ['apple.com']);
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/** Continue as anonymous guest. */
export async function signInAsGuest(): Promise<AuthResult> {
  if (!isFirebaseConfigured) return mockAuthResult('guest@roka.com', 'Guest', true);
  try {
    const cred = await signInAnonymously(auth);
    await createUserProfile(cred.user.uid, {
      uid: cred.user.uid,
      fullName: 'Guest',
      email: '',
      role: 'customer',
      membershipLevel: 'bronze',
      loyaltyPoints: 0,
      isAnonymous: true,
      emailVerified: false,
      providerIds: ['anonymous'],
      createdAt: Date.now(),
      lastLoginAt: Date.now(),
    });
    return { success: true, user: cred.user };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/** Send a password reset email. */
export async function resetPassword(email: string): Promise<AuthResult> {
  if (!isFirebaseConfigured) return { success: true };
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/** Send email verification to the current user. */
export async function sendVerificationEmail(): Promise<AuthResult> {
  if (!isFirebaseConfigured || !auth.currentUser) return { success: true };
  try {
    await sendEmailVerification(auth.currentUser);
    return { success: true };
  } catch (err) {
    return { success: false, error: mapAuthError(err), code: (err as { code?: string }).code };
  }
}

/** Sign out the current user. */
export async function signOutUser(): Promise<AuthResult> {
  if (!isFirebaseConfigured) return { success: true };
  try {
    await signOut(auth);
    return { success: true };
  } catch (err) {
    return { success: false, error: mapAuthError(err) };
  }
}

/** Get the current Firebase user (or null). */
export function getCurrentUser(): FirebaseUser | null {
  return auth.currentUser;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function syncUserProfile(user: FirebaseUser, providers?: string[]) {
  const existing = await getUserProfile(user.uid);
  if (!existing) {
    await createUserProfile(user.uid, {
      uid: user.uid,
      fullName: user.displayName || 'User',
      email: user.email || '',
      photoURL: user.photoURL || undefined,
      role: 'customer',
      membershipLevel: 'bronze',
      loyaltyPoints: 0,
      isAnonymous: user.isAnonymous,
      emailVerified: user.emailVerified,
      providerIds: providers || user.providerData.map((p) => p.providerId),
      createdAt: Date.now(),
      lastLoginAt: Date.now(),
    });
  }
}

function mapAuthError(err: unknown): string {
  const code = (err as { code?: string }).code || '';
  const map: Record<string, string> = {
    'auth/invalid-email': 'The email address is not valid.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/invalid-credential': 'Invalid email or password.',
    'auth/too-many-requests': 'Too many attempts. Please try again later.',
    'auth/popup-closed-by-user': 'Sign-in popup was closed before completing.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled.',
    'auth/network-request-failed': 'Network error. Check your connection.',
  };
  return map[code] || 'An unexpected error occurred. Please try again.';
}

/** Fallback used when Firebase is not configured — keeps UI functional. */
function mockAuthResult(email: string, fullName = 'User', anonymous = false): AuthResult {
  const mockUser = {
    uid: 'mock-uid',
    email,
    displayName: fullName,
    emailVerified: true,
    isAnonymous: anonymous,
    providerData: [],
  } as unknown as FirebaseUser;
  return { success: true, user: mockUser };
}
