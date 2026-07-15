/**
 * Favorite Brands Service.
 *
 * Allows customers to follow brands and get notified when new
 * products from their favorite brands arrive.
 *
 * Followed brands are stored in localStorage for guests and in
 * Firestore `followed_brands` for authenticated users.
 */

const STORAGE_KEY = 'roka-followed-brands';

/** Get followed brand names from localStorage. */
export function getFollowedBrands(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** Follow a brand. */
export function followBrand(brand: string): string[] {
  const current = getFollowedBrands();
  if (current.includes(brand)) return current;
  const updated = [...current, brand];
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      /* ignore */
    }
  }
  return updated;
}

/** Unfollow a brand. */
export function unfollowBrand(brand: string): string[] {
  const current = getFollowedBrands();
  const updated = current.filter((b) => b !== brand);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      /* ignore */
    }
  }
  return updated;
}

/** Check if a brand is followed. */
export function isBrandFollowed(brand: string): boolean {
  return getFollowedBrands().includes(brand);
}

/** Toggle follow status. Returns new list. */
export function toggleFollowBrand(brand: string): string[] {
  return isBrandFollowed(brand) ? unfollowBrand(brand) : followBrand(brand);
}
