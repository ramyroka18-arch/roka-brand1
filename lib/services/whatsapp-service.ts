/**
 * WhatsApp Business API service.
 *
 * Builds formatted WhatsApp messages for each order lifecycle event
 * and sends them server-side via the `whatsapp-send` edge function.
 * Messages are NEVER sent from the client — the client calls the
 * edge function which uses the WhatsApp Business API cloud endpoint.
 *
 * Architecture is prepared for production: set the WHATSAPP_TOKEN
 * and WHATSAPP_PHONE_NUMBER_ID secrets in the Supabase project to
 * activate real sending. Without secrets, messages are logged only.
 */

import type { FirestoreOrder, AppSettings, OrderStatus } from '@/lib/types';

const EDGE_FUNCTION_URL = '/functions/v1/whatsapp-send';

/** Build the new-order alert message sent to admin WhatsApp. */
export function buildNewOrderMessage(order: FirestoreOrder, settings: AppSettings): string {
  const productLines = order.products
    .map((p) => `• ${p.name} × ${p.quantity} — ${p.price * p.quantity} EGP`)
    .join('\n');

  return [
    `*New Order — ${settings.storeName}*`,
    '',
    `Order ID: ${order.orderId}`,
    `Date: ${new Date(order.createdAt).toLocaleString('en-EG')}`,
    '',
    `*Customer*`,
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Governorate: ${order.governorate}`,
    `City: ${order.city}`,
    `Address: ${order.fullAddress}`,
    order.landmark ? `Landmark: ${order.landmark}` : '',
    '',
    `*Products*`,
    productLines,
    '',
    `Subtotal: ${order.subtotal} EGP`,
    `Shipping: ${order.shipping} EGP`,
    order.discount > 0 ? `Discount: -${order.discount} EGP` : '',
    `*Total: ${order.total} EGP*`,
    '',
    `Deposit: ${order.depositAmount ?? 0} EGP`,
    `Remaining (COD): ${order.remainingAmount ?? order.total} EGP`,
    '',
    order.notes ? `Notes: ${order.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** Build the customer-facing status update message. */
export function buildStatusMessage(status: OrderStatus, order: FirestoreOrder, settings: AppSettings): string {
  const templates = settings.whatsappTemplates;
  const map: Record<OrderStatus, string> = {
    pending: templates.newOrderAlert,
    confirmed: templates.orderConfirmed,
    preparing: templates.orderPreparing,
    ready_to_ship: templates.orderReadyToShip,
    shipped: templates.orderOutForDelivery,
    delivered: templates.orderDelivered,
    cancelled: templates.orderRejected,
    refunded: templates.orderRejected,
  };
  const body = map[status] || templates.newOrderAlert;
  return `${body}\n\nOrder ID: ${order.orderId}`;
}

/** Send a WhatsApp message to the admin (new order alert). */
export async function sendAdminWhatsApp(order: FirestoreOrder, settings: AppSettings): Promise<boolean> {
  const message = buildNewOrderMessage(order, settings);
  return sendWhatsApp(settings.adminWhatsAppNumber, message);
}

/** Send a WhatsApp message to the customer (status update). */
export async function sendCustomerWhatsApp(order: FirestoreOrder, status: OrderStatus, settings: AppSettings): Promise<boolean> {
  const message = buildStatusMessage(status, order, settings);
  return sendWhatsApp(order.phone, message);
}

/**
 * Send a WhatsApp message via the edge function.
 * The edge function handles the actual WhatsApp Business API call.
 */
async function sendWhatsApp(to: string, message: string): Promise<boolean> {
  try {
    const response = await fetch(EDGE_FUNCTION_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, message }),
    });
    return response.ok;
  } catch {
    // Edge function not deployed or not configured — silently fail
    // in development. In production, this should log to monitoring.
    return false;
  }
}
