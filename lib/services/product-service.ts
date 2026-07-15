/**
 * Products service.
 *
 * Provides typed CRUD and query helpers for the `products` Firestore
 * collection. Includes pagination, filtering by category/tags, and
 * realtime subscriptions for live updates.
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  type QueryConstraint,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';
import type { FirestoreProduct } from '@/lib/types';
import { products as localProducts } from '@/lib/data/products';
import type { Product } from '@/lib/types';

const COLLECTION = 'products';
const PAGE_SIZE = 12;

/** Fetch a single product by slug. */
export async function getProductBySlug(slug: string): Promise<FirestoreProduct | null> {
  if (!isFirebaseConfigured) {
    const local = localProducts.find((p) => p.slug === slug);
    return local ? toFirestoreProduct(local) : null;
  }
  const snap = await getDocs(query(collection(db, COLLECTION), where('slug', '==', slug), limit(1)));
  if (snap.empty) return null;
  return snap.docs[0].data() as FirestoreProduct;
}

/** Fetch a single product by ID. */
export async function getProductById(id: string): Promise<FirestoreProduct | null> {
  if (!isFirebaseConfigured) {
    const local = localProducts.find((p) => p.id === id);
    return local ? toFirestoreProduct(local) : null;
  }
  const snap = await getDoc(doc(db, COLLECTION, id));
  return snap.exists() ? (snap.data() as FirestoreProduct) : null;
}

/** Fetch products for a category with optional pagination. */
export async function getProductsByCategory(
  category: string,
  lastVisible?: unknown,
): Promise<{ items: FirestoreProduct[]; lastVisible: unknown }> {
  if (!isFirebaseConfigured) {
    const items = localProducts.filter((p) => p.category === category).map(toFirestoreProduct);
    return { items, lastVisible: null };
  }
  const constraints: QueryConstraint[] = [where('category', '==', category), orderBy('createdAt', 'desc')];
  if (lastVisible) constraints.push(startAfter(lastVisible));
  constraints.push(limit(PAGE_SIZE));
  const snap = await getDocs(query(collection(db, COLLECTION), ...constraints));
  return {
    items: snap.docs.map((d) => d.data() as FirestoreProduct),
    lastVisible: snap.docs[snap.docs.length - 1] ?? null,
  };
}

/** Fetch best sellers. */
export async function getBestSellers(max = 10): Promise<FirestoreProduct[]> {
  if (!isFirebaseConfigured) {
    return localProducts.filter((p) => p.isBestSeller).slice(0, max).map(toFirestoreProduct);
  }
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('isBestSeller', '==', true), limit(max)),
  );
  return snap.docs.map((d) => d.data() as FirestoreProduct);
}

/** Fetch new arrivals. */
export async function getNewArrivals(max = 10): Promise<FirestoreProduct[]> {
  if (!isFirebaseConfigured) {
    return localProducts.filter((p) => p.isNewArrival).slice(0, max).map(toFirestoreProduct);
  }
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('isNewArrival', '==', true), limit(max)),
  );
  return snap.docs.map((d) => d.data() as FirestoreProduct);
}

/** Fetch featured products. */
export async function getFeaturedProducts(max = 10): Promise<FirestoreProduct[]> {
  if (!isFirebaseConfigured) {
    return localProducts.slice(0, max).map(toFirestoreProduct);
  }
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('isFeatured', '==', true), limit(max)),
  );
  return snap.docs.map((d) => d.data() as FirestoreProduct);
}

/** Fetch trending products. */
export async function getTrendingProducts(max = 10): Promise<FirestoreProduct[]> {
  if (!isFirebaseConfigured) {
    return localProducts.slice(0, max).map(toFirestoreProduct);
  }
  const snap = await getDocs(
    query(collection(db, COLLECTION), where('isTrending', '==', true), limit(max)),
  );
  return snap.docs.map((d) => d.data() as FirestoreProduct);
}

/** Search products by name (client-side filter fallback or Firestore query). */
export async function searchProducts(searchTerm: string, max = 20): Promise<FirestoreProduct[]> {
  if (!isFirebaseConfigured) {
    const term = searchTerm.toLowerCase();
    return localProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.brand.toLowerCase().includes(term) ||
          p.tags.some((t) => t.toLowerCase().includes(term)),
      )
      .slice(0, max)
      .map(toFirestoreProduct);
  }
  // Firestore doesn't support full-text search natively; for production
  // use Algolia or Firebase Extensions. Here we fetch a bounded set and
  // filter client-side as a pragmatic fallback.
  const snap = await getDocs(query(collection(db, COLLECTION), limit(100)));
  const term = searchTerm.toLowerCase();
  return snap.docs
    .map((d) => d.data() as FirestoreProduct)
    .filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.shortDescription?.toLowerCase().includes(term),
    )
    .slice(0, max);
}

/** Realtime subscription to all products (for admin or live catalog). */
export function subscribeToProducts(callback: (items: FirestoreProduct[]) => void): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback(localProducts.map(toFirestoreProduct));
    return () => {};
  }
  return onSnapshot(collection(db, COLLECTION), (snap) => {
    callback(snap.docs.map((d) => d.data() as FirestoreProduct));
  });
}

/** Convert a local Product to the Firestore model shape. */
function toFirestoreProduct(p: Product): FirestoreProduct {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    shortDescription: p.description.slice(0, 120),
    category: p.category,
    brand: p.brand,
    price: p.price,
    discountPrice: p.oldPrice,
    discountPercentage: p.discount,
    currency: p.currency,
    stock: p.stockCount,
    sku: `RB-${p.id.toUpperCase()}`,
    colors: p.colors,
    sizes: p.sizes,
    materials: [],
    images: p.images,
    thumbnail: p.images[0],
    rating: p.rating,
    reviewCount: p.reviewCount,
    isFeatured: Boolean(p.isBestSeller),
    isBestSeller: Boolean(p.isBestSeller),
    isTrending: Boolean(p.isBestSeller),
    isNewArrival: Boolean(p.isNewArrival),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}
