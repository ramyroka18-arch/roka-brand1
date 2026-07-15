/**
 * Cart service (Firestore-backed).
 *
 * Manages the `cart/{userId}/items/{lineId}` subcollection. When a
 * user is authenticated, cart operations sync to Firestore for
 * cross-device persistence. The local CartContext remains the
 * single source of truth for the UI; this service provides the
 * persistence layer that the context can hydrate from and write to.
 */

import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
  query,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { FirestoreCartItem } from '@/lib/types';

/** Fetch all cart items for a user. */
export async function getCartItems(userId: string): Promise<FirestoreCartItem[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(collection(db, 'cart', userId, 'items'));
  return snap.docs.map((d) => d.data() as FirestoreCartItem);
}

/** Add or update a cart item in Firestore. */
export async function addCartItem(userId: string, item: FirestoreCartItem): Promise<void> {
  if (!isFirebaseConfigured) return;
  const lineId = `${item.productId}-${item.size ?? ''}-${item.color ?? ''}`;
  await setDoc(doc(db, 'cart', userId, 'items', lineId), { ...item, addedAt: Date.now() });
}

/** Remove a cart item from Firestore. */
export async function removeCartItem(userId: string, productId: string, size?: string, color?: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  const lineId = `${productId}-${size ?? ''}-${color ?? ''}`;
  await deleteDoc(doc(db, 'cart', userId, 'items', lineId));
}

/** Clear all cart items for a user. */
export async function clearCart(userId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  const snap = await getDocs(collection(db, 'cart', userId, 'items'));
  await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)));
}

/** Realtime subscription to a user's cart. */
export function subscribeToCart(userId: string, callback: (items: FirestoreCartItem[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(collection(db, 'cart', userId, 'items'), (snap) => {
    callback(snap.docs.map((d) => d.data() as FirestoreCartItem));
  });
}
