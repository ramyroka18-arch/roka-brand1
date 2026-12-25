/**
 * Firebase client initialization.
 *
 * Exports the singleton Firebase app, Auth, Firestore, Storage, and
 * Messaging instances used across the application. All credentials are
 * read from public env vars (NEXT_PUBLIC_FIREBASE_*).
 *
 * In development without real credentials the SDK still initializes —
 * the auth/data services gracefully no-op and fall back to local state
 * so the UI remains fully functional.
 */

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';
import { getMessaging, isSupported, type Messaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'demo.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '000000000000',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:000000000000:web:000000000000',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const firebaseApp: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth: Auth = getAuth(firebaseApp);

export const db: Firestore = getFirestore(firebaseApp);

export const storage: FirebaseStorage = getStorage(firebaseApp);

let messagingInstance: Messaging | null = null;
isSupported()
  .then((supported) => {
    if (supported) messagingInstance = getMessaging(firebaseApp);
  })
  .catch(() => {
    /* messaging not supported in this environment */
  });

export function getFcmMessaging(): Messaging | null {
  return messagingInstance;
}

export const isFirebaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    !process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('demo'),
);
