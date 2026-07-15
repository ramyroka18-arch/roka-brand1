/**
 * AI Recommendation Engine.
 *
 * Generates personalized product recommendations based on:
 *  - Browsing history (recently viewed)
 *  - Wishlist items
 *  - Purchase history
 *  - Favorite categories and colors
 *  - Trending and seasonal products
 *
 * The engine uses a weighted scoring algorithm: products are scored
 * by category match, color match, brand match, price range affinity,
 * and trending weight. The top N products are returned.
 *
 * Architecture is prepared for future AI improvements — the scoring
 * weights can be tuned or replaced with a server-side ML model
 * without changing the public API.
 */

import { products, getProductBySlug } from '@/lib/data/products';
import type { Product } from '@/lib/types';

export interface CustomerPreferences {
  recentlyViewed: string[];
  wishlist: string[];
  purchased: string[];
  favoriteCategories: string[];
  favoriteColors: string[];
  favoriteBrands: string[];
  priceRange: { min: number; max: number };
}

const emptyPrefs: CustomerPreferences = {
  recentlyViewed: [],
  wishlist: [],
  purchased: [],
  favoriteCategories: [],
  favoriteColors: [],
  favoriteBrands: [],
  priceRange: { min: 0, max: 5000 },
};

/** Build customer preferences from their activity. */
export function buildCustomerPreferences(activity: {
  recentlyViewed?: string[];
  wishlist?: string[];
  purchased?: string[];
}): CustomerPreferences {
  const recentlyViewed = activity.recentlyViewed ?? [];
  const wishlist = activity.wishlist ?? [];
  const purchased = activity.purchased ?? [];

  const allIds = [...recentlyViewed, ...wishlist, ...purchased];
  const interactedProducts = allIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);

  if (interactedProducts.length === 0) return emptyPrefs;

  // Category frequency
  const catCounts: Record<string, number> = {};
  const colorCounts: Record<string, number> = {};
  const brandCounts: Record<string, number> = {};
  let minPrice = Infinity;
  let maxPrice = 0;

  for (const p of interactedProducts) {
    catCounts[p.category] = (catCounts[p.category] ?? 0) + 1;
    for (const c of p.colors) colorCounts[c] = (colorCounts[c] ?? 0) + 1;
    brandCounts[p.brand] = (brandCounts[p.brand] ?? 0) + 1;
    if (p.price < minPrice) minPrice = p.price;
    if (p.price > maxPrice) maxPrice = p.price;
  }

  const favoriteCategories = Object.entries(catCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => cat);

  const favoriteColors = Object.entries(colorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([color]) => color);

  const favoriteBrands = Object.entries(brandCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([brand]) => brand);

  return {
    recentlyViewed,
    wishlist,
    purchased,
    favoriteCategories,
    favoriteColors,
    favoriteBrands,
    priceRange: {
      min: minPrice === Infinity ? 0 : Math.floor(minPrice * 0.7),
      max: maxPrice === 0 ? 5000 : Math.ceil(maxPrice * 1.3),
    },
  };
}

/** Score a product against customer preferences. */
function scoreProduct(product: Product, prefs: CustomerPreferences): number {
  let score = 0;

  // Exclude already interacted products
  if (prefs.recentlyViewed.includes(product.id)) score -= 5;
  if (prefs.wishlist.includes(product.id)) score -= 10;
  if (prefs.purchased.includes(product.id)) score -= 15;

  // Category match (strongest signal)
  if (prefs.favoriteCategories.includes(product.category)) score += 10;

  // Color match
  const hasFavColor = product.colors.some((c) => prefs.favoriteColors.includes(c));
  if (hasFavColor) score += 5;

  // Brand match
  if (prefs.favoriteBrands.includes(product.brand)) score += 4;

  // Price range match
  if (product.price >= prefs.priceRange.min && product.price <= prefs.priceRange.max) score += 3;

  // Trending/featured boost
  if (product.isTrending) score += 2;
  if (product.isFeatured) score += 1;
  if (product.isBestSeller) score += 2;
  if (product.isNewArrival) score += 1;

  // Discount boost (people who shop deals like deals)
  if ((product.discount ?? 0) > 0) score += 1;

  // Out of stock penalty
  if (!product.inStock || product.stockCount === 0) score -= 8;

  return score;
}

/** Get personalized "For You" recommendations. */
export function getForYouRecommendations(prefs: CustomerPreferences, limit = 12): Product[] {
  if (prefs.favoriteCategories.length === 0 && prefs.recentlyViewed.length === 0) {
    // Cold start — return trending + best sellers
    return products
      .filter((p) => p.inStock && p.stockCount > 0)
      .sort((a, b) => {
        const scoreA = (a.isTrending ? 3 : 0) + (a.isBestSeller ? 2 : 0) + (a.isNewArrival ? 1 : 0);
        const scoreB = (b.isTrending ? 3 : 0) + (b.isBestSeller ? 2 : 0) + (b.isNewArrival ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, limit);
  }

  return products
    .filter((p) => p.inStock && p.stockCount > 0)
    .map((p) => ({ product: p, score: scoreProduct(p, prefs) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.product);
}

/** Get "Customers Also Bought" — products frequently bought together. */
export function getCustomersAlsoBought(productId: string, limit = 6): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  return products
    .filter((p) => p.id !== productId && p.inStock)
    .filter((p) => p.category === product.category || p.tags.some((t) => product.tags.includes(t)))
    .sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
    .slice(0, limit);
}

/** Get "You May Like" — based on a product the user is viewing. */
export function getYouMayLike(productId: string, limit = 6): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  return products
    .filter((p) => p.id !== productId && p.inStock)
    .map((p) => ({
      product: p,
      score:
        (p.category === product.category ? 5 : 0) +
        (p.colors.some((c) => product.colors.includes(c)) ? 3 : 0) +
        (p.brand === product.brand ? 2 : 0) +
        (p.tags.some((t) => product.tags.includes(t)) ? 2 : 0) +
        (Math.abs(p.price - product.price) < 500 ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.product);
}

/** Get "Complete The Look" — outfit recommendations for fashion products. */
export function getCompleteTheLook(productId: string, limit = 5): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  // Determine complementary categories
  const outfitMap: Record<string, string[]> = {
    dresses: ['bags', 'shoes', 'accessories', 'perfumes'],
    abayas: ['hijabs', 'shoes', 'accessories', 'perfumes'],
    fashion: ['bags', 'shoes', 'accessories', 'perfumes'],
    'home-wear': ['accessories', 'perfumes', 'skincare'],
  };

  const complementaryCats = outfitMap[product.category] ?? ['accessories', 'perfumes', 'bags'];
  const result: Product[] = [];

  for (const cat of complementaryCats) {
    const match = products
      .filter((p) => p.category === cat && p.inStock && p.id !== productId)
      .sort((a, b) => {
        const colorMatchA = a.colors.some((c) => product.colors.includes(c)) ? 1 : 0;
        const colorMatchB = b.colors.some((c) => product.colors.includes(c)) ? 1 : 0;
        return colorMatchB - colorMatchA;
      })[0];
    if (match) result.push(match);
  }

  return result.slice(0, limit);
}

/** Get "Frequently Bought Together" — bundle recommendations. */
export function getFrequentlyBoughtTogether(productId: string, limit = 3): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];

  return products
    .filter((p) => p.id !== productId && p.inStock)
    .filter((p) => {
      // Same category accessories or complementary categories
      if (product.category === 'dresses' && ['shoes', 'bags', 'accessories'].includes(p.category)) return true;
      if (product.category === 'perfumes' && ['makeup', 'skincare'].includes(p.category)) return true;
      if (product.category === 'makeup' && ['skincare', 'beauty-tools'].includes(p.category)) return true;
      return p.category === product.category && p.tags.some((t) => product.tags.includes(t));
    })
    .sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
    .slice(0, limit);
}

/** Get seasonal products based on current month. */
export function getSeasonalProducts(limit = 8): Product[] {
  const month = new Date().getMonth();
  const season =
    month >= 2 && month <= 4 ? 'spring' :
    month >= 5 && month <= 7 ? 'summer' :
    month >= 8 && month <= 10 ? 'autumn' : 'winter';

  const seasonTags: Record<string, string[]> = {
    spring: ['spring', 'floral', 'light', 'pastel'],
    summer: ['summer', 'beach', 'light', 'cotton', 'linen'],
    autumn: ['autumn', 'warm', 'knit', 'coat'],
    winter: ['winter', 'warm', 'velvet', 'wool', 'coat'],
  };

  const tags = seasonTags[season] ?? [];
  const seasonal = products.filter((p) => p.tags.some((t) => tags.includes(t)) && p.inStock);

  if (seasonal.length < limit) {
    // Fill with trending if not enough seasonal
    const fillers = products
      .filter((p) => p.inStock && !seasonal.includes(p) && p.isTrending)
      .slice(0, limit - seasonal.length);
    return [...seasonal, ...fillers];
  }

  return seasonal.slice(0, limit);
}

/** Get similar products to a wishlist item (for Wishlist AI). */
export function getSimilarToWishlist(wishlistIds: string[], limit = 8): Product[] {
  const wishlistProducts = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);

  if (wishlistProducts.length === 0) return [];

  const categories = new Set(wishlistProducts.map((p) => p.category));
  const colors = new Set(wishlistProducts.flatMap((p) => p.colors));

  return products
    .filter((p) => p.inStock && !wishlistIds.includes(p.id))
    .map((p) => ({
      product: p,
      score:
        (categories.has(p.category) ? 5 : 0) +
        (p.colors.some((c) => colors.has(c)) ? 3 : 0) +
        (p.isTrending ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.product);
}

/** Get cart recommendations — products to add before checkout. */
export function getCartRecommendations(cartProductIds: string[], limit = 4): Product[] {
  if (cartProductIds.length === 0) {
    return products.filter((p) => p.isBestSeller && p.inStock).slice(0, limit);
  }

  const cartProducts = cartProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => p !== undefined);

  const cartCategories = new Set(cartProducts.map((p) => p.category));

  // Recommend complementary categories
  const complementary: Record<string, string[]> = {
    dresses: ['accessories', 'shoes', 'bags', 'perfumes'],
    abayas: ['hijabs', 'accessories', 'perfumes'],
    makeup: ['skincare', 'beauty-tools'],
    perfumes: ['makeup', 'skincare'],
  };

  const targetCats: string[] = [];
  cartCategories.forEach((cat) => {
    (complementary[cat] ?? []).forEach((c) => { if (!targetCats.includes(c)) targetCats.push(c); });
  });

  return products
    .filter((p) => p.inStock && !cartProductIds.includes(p.id) && targetCats.includes(p.category))
    .sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
    .slice(0, limit);
}
