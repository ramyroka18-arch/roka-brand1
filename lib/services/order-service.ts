/**
 * Orders service.
 *
 * Manages the `orders` Firestore collection: creating orders,
 * fetching a user's orders, updating order status, and realtime
 * tracking subscriptions.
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
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { FirestoreOrder, OrderStatus, OrderProductItem } from '@/lib/types';
import { mockOrders } from '@/lib/data/orders';
import { addLoyaltyPoints, pointsForOrder } from '@/lib/services/user-service';

const COLLECTION = 'orders';

/** Create a new order. Returns the generated order ID. */
export async function createOrder(order: Omit<FirestoreOrder, 'orderId' | 'createdAt' | 'updatedAt'>): Promise<string | null> {
  const orderId = `RB${Date.now().toString().slice(-8)}`;
  const payload: FirestoreOrder = {
    ...order,
    orderId,
    orderStatus: 'pending',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  if (!isFirebaseConfigured) return orderId;
  try {
    await setDoc(doc(db, COLLECTION, orderId), payload);
    if (order.userId) {
      await addLoyaltyPoints(order.userId, pointsForOrder(order.total));
    }
    return orderId;
  } catch {
    return null;
  }
}

/** Fetch a single order by ID. */
export async function getOrderById(orderId: string): Promise<FirestoreOrder | null> {
  if (!isFirebaseConfigured) {
    const local = mockOrders.find((o) => o.id === orderId);
    return local ? toFirestoreOrder(local) : null;
  }
  const snap = await getDoc(doc(db, COLLECTION, orderId));
  return snap.exists() ? (snap.data() as FirestoreOrder) : null;
}

/** Fetch all orders for a user, newest first. */
export async function getUserOrders(userId: string, max = 50): Promise<FirestoreOrder[]> {
  if (!isFirebaseConfigured) {
    return mockOrders.map(toFirestoreOrder);
  }
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('userId', '==', userId), orderBy('createdAt', 'desc'), limit(max)),
  );
  return snap.docs.map((d) => d.data() as FirestoreOrder);
}

/** Update the status of an order. */
export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
  if (!isFirebaseConfigured) return;
  await updateDoc(doc(db, COLLECTION, orderId), { orderStatus: status, updatedAt: Date.now() });
}

/** Realtime subscription to a single order (for live tracking). */
export function subscribeToOrder(orderId: string, callback: (order: FirestoreOrder | null) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    const local = mockOrders.find((o) => o.id === orderId);
    callback(local ? toFirestoreOrder(local) : null);
    return () => {};
  }
  return onSnapshot(doc(db, COLLECTION, orderId), (snap) => {
    callback(snap.exists() ? (snap.data() as FirestoreOrder) : null);
  });
}

/** Realtime subscription to a user's orders. */
export function subscribeToUserOrders(userId: string, callback: (orders: FirestoreOrder[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback(mockOrders.map(toFirestoreOrder));
    return () => {};
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('userId', '==', userId), orderBy('createdAt', 'desc')),
    (snap) => {
      callback(snap.docs.map((d) => d.data() as FirestoreOrder));
    },
  );
}

function toFirestoreOrder(o: typeof mockOrders[number]): FirestoreOrder {
  return {
    orderId: o.id,
    userId: 'mock-user',
    customerName: 'Roka Customer',
    phone: '+20 100 000 0000',
    governorate: 'Cairo',
    city: 'Nasr City',
    fullAddress: o.address,
    products: o.items.map((i) => ({
      productId: i.productId,
      name: i.name,
      slug: i.slug,
      price: i.price,
      quantity: i.quantity,
      image: i.image,
      size: i.size,
      color: i.color,
    })),
    subtotal: o.total,
    shipping: 0,
    discount: 0,
    total: o.total,
    paymentMethod: 'cod',
    paymentStatus: 'paid',
    orderStatus: mapOldStatus(o.status),
    trackingNumber: o.trackingNumber,
    createdAt: new Date(o.date).getTime(),
    updatedAt: Date.now(),
  };
}

function mapOldStatus(status: 'processing' | 'shipped' | 'delivered' | 'cancelled'): OrderStatus {
  const map: Record<string, OrderStatus> = {
    processing: 'pending',
    shipped: 'shipped',
    delivered: 'delivered',
    cancelled: 'cancelled',
  };
  return map[status] ?? 'pending';
}
