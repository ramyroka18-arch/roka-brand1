/**
 * Customer Profile & Preferences Service.
 *
 * Automatically builds a customer preference profile from their
 * shopping behavior. Stores preferences in localStorage for guest
 * users and in Firestore for authenticated users.
 *
 * Tracks:
 *  - Favorite categories, colors, brands
 *  - Preferred price range
 *  - Shopping frequency
 *  - Membership level
 */

import { products } from '@/lib/data/products';
import type { Product } from '@/lib/types';

export interface CustomerProfile {
  favoriteCategories: string[];
  favoriteColors: string[];
  favoriteBrands: string[];
  preferredPriceRange: { min: number; max: number };
  shoppingFrequency: 'daily' | 'weekly' | 'monthly' | 'rare';
  totalOrders: number;
  totalSpent: number;
  membershipLevel: MembershipLevel;
  rokaCoins: number;
  joinedAt: number;
  lastActiveAt: number;
}

export type MembershipLevel = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

const PROFILE_KEY = 'roka-customer-profile';

const defaultProfile: CustomerProfile = {
  favoriteCategories: [],
  favoriteColors: [],
  favoriteBrands: [],
  preferredPriceRange: { min: 0, max: 5000 },
  shoppingFrequency: 'rare',
  totalOrders: 0,
  totalSpent: 0,
  membershipLevel: 'Bronze',
  rokaCoins: 0,
  joinedAt: Date.now(),
  lastActiveAt: Date.now(),
};

/** Load customer profile from localStorage. */
export function loadCustomerProfile(): CustomerProfile {
  if (typeof window === 'undefined') return defaultProfile;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return defaultProfile;
    return { ...defaultProfile, ...JSON.parse(raw) };
  } catch {
    return defaultProfile;
  }
}

/** Save customer profile to localStorage. */
export function saveCustomerProfile(profile: CustomerProfile): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    /* ignore */
  }
}

/** Update profile based on product interaction (view, wishlist, purchase). */
export function recordProductInteraction(
  profile: CustomerProfile,
  product: Product,
  type: 'view' | 'wishlist' | 'purchase',
): CustomerProfile {
  const weight = type === 'purchase' ? 3 : type === 'wishlist' ? 2 : 1;

  const catCounts: Record<string, number> = {};
  const colorCounts: Record<string, number> = {};
  const brandCounts: Record<string, number> = {};

  // Start from existing favorites
  profile.favoriteCategories.forEach((c) => (catCounts[c] = (catCounts[c] ?? 0) + 1));
  profile.favoriteColors.forEach((c) => (colorCounts[c] = (colorCounts[c] ?? 0) + 1));
  profile.favoriteBrands.forEach((b) => (brandCounts[b] = (brandCounts[b] ?? 0) + 1));

  // Add new interaction
  catCounts[product.category] = (catCounts[product.category] ?? 0) + weight;
  for (const c of product.colors) colorCounts[c] = (colorCounts[c] ?? 0) + weight;
  brandCounts[product.brand] = (brandCounts[product.brand] ?? 0) + weight;

  const favoriteCategories = Object.entries(catCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([cat]) => cat);

  const favoriteColors = Object.entries(colorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([color]) => color);

  const favoriteBrands = Object.entries(brandCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([brand]) => brand);

  // Update price range
  const min = Math.min(profile.preferredPriceRange.min, product.price);
  const max = Math.max(profile.preferredPriceRange.max, product.price);

  const updated: CustomerProfile = {
    ...profile,
    favoriteCategories,
    favoriteColors,
    favoriteBrands,
    preferredPriceRange: { min: Math.floor(min * 0.8), max: Math.ceil(max * 1.2) },
    lastActiveAt: Date.now(),
  };

  if (type === 'purchase') {
    updated.totalOrders += 1;
    updated.totalSpent += product.price;
    updated.rokaCoins += Math.floor(product.price / 10);
    updated.membershipLevel = computeMembershipLevel(updated.totalSpent);
  }

  return updated;
}

/** Compute membership level from total spent. */
export function computeMembershipLevel(totalSpent: number): MembershipLevel {
  if (totalSpent >= 100000) return 'Diamond';
  if (totalSpent >= 50000) return 'Platinum';
  if (totalSpent >= 25000) return 'Gold';
  if (totalSpent >= 5000) return 'Silver';
  return 'Bronze';
}

/** Get membership benefits. */
export function getMembershipBenefits(level: MembershipLevel) {
  const benefits: Record<MembershipLevel, { discount: number; freeShipping: boolean; vipOffers: boolean; earlyAccess: boolean; coinsMultiplier: number }> = {
    Bronze: { discount: 0, freeShipping: false, vipOffers: false, earlyAccess: false, coinsMultiplier: 1 },
    Silver: { discount: 5, freeShipping: false, vipOffers: false, earlyAccess: false, coinsMultiplier: 1.2 },
    Gold: { discount: 10, freeShipping: true, vipOffers: true, earlyAccess: false, coinsMultiplier: 1.5 },
    Platinum: { discount: 15, freeShipping: true, vipOffers: true, earlyAccess: true, coinsMultiplier: 2 },
    Diamond: { discount: 20, freeShipping: true, vipOffers: true, earlyAccess: true, coinsMultiplier: 3 },
  };
  return benefits[level];
}

/** Get progress to next membership level. */
export function getMembershipProgress(totalSpent: number): { current: MembershipLevel; next: MembershipLevel | null; progress: number; remaining: number } {
  const levels: { level: MembershipLevel; threshold: number }[] = [
    { level: 'Bronze', threshold: 0 },
    { level: 'Silver', threshold: 5000 },
    { level: 'Gold', threshold: 25000 },
    { level: 'Platinum', threshold: 50000 },
    { level: 'Diamond', threshold: 100000 },
  ];

  const currentIdx = levels.findIndex((l, i) =>
    totalSpent >= l.threshold && (i === levels.length - 1 || totalSpent < levels[i + 1].threshold),
  );

  const current = levels[currentIdx].level;
  const next = currentIdx < levels.length - 1 ? levels[currentIdx + 1].level : null;

  if (!next) return { current, next: null, progress: 100, remaining: 0 };

  const currentThreshold = levels[currentIdx].threshold;
  const nextThreshold = levels[currentIdx + 1].threshold;
  const progress = ((totalSpent - currentThreshold) / (nextThreshold - currentThreshold)) * 100;
  const remaining = nextThreshold - totalSpent;

  return { current, next, progress: Math.min(100, progress), remaining };
}
