/**
 * Admin settings service.
 *
 * Manages the `settings/global` Firestore document containing
 * wallet number, admin WhatsApp number, deposit configuration,
 * shipping costs, and notification/WhatsApp message templates.
 *
 * When Firebase is not configured, returns sensible defaults so
 * the checkout and admin pages remain fully functional.
 */

import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { AppSettings, DepositType } from '@/lib/types';

const DOC_PATH = 'settings/global';

export const defaultSettings: AppSettings = {
  freeShippingThreshold: 1500,
  flatShippingFee: 60,
  currency: 'EGP',
  storeName: 'ROKA BRAND',
  supportEmail: 'support@roka-brand.com',
  supportPhone: '01038016632',
  walletNumber: '01110424138',
  adminWhatsAppNumber: '01038016632',
  depositType: 'fixed',
  depositAmount: 100,
  notificationTemplates: {
    orderConfirmed: 'Your ROKA BRAND order has been confirmed successfully. We have started preparing your order.',
    orderPreparing: 'Your order is now being prepared with care.',
    orderReadyToShip: 'Your order has been prepared successfully. It will be shipped soon.',
    orderOutForDelivery: 'Your order is now on its way to you.',
    orderDelivered: 'Thank you for shopping with ROKA BRAND. We hope you enjoy your order!',
    orderRejected: 'Unfortunately we couldn\'t confirm your order. Please contact customer support.',
    abandonedCart2h: 'You left items in your cart! Complete your order before they sell out.',
    abandonedCart24h: 'Don\'t forget! Your cart is still waiting. Shop now before items are gone.',
  },
  whatsappTemplates: {
    orderConfirmed: 'Hello,\n\nYour ROKA BRAND order has been confirmed successfully.\n\nWe have started preparing your order.\n\nThank you for shopping with us.',
    orderPreparing: 'Hello,\n\nYour order is now being prepared with care.\n\nWe\'ll notify you once it\'s ready to ship.\n\nROKA BRAND',
    orderReadyToShip: 'Hello,\n\nYour order has been prepared successfully.\n\nIt will be shipped soon.\n\nROKA BRAND',
    orderOutForDelivery: 'Hello,\n\nYour order is now on its way.\n\nExpected delivery: soon.\n\nROKA BRAND',
    orderDelivered: 'Hello,\n\nThank you for shopping with ROKA BRAND.\n\nWe hope you enjoy your order.\n\nROKA BRAND',
    orderRejected: 'Hello,\n\nUnfortunately we couldn\'t confirm your order.\n\nPlease contact customer support.\n\nROKA BRAND',
    newOrderAlert: 'New Order Alert',
  },
};

/** Fetch app settings. Returns defaults when Firebase is not configured. */
export async function getSettings(): Promise<AppSettings> {
  if (!isFirebaseConfigured) return defaultSettings;
  try {
    const snap = await getDoc(doc(db, DOC_PATH));
    if (!snap.exists()) return defaultSettings;
    return { ...defaultSettings, ...snap.data() } as AppSettings;
  } catch {
    return defaultSettings;
  }
}

/** Update app settings. */
export async function updateSettings(settings: Partial<AppSettings>): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    await updateDoc(doc(db, DOC_PATH), settings);
  } catch {
    /* ignore */
  }
}

/** Initialize settings with defaults (called once during setup). */
export async function initSettings(): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    const snap = await getDoc(doc(db, DOC_PATH));
    if (!snap.exists()) {
      await setDoc(doc(db, DOC_PATH), defaultSettings);
    }
  } catch {
    /* ignore */
  }
}

/** Compute the deposit amount for a given order total. */
export function computeDeposit(total: number, settings: AppSettings): number {
  if (settings.depositType === 'percentage') {
    return Math.round((total * settings.depositAmount) / 100);
  }
  return Math.min(settings.depositAmount, total);
}

/** Compute the remaining amount after deposit. */
export function computeRemaining(total: number, deposit: number): number {
  return Math.max(0, total - deposit);
}

/** Compute shipping cost based on subtotal and free shipping threshold. */
export function computeShipping(subtotal: number, settings: AppSettings): number {
  if (subtotal >= settings.freeShippingThreshold || subtotal === 0) return 0;
  return settings.flatShippingFee;
}
