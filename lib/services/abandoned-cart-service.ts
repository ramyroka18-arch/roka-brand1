/**
 * Abandoned cart reminder service.
 *
 * Tracks when a user last modified their cart and schedules push
 * notifications at 2 hours and 24 hours after abandonment. The
 * scheduling is designed to be triggered by a server-side cron
 * function that checks cart timestamps; the client-side helpers
 * here manage the timestamp tracking and notification dispatch.
 */

import { doc, getDoc, setDoc, updateDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import { sendAbandonedCartPush } from '@/lib/services/push-service';

const CART_META_COLLECTION = 'cart_meta';

/** Record the timestamp when the cart was last modified. */
export async function recordCartActivity(userId: string, itemCount: number): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    await setDoc(doc(db, CART_META_COLLECTION, userId), {
      userId,
      itemCount,
      lastModified: Date.now(),
      notif2hSent: false,
      notif24hSent: false,
    });
  } catch {
    /* ignore */
  }
}

/** Clear cart activity when the cart is emptied or order is placed. */
export async function clearCartActivity(userId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    await updateDoc(doc(db, CART_META_COLLECTION, userId), {
      itemCount: 0,
      lastModified: 0,
      notif2hSent: false,
      notif24hSent: false,
    });
  } catch {
    /* ignore */
  }
}

/**
 * Check all abandoned carts and send reminders.
 * This function is designed to be called by a scheduled cron job
 * (e.g., every 30 minutes). It finds carts that have been inactive
 * for 2h or 24h and sends the appropriate push notification.
 */
export async function processAbandonedCarts(): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    const now = Date.now();
    const TWO_HOURS = 2 * 60 * 60 * 1000;
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

    const snap = await getDocs(query(collection(db, CART_META_COLLECTION), where('itemCount', '>', 0)));
    for (const d of snap.docs) {
      const meta = d.data() as {
        userId: string;
        itemCount: number;
        lastModified: number;
        notif2hSent: boolean;
        notif24hSent: boolean;
      };
      const elapsed = now - meta.lastModified;

      if (!meta.notif2hSent && elapsed >= TWO_HOURS && elapsed < TWENTY_FOUR_HOURS) {
        await sendAbandonedCartPush(meta.userId, meta.itemCount, '2h');
        await updateDoc(d.ref, { notif2hSent: true });
      } else if (!meta.notif24hSent && elapsed >= TWENTY_FOUR_HOURS) {
        await sendAbandonedCartPush(meta.userId, meta.itemCount, '24h');
        await updateDoc(d.ref, { notif24hSent: true });
      }
    }
  } catch {
    /* ignore */
  }
}
