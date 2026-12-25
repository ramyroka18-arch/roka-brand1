'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, TrendingUp, Clock, Mic } from 'lucide-react';
import { useSearchHistory } from '@/lib/hooks/use-search-history';
import { useI18n } from '@/lib/context/i18n-context';
import { searchProducts } from '@/lib/supabase/product-service';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';

const popularSearches = ['Abaya', 'Perfume', 'Lipstick', 'Hijab', 'Serum', 'Handbag', 'Heels', 'Oud'];
const popularSearchesAr = ['عباية', 'عطر', 'أحمر شفاه', 'حجاب', 'سيروم', 'حقيبة', 'كعب', 'عود'];
const trendingSearches = ['Oud Royal', '24K Gold Serum', 'Velvet Gown', 'Silk Abaya', 'Matte Lipstick'];

/**
 * Levenshtein distance for typo tolerance.
 * Returns the edit distance between two strings.
 */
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
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/**
 * Check if query is a typo of any word in the text.
 * Tolerates 1-2 character differences.
 */
function isTypoMatch(query: string, text: string): boolean {
  const queryLower = query.toLowerCase();
  const textLower = text.toLowerCase();
  if (textLower.includes(queryLower)) return true;
  const words = textLower.split(/\s+/);
  for (const word of words) {
    if (word.length < 3) continue;
    const dist = levenshtein(queryLower, word);
    if (dist <= 2 && dist / Math.max(queryLower.length, word.length) < 0.4) return true;
  }
  return false;
}

export function SmartSearch({ onClose }: { onClose?: () => void }) {
  const router = useRouter();
  const { lang } = useI18n();
  const isAr = lang === 'ar';
  const { history, addSearch, removeSearch, clearHistory } = useSearchHistory();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  // Debounced search with typo tolerance
  const performSearch = useCallback(async (term: string) => {
    if (!term.trim()) {
      setSuggestions([]);
      return;
    }
    setLoading(true);
    try {
      const results = await searchProducts(term, 6);
      // Apply client-side typo tolerance filter to boost fuzzy matches
      const fuzzy = results.filter((p) =>
        isTypoMatch(term, p.name) ||
        isTypoMatch(term, p.brand) ||
        (p.nameAr && isTypoMatch(term, p.nameAr)) ||
        p.tags.some((t) => isTypoMatch(term, t))
      );
      // Merge: fuzzy matches first, then all results
      const merged = [...fuzzy, ...results.filter((r) => !fuzzy.includes(r))];
      setSuggestions(merged.slice(0, 6));
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => performSearch(query), 250);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, performSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addSearch(query);
    router.push(`/products?q=${encodeURIComponent(query)}`);
    setIsOpen(false);
    onClose?.();
  };

  const handleSuggestionClick = (term: string) => {
    setQuery(term);
    addSearch(term);
    router.push(`/products?q=${encodeURIComponent(term)}`);
    setIsOpen(false);
    onClose?.();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
            onFocus={() => setIsOpen(true)}
            placeholder={isAr ? 'ابحث عن فساتين، عبايات، عطور، ميكب...' : 'Search dresses, abayas, perfumes, makeup...'}
            className="pl-10 pr-10 rounded-full"
          />
          <button
            type="button"
            onClick={() => setIsOpen((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Voice search (architecture ready)"
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[480px] overflow-y-auto rounded-2xl border border-border/60 glass-strong p-4 shadow-xl animate-scale-in">
          {/* Loading indicator */}
          {loading && query && (
            <div className="py-2 text-center">
              <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          )}

          {/* Product suggestions */}
          {query && !loading && suggestions.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Products</p>
              <div className="space-y-1">
                {suggestions.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSuggestionClick(p.name)}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-muted transition-colors"
                  >
                    {p.images[0] && (
                      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                      </span>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.brand}</p>
                    </div>
                    <span className="text-xs font-semibold text-primary">{p.price} EGP</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Recent searches */}
          {!query && history.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recent Searches</p>
                <button onClick={clearHistory} className="text-xs text-primary hover:underline">Clear</button>
              </div>
              <div className="space-y-1">
                {history.map((term) => (
                  <div key={term} className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-muted transition-colors group">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                    <button onClick={() => handleSuggestionClick(term)} className="flex-1 text-left text-sm">{term}</button>
                    <button onClick={() => removeSearch(term)} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" aria-label={`Remove ${term}`}>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trending searches */}
          {!query && (
            <div className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-primary" /> Trending Now
              </p>
              <div className="space-y-1">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => handleSuggestionClick(term)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted transition-colors"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                      {trendingSearches.indexOf(term) + 1}
                    </span>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular searches */}
          {!query && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term, i) => (
                  <button
                    key={term}
                    onClick={() => handleSuggestionClick(term)}
                    className="flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium hover:border-primary/40 transition-colors"
                  >
                    <TrendingUp className="h-3 w-3 text-primary" />
                    {term}
                    <span className="text-muted-foreground/60 text-[10px]">· {popularSearchesAr[i]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {query && !loading && suggestions.length === 0 && (
            <div className="py-6 text-center">
              <p className="text-sm text-muted-foreground">No products found for &quot;{query}&quot;</p>
              <p className="mt-1 text-xs text-muted-foreground">Try a different search term or check spelling</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
