/**
 * Wishlist service (Firestore-backed, realtime).
 *
 * Manages the `wishlist/{userId}/items/{productId}` subcollection.
 * Provides realtime sync so a user's wishlist stays consistent across
 * devices. The local WishlistContext hydrates from and writes to
 * this service when a user is authenticated.
 */

import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { WishlistItem } from '@/lib/types';

/** Fetch all wishlist items for a user. */
export async function getWishlistItems(userId: string): Promise<WishlistItem[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(collection(db, 'wishlist', userId, 'items'));
  return snap.docs.map((d) => d.data() as WishlistItem);
}

/** Add a product to the user's wishlist. */
export async function addWishlistItem(userId: string, item: WishlistItem): Promise<void> {
  if (!isFirebaseConfigured) return;
  await setDoc(doc(db, 'wishlist', userId, 'items', item.productId), { ...item, addedAt: Date.now() });
}

/** Remove a product from the user's wishlist. */
export async function removeWishlistItem(userId: string, productId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  await deleteDoc(doc(db, 'wishlist', userId, 'items', productId));
}

/** Realtime subscription to a user's wishlist. */
export function subscribeToWishlist(userId: string, callback: (items: WishlistItem[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(collection(db, 'wishlist', userId, 'items'), (snap) => {
    callback(snap.docs.map((d) => d.data() as WishlistItem));
  });
}
