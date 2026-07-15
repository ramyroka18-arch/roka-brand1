/**
 * Notifications service.
 *
 * Manages the `notifications` Firestore collection. Each notification
 * is scoped to a user. Supports unread counts, mark-as-read, and
 * realtime subscriptions for live updates.
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { FirestoreNotification } from '@/lib/types';

const COLLECTION = 'notifications';

/** Fetch notifications for a user, newest first. */
export async function getUserNotifications(userId: string, max = 50): Promise<FirestoreNotification[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(max)),
  );
  return snap.docs.map((d) => d.data() as FirestoreNotification);
}

/** Count unread notifications for a user. */
export async function getUnreadCount(userId: string): Promise<number> {
  if (!isFirebaseConfigured) return 0;
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('userId', '==', userId), where('read', '==', false)),
  );
  return snap.size;
}

/** Create a notification for a user. */
export async function createNotification(notification: Omit<FirestoreNotification, 'id' | 'createdAt'>): Promise<string | null> {
  const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const payload: FirestoreNotification = { ...notification, id, createdAt: Date.now() };
  if (!isFirebaseConfigured) return id;
  try {
    await setDoc(doc(db, COLLECTION, id), payload);
    return id;
  } catch {
    return null;
  }
}

/** Mark a single notification as read. */
export async function markAsRead(notificationId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  await updateDoc(doc(db, COLLECTION, notificationId), { read: true });
}

/** Mark all notifications for a user as read. */
export async function markAllAsRead(userId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('userId', '==', userId), where('read', '==', false)),
  );
  await Promise.all(snap.docs.map((d) => updateDoc(d.ref, { read: true })));
}

/** Realtime subscription to a user's notifications. */
export function subscribeToNotifications(userId: string, callback: (items: FirestoreNotification[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('userId', '==', userId), orderBy('createdAt', 'desc')),
    (snap) => callback(snap.docs.map((d) => d.data() as FirestoreNotification)),
  );
}

/** Realtime subscription to unread count. */
export function subscribeToUnreadCount(userId: string, callback: (count: number) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback(0);
    return () => {};
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('userId', '==', userId), where('read', '==', false)),
    (snap) => callback(snap.size),
  );
}
