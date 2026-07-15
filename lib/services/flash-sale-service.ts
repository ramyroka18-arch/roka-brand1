/**
 * Flash sales service.
 *
 * Manages the `flash_sales` Firestore collection. Each sale has a
 * start and end time; the service provides helpers to fetch active
 * sales and compute countdowns. Automatic expiration is handled by
 * the `active` flag + time checks (a scheduled function can also
 * batch-expire sales server-side in production).
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  query,
  where,
  onSnapshot,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { FlashSale } from '@/lib/types';

const COLLECTION = 'flash_sales';

/** Fetch all currently active flash sales. */
export async function getActiveFlashSales(): Promise<FlashSale[]> {
  if (!isFirebaseConfigured) return [];
  const now = Date.now();
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('active', '==', true), where('endTime', '>', now)),
  );
  return snap.docs.map((d) => d.data() as FlashSale);
}

/** Fetch a flash sale by ID. */
export async function getFlashSaleById(id: string): Promise<FlashSale | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, COLLECTION, id));
  return snap.exists() ? (snap.data() as FlashSale) : null;
}

/** Create a new flash sale. */
export async function createFlashSale(sale: Omit<FlashSale, 'id' | 'createdAt'>): Promise<string | null> {
  const id = `sale-${Date.now()}`;
  const payload: FlashSale = { ...sale, id, createdAt: Date.now() };
  if (!isFirebaseConfigured) return id;
  try {
    await setDoc(doc(db, COLLECTION, id), payload);
    return id;
  } catch {
    return null;
  }
}

/** Realtime subscription to active flash sales. */
export function subscribeToActiveFlashSales(callback: (sales: FlashSale[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('active', '==', true)),
    (snap) => callback(snap.docs.map((d) => d.data() as FlashSale)),
  );
}

/** Compute remaining time for a flash sale (ms). Returns 0 if expired. */
export function getRemainingTime(sale: FlashSale): number {
  return Math.max(0, sale.endTime - Date.now());
}

/** Check if a flash sale is currently live. */
export function isSaleLive(sale: FlashSale): boolean {
  const now = Date.now();
  return sale.active && sale.startTime <= now && sale.endTime > now;
}
