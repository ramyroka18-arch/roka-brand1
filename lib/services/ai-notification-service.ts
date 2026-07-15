/**
 * AI Notification Service.
 *
 * Generates personalized push notifications based on customer
 * behavior and events:
 *  - Product back in stock
 *  - Price drop alerts
 *  - Flash sale alerts
 *  - Recommended products
 *  - Birthday offers
 *  - Wishlist on sale
 *  - Abandoned cart reminders
 *
 * This service builds the notification payloads and dispatches them
 * via the push notification service.
 */

import { products, getProductBySlug } from '@/lib/data/products';
import { sendPushNotification } from '@/lib/services/push-service';
import type { Product } from '@/lib/types';

/** Send a "Back in Stock" notification for a product. */
export async function notifyBackInStock(userId: string, product: Product): Promise<boolean> {
  return sendPushNotification(
    userId,
    'Back in Stock!',
    `${product.name} is back in stock. Shop now before it sells out again!`,
    { type: 'back_in_stock', productId: product.id, slug: product.slug },
  );
}

/** Send a "Price Drop" notification. */
export async function notifyPriceDrop(
  userId: string,
  product: Product,
  oldPrice: number,
  newPrice: number,
): Promise<boolean> {
  const savings = oldPrice - newPrice;
  return sendPushNotification(
    userId,
    'Price Drop Alert',
    `${product.name} dropped from ${oldPrice} to ${newPrice} EGP. Save ${savings} EGP!`,
    { type: 'price_drop', productId: product.id, slug: product.slug, oldPrice, newPrice },
  );
}

/** Send a "Flash Sale" notification. */
export async function notifyFlashSale(userId: string, saleName: string, discount: number): Promise<boolean> {
  return sendPushNotification(
    userId,
    'Flash Sale Live!',
    `${saleName}: Up to ${discount}% off. Limited time only — shop now!`,
    { type: 'flash_sale', saleName, discount },
  );
}

/** Send a personalized product recommendation notification. */
export async function notifyRecommendation(userId: string, product: Product): Promise<boolean> {
  return sendPushNotification(
    userId,
    'Recommended For You',
    `Based on your style, we think you'll love ${product.name}.`,
    { type: 'recommendation', productId: product.id, slug: product.slug },
  );
}

/** Send a birthday offer notification. */
export async function notifyBirthdayOffer(userId: string, discount: number): Promise<boolean> {
  return sendPushNotification(
    userId,
    'Happy Birthday from ROKA BRAND!',
    `Celebrate with ${discount}% off your entire order. Valid for 7 days only.`,
    { type: 'birthday_offer', discount },
  );
}

/** Send a "Wishlist on Sale" notification. */
export async function notifyWishlistOnSale(userId: string, product: Product, discount: number): Promise<boolean> {
  return sendPushNotification(
    userId,
    'Your Wishlist Item is on Sale!',
    `${product.name} is now ${discount}% off. Grab it before the sale ends!`,
    { type: 'wishlist_sale', productId: product.id, slug: product.slug, discount },
  );
}

/** Send a "New Arrival" notification for followed brands. */
export async function notifyNewArrivalFromBrand(userId: string, brand: string, product: Product): Promise<boolean> {
  return sendPushNotification(
    userId,
    `New from ${brand}`,
    `${product.name} just arrived. Be the first to shop it!`,
    { type: 'new_arrival', productId: product.id, slug: product.slug, brand },
  );
}

/** Generate smart offers based on customer segment. */
export function generateSmartOffer(segment: 'high_value' | 'new' | 'inactive' | 'returning'): {
  title: string;
  body: string;
  discount: number;
  type: string;
} {
  const offers = {
    high_value: {
      title: 'VIP Exclusive Offer',
      body: 'As a valued customer, enjoy 20% off your next order. Thank you for your loyalty!',
      discount: 20,
      type: 'vip_offer',
    },
    new: {
      title: 'Welcome to ROKA BRAND!',
      body: 'Enjoy 15% off your first order. Welcome to the family!',
      discount: 15,
      type: 'welcome_offer',
    },
    inactive: {
      title: 'We Miss You!',
      body: 'Come back and enjoy 10% off your next order. New arrivals are waiting!',
      discount: 10,
      type: 'winback_offer',
    },
    returning: {
      title: 'Thank You for Coming Back!',
      body: 'Enjoy 5% off your next order as a token of our appreciation.',
      discount: 5,
      type: 'returning_offer',
    },
  };

  return offers[segment];
}

/** Send a smart offer notification based on customer segment. */
export async function sendSmartOffer(userId: string, segment: 'high_value' | 'new' | 'inactive' | 'returning'): Promise<boolean> {
  const offer = generateSmartOffer(segment);
  return sendPushNotification(userId, offer.title, offer.body, { type: offer.type, discount: offer.discount });
}
