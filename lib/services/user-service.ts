/**
 * User profile service.
 *
 * Manages the `users/{uid}` Firestore collection: creating profiles on
 * first sign-in, updating profile fields, tracking loyalty points and
 * membership level, and recording last-login timestamps.
 */

import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { UserProfile, MembershipLevel } from '@/lib/types';

const COLLECTION = 'users';

/** Create a user profile if it does not already exist. */
export async function createUserProfile(uid: string, data: Omit<UserProfile, 'lastLoginAt'> & { lastLoginAt?: number }): Promise<void> {
  if (!isFirebaseConfigured) return;
  await setDoc(doc(db, COLLECTION, uid), { ...data, lastLoginAt: data.lastLoginAt ?? Date.now() }, { merge: true });
}

/** Fetch a user profile by UID. Returns null if not found. */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, COLLECTION, uid));
  if (!snap.exists()) return null;
  return snap.data() as UserProfile;
}

/** Update specific fields on a user profile. */
export async function updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
  if (!isFirebaseConfigured) return;
  await updateDoc(doc(db, COLLECTION, uid), { ...data, lastLoginAt: Date.now() });
}

/** Add loyalty points and recompute membership level. */
export async function addLoyaltyPoints(uid: string, points: number): Promise<void> {
  if (!isFirebaseConfigured) return;
  const profile = await getUserProfile(uid);
  if (!profile) return;
  const newTotal = profile.loyaltyPoints + points;
  const level = computeMembershipLevel(newTotal);
  await updateDoc(doc(db, COLLECTION, uid), {
    loyaltyPoints: increment(points),
    membershipLevel: level,
  });
}

/** Record a login event (updates lastLoginAt timestamp). */
export async function recordLogin(uid: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  await updateDoc(doc(db, COLLECTION, uid), { lastLoginAt: Date.now() });
}

/** Compute membership level from total loyalty points. */
export function computeMembershipLevel(points: number): MembershipLevel {
  if (points >= 10000) return 'platinum';
  if (points >= 5000) return 'gold';
  if (points >= 2000) return 'silver';
  return 'bronze';
}

/** Points earned per currency unit spent (1 point per 10 EGP). */
export const POINTS_PER_EGP = 0.1;

/** Calculate points earned for a given order total. */
export function pointsForOrder(total: number): number {
  return Math.floor(total * POINTS_PER_EGP);
}
