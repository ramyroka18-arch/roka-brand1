/**
 * Order automation service.
 *
 * The single entry point for order lifecycle changes. When an admin
 * updates an order status, this service:
 *  1. Updates the Firestore order document
 *  2. Sends a WhatsApp message to the customer (via edge function)
 *  3. Sends a push notification to the customer (via edge function)
 *  4. Sends a WhatsApp alert to the admin (for new orders)
 *
 * This ensures every status change automatically notifies both
 * parties without any manual action.
 */

import { doc, updateDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { FirestoreOrder, OrderStatus, AppSettings } from '@/lib/types';
import { getSettings, computeDeposit, computeRemaining } from '@/lib/services/admin-settings-service';
import { sendCustomerWhatsApp, sendAdminWhatsApp } from '@/lib/services/whatsapp-service';
import { sendOrderStatusPush } from '@/lib/services/push-service';

/**
 * Process an order status change: update Firestore, send WhatsApp
 * and push notification to the customer. Returns true if the
 * Firestore update succeeded (notifications are best-effort).
 */
export async function processOrderStatusChange(
  orderId: string,
  status: OrderStatus,
  order: FirestoreOrder,
  settings?: AppSettings,
): Promise<boolean> {
  const s = settings ?? (await getSettings());

  // 1. Update Firestore
  if (isFirebaseConfigured) {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        orderStatus: status,
        updatedAt: Date.now(),
      });
    } catch {
      return false;
    }
  }

  // 2. Send WhatsApp to customer (best-effort, non-blocking)
  sendCustomerWhatsApp(order, status, s).catch(() => {});

  // 3. Send push notification to customer (best-effort, non-blocking)
  if (order.userId) {
    sendOrderStatusPush(order.userId, orderId, status).catch(() => {});
  }

  return true;
}

/**
 * Process a new order: send admin WhatsApp alert with full order
 * details, and send a confirmation push notification to the customer.
 */
export async function processNewOrder(order: FirestoreOrder, settings?: AppSettings): Promise<void> {
  const s = settings ?? (await getSettings());

  // Send admin WhatsApp alert (best-effort)
  sendAdminWhatsApp(order, s).catch(() => {});

  // Send customer push notification (best-effort)
  if (order.userId) {
    sendOrderStatusPush(order.userId, order.orderId, 'pending').catch(() => {});
  }
}

/**
 * Compute deposit and remaining amounts for an order based on
 * current admin settings.
 */
export function calculateOrderDeposit(total: number, settings: AppSettings) {
  const depositAmount = computeDeposit(total, settings);
  const remainingAmount = computeRemaining(total, depositAmount);
  return { depositAmount, remainingAmount };
}
