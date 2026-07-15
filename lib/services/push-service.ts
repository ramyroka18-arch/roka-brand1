/**
 * Push notification service.
 *
 * Manages FCM token registration and sending push notifications
 * to users. Tokens are stored in the `fcm_tokens` Firestore
 * collection keyed by UID. Notifications are also stored in the
 * `notifications` collection for the in-app Notification Center.
 *
 * Actual push delivery requires a server-side function that calls
 * the FCM HTTP v1 API. The client-side `sendPushNotification`
 * helper creates the notification record and triggers the
 * `push-send` edge function.
 */

import {
  doc,
  setDoc,
  collection,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import { getFcmMessaging } from '@/lib/firebase/client';
import { getToken } from 'firebase/messaging';
import { createNotification } from '@/lib/services/notification-service';
import type { OrderStatus } from '@/lib/types';

const TOKENS_COLLECTION = 'fcm_tokens';
const EDGE_FUNCTION_URL = '/functions/v1/push-send';

/** Request notification permission and register the FCM token. */
export async function registerPushNotifications(uid: string): Promise<string | null> {
  if (!isFirebaseConfigured) return null;
  const messaging = getFcmMessaging();
  if (!messaging) return null;
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;
    const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
    });
    if (token) {
      await setDoc(doc(db, TOKENS_COLLECTION, uid), {
        token,
        uid,
        updatedAt: Date.now(),
      });
    }
    return token;
  } catch {
    return null;
  }
}

/** Send a push notification to a user via the edge function. */
export async function sendPushNotification(
  uid: string,
  title: string,
  body: string,
  data?: Record<string, unknown>,
): Promise<boolean> {
  // Store in-app notification for the Notification Center
  await createNotification({
    userId: uid,
    title,
    body,
    type: 'order',
    read: false,
    data,
  });

  if (!isFirebaseConfigured) return false;
  try {
    const response = await fetch(EDGE_FUNCTION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid, title, body, data }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** Send order status push notification to a customer. */
export async function sendOrderStatusPush(
  uid: string,
  orderId: string,
  status: OrderStatus,
): Promise<boolean> {
  const messages: Record<OrderStatus, { title: string; body: string }> = {
    pending: { title: 'Order Received', body: 'We received your order and are waiting for deposit verification.' },
    confirmed: { title: 'Order Confirmed', body: 'Your order has been confirmed! We are preparing it now.' },
    preparing: { title: 'Order Preparing', body: 'Your order is now being prepared with care.' },
    ready_to_ship: { title: 'Ready to Ship', body: 'Your order has been prepared and will be shipped soon.' },
    shipped: { title: 'Out for Delivery', body: 'Your order is now on its way to you!' },
    delivered: { title: 'Order Delivered', body: 'Thank you for shopping with ROKA BRAND. Enjoy your order!' },
    cancelled: { title: 'Order Cancelled', body: 'Unfortunately we couldn\'t confirm your order. Please contact support.' },
    refunded: { title: 'Refund Processed', body: 'Your refund has been processed. It may take 3-5 business days.' },
  };
  const msg = messages[status];
  return sendPushNotification(uid, msg.title, msg.body, { orderId, status });
}

/** Send abandoned cart push notification. */
export async function sendAbandonedCartPush(
  uid: string,
  itemCount: number,
  reminder: '2h' | '24h',
): Promise<boolean> {
  const msg =
    reminder === '2h'
      ? `You left ${itemCount} item${itemCount > 1 ? 's' : ''} in your cart! Complete your order before they sell out.`
      : `Don't forget! Your cart is still waiting. Shop now before items are gone.`;
  return sendPushNotification(uid, 'Cart Reminder', msg, { type: 'abandoned_cart' });
}
