'use client';

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

type WishlistContextValue = {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  remove: (id: string) => void;
  count: number;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = 'roka-wishlist';

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }, [ids, hydrated]);

  const value = useMemo<WishlistContextValue>(() => {
    const has = (id: string) => ids.includes(id);
    const toggle = (id: string) => {
      setIds((prev) => {
        if (prev.includes(id)) {
          toast({ title: 'Removed from wishlist' });
          return prev.filter((x) => x !== id);
        }
        toast({ title: 'Added to wishlist' });
        return [...prev, id];
      });
    };
    const remove = (id: string) => setIds((prev) => prev.filter((x) => x !== id));
    return { ids, toggle, has, remove, count: ids.length };
  }, [ids, toast]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
