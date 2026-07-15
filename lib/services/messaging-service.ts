/**
 * Firebase Cloud Messaging (FCM) service.
 *
 * Requests notification permission, obtains the FCM device token,
 * and listens for incoming push messages. The token can be sent to
 * a server to target push notifications to this device.
 *
 * Architecture is prepared for production; when Firebase is not
 * configured or the browser doesn't support messaging, all calls
 * gracefully no-op.
 */

import { getToken, onMessage, type MessagePayload } from 'firebase/messaging';
import { getFcmMessaging, isFirebaseConfigured } from '@/lib/firebase/client';

/** Request notification permission and get the FCM token. */
export async function requestNotificationPermission(): Promise<string | null> {
  if (!isFirebaseConfigured) return null;
  const messaging = getFcmMessaging();
  if (!messaging) return null;
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;
    const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
    });
    return token;
  } catch {
    return null;
  }
}

/** Listen for incoming push messages while the app is open. */
export function onForegroundMessage(callback: (payload: MessagePayload) => void): () => void {
  if (!isFirebaseConfigured) return () => {};
  const messaging = getFcmMessaging();
  if (!messaging) return () => {};
  return onMessage(messaging, callback);
}

/** Check if the browser supports FCM. */
export function isMessagingSupported(): boolean {
  return isFirebaseConfigured && getFcmMessaging() !== null;
}
