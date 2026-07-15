/**
 * Enhanced Reviews Service.
 *
 * Supports:
 *  - Verified purchase reviews
 *  - Image and video uploads
 *  - Helpful votes
 *  - Rating distribution
 *  - Review sorting (newest, most helpful, highest rated)
 *
 * Reviews are stored in Firestore `reviews` collection. This service
 * provides the client-side helpers for fetching, creating, and
 * voting on reviews.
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
  type Unsubscribe,
  onSnapshot,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase/client';

const COLLECTION = 'reviews';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  body: string;
  images: string[];
  videoUrl?: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  helpfulUserIds: string[];
  createdAt: number;
  updatedAt: number;
}

export type ReviewSort = 'newest' | 'helpful' | 'highest' | 'lowest';

/** Get reviews for a product. */
export async function getProductReviews(
  productId: string,
  sort: ReviewSort = 'newest',
  max = 50,
): Promise<Review[]> {
  if (!isFirebaseConfigured) return [];

  const sortField = sort === 'newest' ? 'createdAt' : sort === 'helpful' ? 'helpfulCount' : 'rating';
  const sortDir = sort === 'lowest' ? 'asc' : 'desc';

  try {
    const snap = await getDocs(
      query(
        collection(db, COLLECTION),
        where('productId', '==', productId),
        orderBy(sortField, sortDir as 'desc' | 'asc'),
        limit(max),
      ),
    );
    return snap.docs.map((d) => d.data() as Review);
  } catch {
    return [];
  }
}

/** Create a review. */
export async function createReview(
  review: Omit<Review, 'id' | 'helpfulCount' | 'helpfulUserIds' | 'createdAt' | 'updatedAt'>,
): Promise<string | null> {
  const id = `rev${Date.now()}`;
  const payload: Review = {
    ...review,
    id,
    helpfulCount: 0,
    helpfulUserIds: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  if (!isFirebaseConfigured) return id;
  try {
    await setDoc(doc(db, COLLECTION, id), payload);
    return id;
  } catch {
    return null;
  }
}

/** Vote a review as helpful. */
export async function voteHelpful(reviewId: string, userId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  try {
    const ref = doc(db, COLLECTION, reviewId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return;
    const review = snap.data() as Review;
    if (review.helpfulUserIds.includes(userId)) return;

    await updateDoc(ref, {
      helpfulCount: review.helpfulCount + 1,
      helpfulUserIds: [...review.helpfulUserIds, userId],
      updatedAt: Date.now(),
    });
  } catch {
    /* ignore */
  }
}

/** Get rating distribution for a product. */
export function getRatingDistribution(reviews: Review[]): { stars: number; count: number; percentage: number }[] {
  const total = reviews.length;
  const distribution: { stars: number; count: number; percentage: number }[] = [];

  for (let i = 5; i >= 1; i--) {
    const count = reviews.filter((r) => r.rating === i).length;
    distribution.push({
      stars: i,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0,
    });
  }

  return distribution;
}

/** Get average rating from reviews. */
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

/** Check if a user has purchased a product (for verified purchase badge). */
export async function hasUserPurchasedProduct(userId: string, productId: string): Promise<boolean> {
  if (!isFirebaseConfigured) return false;
  try {
    const snap = await getDocs(
      query(
        collection(db, 'orders'),
        where('userId', '==', userId),
        where('products', 'array-contains', { productId }),
      ),
    );
    return snap.size > 0;
  } catch {
    return false;
  }
}

/** Subscribe to realtime review updates. */
export function subscribeToReviews(
  productId: string,
  callback: (reviews: Review[]) => void,
): Unsubscribe {
  if (!isFirebaseConfigured) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('productId', '==', productId), orderBy('createdAt', 'desc')),
    (snap) => {
      callback(snap.docs.map((d) => d.data() as Review));
    },
  );
}
