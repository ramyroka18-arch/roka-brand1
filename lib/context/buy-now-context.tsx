'use client';

import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { Product } from '@/lib/types';

type BuyNowContextValue = {
  product: Product | null;
  options: { size?: string; color?: string; quantity: number };
  setBuyNow: (product: Product, opts?: { size?: string; color?: string; quantity?: number }) => void;
  clear: () => void;
};

const BuyNowContext = createContext<BuyNowContextValue | null>(null);

export function BuyNowProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [options, setOptions] = useState<{ size?: string; color?: string; quantity: number }>({ quantity: 1 });

  const value = useMemo<BuyNowContextValue>(() => ({
    product,
    options,
    setBuyNow: (p, opts) => {
      setProduct(p);
      setOptions({
        size: opts?.size,
        color: opts?.color,
        quantity: opts?.quantity ?? 1,
      });
    },
    clear: () => {
      setProduct(null);
      setOptions({ quantity: 1 });
    },
  }), [product, options]);

  return <BuyNowContext.Provider value={value}>{children}</BuyNowContext.Provider>;
}

export function useBuyNow() {
  const ctx = useContext(BuyNowContext);
  if (!ctx) throw new Error('useBuyNow must be used within BuyNowProvider');
  return ctx;
}
