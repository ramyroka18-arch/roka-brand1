'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'roka-recently-viewed';
const MAX_ITEMS = 10;

/**
 * Recently viewed products hook.
 *
 * Tracks product IDs in localStorage as the user browses product
 * detail pages. Returns the list of IDs (most recent first) and a
 * `trackView` function to call when a product page is visited.
 */
export function useRecentlyViewed() {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  const trackView = useCallback((productId: string) => {
    setIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, MAX_ITEMS);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setIds([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return { ids, trackView, clearRecentlyViewed, hydrated };
}
