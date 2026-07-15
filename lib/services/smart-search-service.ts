/**
 * Smart Search Service.
 *
 * Provides intelligent product search with:
 *  - Fuzzy matching (handles typos)
 *  - Partial search
 *  - Arabic ↔ English transliteration (basic)
 *  - Instant suggestions
 *  - Trending searches
 *  - Voice search architecture (returns voice-ready query)
 *
 * The fuzzy matching uses Levenshtein distance for typo tolerance.
 * Arabic support maps common Arabic fashion terms to English.
 */

import { products } from '@/lib/data/products';
import type { Product } from '@/lib/types';

// Arabic → English term mapping for fashion/beauty
const arabicMap: Record<string, string> = {
  'فستان': 'dress',
  'عباية': 'abaya',
  'حجاب': 'hijab',
  'حجابات': 'hijab',
  'عطر': 'perfume',
  'مكياج': 'makeup',
  'عناية': 'skincare',
  'حقيبة': 'bag',
  'حذاء': 'shoes',
  'ساعة': 'watch',
  'اكسسوار': 'accessories',
  'هدية': 'gift',
  'ملابس': 'fashion',
  'دريم': 'dress',
  'باج': 'bag',
  'شوز': 'shoes',
  'برفان': 'perfume',
  'كريم': 'cream',
  'روج': 'lipstick',
  'بودرة': 'powder',
};

// Trending searches (updated periodically)
const trendingSearches = [
  'Evening Gown',
  'Summer Dress',
  'Oud Perfume',
  'Silk Abaya',
  'Gold Accessories',
  'Skincare Set',
  'Lipstick',
  'Designer Bag',
];

/** Levenshtein distance for fuzzy matching. */
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
    }
  }

  return dp[m][n];
}

/** Normalize a search query — handles Arabic, typos, partial matches. */
export function normalizeQuery(query: string): string {
  let q = query.trim().toLowerCase();

  // Check if query is Arabic — map to English equivalent
  for (const [arabic, english] of Object.entries(arabicMap)) {
    if (q.includes(arabic)) {
      q = q.replace(arabic, english);
    }
  }

  return q;
}

/** Smart search with fuzzy matching. Returns scored results. */
export function smartSearch(query: string, max = 20): Product[] {
  const normalized = normalizeQuery(query);
  if (!normalized) return [];

  const terms = normalized.split(/\s+/).filter(Boolean);

  const scored = products.map((product) => {
    const name = product.name.toLowerCase();
    const brand = product.brand.toLowerCase();
    const category = product.category.toLowerCase();
    const tags = product.tags.join(' ').toLowerCase();
    const haystack = `${name} ${brand} ${category} ${tags}`;

    let score = 0;

    for (const term of terms) {
      // Exact match in name — highest score
      if (name.includes(term)) score += 10;

      // Exact match in other fields
      if (brand.includes(term)) score += 5;
      if (category.includes(term)) score += 5;
      if (tags.includes(term)) score += 3;

      // Partial match in haystack
      if (haystack.includes(term)) score += 2;

      // Fuzzy match — check each word in haystack
      const words = haystack.split(/\s+/);
      for (const word of words) {
        if (word.length < 3) continue;
        const distance = levenshtein(term, word);
        const tolerance = Math.floor(word.length / 3); // 33% typo tolerance
        if (distance <= tolerance && distance > 0) {
          score += 2;
        }
      }
    }

    // Boost trending and in-stock products
    if (product.isTrending) score += 1;
    if (product.isBestSeller) score += 1;
    if (!product.inStock) score -= 3;

    return { product, score };
  });

  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((x) => x.product);
}

/** Get instant search suggestions (autocomplete). */
export function getInstantSuggestions(query: string, max = 6): string[] {
  if (!query.trim()) return [];

  const normalized = normalizeQuery(query);
  const suggestions = new Set<string>();

  for (const product of products) {
    const name = product.name.toLowerCase();
    if (name.includes(normalized)) {
      suggestions.add(product.name);
    }
    // Match by category
    if (product.category.toLowerCase().includes(normalized)) {
      suggestions.add(product.category.charAt(0).toUpperCase() + product.category.slice(1));
    }
    // Match by brand
    if (product.brand.toLowerCase().includes(normalized)) {
      suggestions.add(product.brand);
    }
    if (suggestions.size >= max) break;
  }

  return Array.from(suggestions).slice(0, max);
}

/** Get trending searches. */
export function getTrendingSearches(): string[] {
  return trendingSearches;
}

/** Voice search — processes a voice transcript and returns search results. */
export function voiceSearch(transcript: string): Product[] {
  return smartSearch(transcript, 20);
}

/** Image search architecture — placeholder for future implementation. */
export function imageSearch(_imageData: string): Product[] {
  // Architecture prepared for future AI image search:
  // 1. Upload image to Supabase Storage
  // 2. Call an AI vision API (e.g., Google Vision, CLIP) to extract features
  // 3. Match features against product embeddings
  // 4. Return visually similar products
  return [];
}
