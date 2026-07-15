/**
 * Coupons service.
 *
 * Manages the `coupons` Firestore collection. Supports percentage
 * and fixed-discount coupons with expiration, max usage, and minimum
 * order value. Includes a validation helper used at checkout.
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
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { Coupon, CouponType } from '@/lib/types';

const COLLECTION = 'coupons';

export type CouponValidation = {
  valid: boolean;
  coupon?: Coupon;
  error?: string;
  discountAmount?: number;
};

/** Fetch a coupon by its code. */
export async function getCouponByCode(code: string): Promise<Coupon | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDocs(query(collection(db, COLLECTION), where('code', '==', code), where('active', '==', true)));
  if (snap.empty) return null;
  return snap.docs[0].data() as Coupon;
}

/** Fetch a coupon by ID. */
export async function getCouponById(id: string): Promise<Coupon | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, COLLECTION, id));
  return snap.exists() ? (snap.data() as Coupon) : null;
}

/** Fetch all active coupons. */
export async function getActiveCoupons(): Promise<Coupon[]> {
  if (!isFirebaseConfigured) return [];
  const snap = await getDocs(query(collection(db, COLLECTION), where('active', '==', true)));
  return snap.docs.map((d) => d.data() as Coupon);
}

/** Create a new coupon. */
export async function createCoupon(coupon: Omit<Coupon, 'id' | 'createdAt' | 'usageCount'>): Promise<string | null> {
  const id = coupon.code.toUpperCase();
  const payload: Coupon = { ...coupon, id, usageCount: 0, createdAt: Date.now() };
  if (!isFirebaseConfigured) return id;
  try {
    await setDoc(doc(db, COLLECTION, id), payload);
    return id;
  } catch {
    return null;
  }
}

/** Validate a coupon code against an order subtotal. */
export async function validateCoupon(code: string, subtotal: number): Promise<CouponValidation> {
  const coupon = await getCouponByCode(code);
  if (!coupon) return { valid: false, error: 'Coupon not found.' };
  if (!coupon.active) return { valid: false, error: 'This coupon is no longer active.' };
  if (coupon.expiresAt < Date.now()) return { valid: false, error: 'This coupon has expired.' };
  if (coupon.usageCount >= coupon.maxUsage) return { valid: false, error: 'This coupon has reached its usage limit.' };
  if (subtotal < coupon.minOrder) return { valid: false, error: `Minimum order of ${coupon.minOrder} required.` };

  const discountAmount = computeDiscount(coupon.type, coupon.value, subtotal);
  return { valid: true, coupon, discountAmount };
}

/** Increment coupon usage count (called after a successful order). */
export async function incrementCouponUsage(couponId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  const snap = await getDoc(doc(db, COLLECTION, couponId));
  if (!snap.exists()) return;
  const data = snap.data() as Coupon;
  await updateDoc(doc(db, COLLECTION, couponId), { usageCount: data.usageCount + 1 });
}

/** Compute the discount amount for a given coupon type and subtotal. */
export function computeDiscount(type: CouponType, value: number, subtotal: number): number {
  if (type === 'percentage') {
    return Math.round((subtotal * value) / 100);
  }
  return Math.min(value, subtotal);
}
