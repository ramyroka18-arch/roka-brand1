/**
 * Content services: banners, offers, app settings, analytics,
 * admin records, support messages, and FAQ items.
 *
 * Each collection has a focused set of helpers. All gracefully
 * fall back to empty results when Firebase is not configured.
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
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { Banner, Offer, AppSettings, AnalyticsEvent, AdminRecord, SupportMessage, FaqItem } from '@/lib/types';

// ---------------------------------------------------------------------------
// Banners
// ---------------------------------------------------------------------------

export async function getActiveBanners(): Promise<Banner[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(query(collection(db, 'banners'), where('active', '==', true), orderBy('order', 'asc')));
  return snap.docs.map((d) => d.data() as Banner);
}

export function subscribeToBanners(callback: (banners: Banner[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    query(collection(db, 'banners'), where('active', '==', true), orderBy('order', 'asc')),
    (snap) => callback(snap.docs.map((d) => d.data() as Banner)),
  );
}

// ---------------------------------------------------------------------------
// Offers
// ---------------------------------------------------------------------------

export async function getActiveOffers(): Promise<Offer[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(query(collection(db, 'offers'), where('active', '==', true)));
  return snap.docs.map((d) => d.data() as Offer);
}

export async function getOfferById(id: string): Promise<Offer | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, 'offers', id));
  return snap.exists() ? (snap.data() as Offer) : null;
}

// ---------------------------------------------------------------------------
// App settings
// ---------------------------------------------------------------------------

export async function getAppSettings(): Promise<AppSettings | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, 'settings', 'global'));
  return snap.exists() ? (snap.data() as AppSettings) : null;
}

export async function updateAppSettings(settings: Partial<AppSettings>): Promise<void> {
  if (!isFirebaseConfigured) return;
  await updateDoc(doc(db, 'settings', 'global'), settings);
}

// ---------------------------------------------------------------------------
// Analytics
// ---------------------------------------------------------------------------

export async function logAnalyticsEvent(event: Omit<AnalyticsEvent, 'id' | 'timestamp'>): Promise<void> {
  const id = `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const payload: AnalyticsEvent = { ...event, id, timestamp: Date.now() };
  if (!isFirebaseConfigured) return;
  try {
    await setDoc(doc(db, 'analytics', id), payload);
  } catch {
    /* analytics are best-effort */
  }
}

// ---------------------------------------------------------------------------
// Admin records
// ---------------------------------------------------------------------------

export async function getAdminRecord(uid: string): Promise<AdminRecord | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, 'admin', uid));
  return snap.exists() ? (snap.data() as AdminRecord) : null;
}

export async function isUserAdmin(uid: string): Promise<boolean> {
  const record = await getAdminRecord(uid);
  return record?.role === 'admin' || record?.role === 'manager';
}

export async function createAdminRecord(record: Omit<AdminRecord, 'createdAt'>): Promise<void> {
  if (!isFirebaseConfigured) return;
  await setDoc(doc(db, 'admin', record.uid), { ...record, createdAt: Date.now() });
}

// ---------------------------------------------------------------------------
// Support messages
// ---------------------------------------------------------------------------

export async function createSupportMessage(message: Omit<SupportMessage, 'id' | 'createdAt' | 'status'>): Promise<string | null> {
  const id = `support-${Date.now()}`;
  const payload: SupportMessage = { ...message, id, status: 'open', createdAt: Date.now() };
  if (!isFirebaseConfigured) return id;
  try {
    await setDoc(doc(db, 'support_messages', id), payload);
    return id;
  } catch {
    return null;
  }
}

export async function getUserSupportMessages(userId: string): Promise<SupportMessage[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(query(collection(db, 'support_messages'), where('userId', '==', userId), orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => d.data() as SupportMessage);
}

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export async function getFaqItems(): Promise<FaqItem[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(query(collection(db, 'faq'), where('active', '==', true), orderBy('order', 'asc'), limit(50)));
  return snap.docs.map((d) => d.data() as FaqItem);
}

export function subscribeToFaq(callback: (items: FaqItem[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    query(collection(db, 'faq'), where('active', '==', true), orderBy('order', 'asc')),
    (snap) => callback(snap.docs.map((d) => d.data() as FaqItem)),
  );
}

// Re-export serverTimestamp for admin use
export { serverTimestamp };
