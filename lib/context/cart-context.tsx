'use client';

import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

type CartContextValue = {
  items: CartItem[];
  savedItems: CartItem[];
  addItem: (product: Product, opts?: { size?: string; color?: string; quantity?: number }) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clear: () => void;
  saveForLater: (productId: string, size?: string, color?: string) => void;
  moveToCart: (productId: string, size?: string, color?: string) => void;
  removeSaved: (productId: string, size?: string, color?: string) => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'roka-cart';
const SAVED_KEY = 'roka-saved-items';

function sameLine(a: CartItem, productId: string, size?: string, color?: string) {
  return a.productId === productId && a.size === size && a.color === color;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
      const savedRaw = localStorage.getItem(SAVED_KEY);
      if (savedRaw) setSavedItems(JSON.parse(savedRaw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedItems));
    } catch {
      /* ignore */
    }
  }, [savedItems, hydrated]);

  const value = useMemo<CartContextValue>(() => {
    const addItem: CartContextValue['addItem'] = (product, opts) => {
      const size = opts?.size;
      const color = opts?.color;
      const quantity = opts?.quantity ?? 1;
      setItems((prev) => {
        const existing = prev.find((i) => sameLine(i, product.id, size, color));
        if (existing) {
          return prev.map((i) =>
            sameLine(i, product.id, size, color)
              ? { ...i, quantity: i.quantity + quantity }
              : i,
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.images[0],
            size,
            color,
            quantity,
          },
        ];
      });
      toast({ title: 'Added to cart', description: product.name });
    };

    const removeItem: CartContextValue['removeItem'] = (productId, size, color) => {
      setItems((prev) => prev.filter((i) => !sameLine(i, productId, size, color)));
    };

    const updateQuantity: CartContextValue['updateQuantity'] = (productId, quantity, size, color) => {
      if (quantity <= 0) {
        removeItem(productId, size, color);
        return;
      }
      setItems((prev) =>
        prev.map((i) =>
          sameLine(i, productId, size, color) ? { ...i, quantity } : i,
        ),
      );
    };

    const clear = () => setItems([]);

    const saveForLater: CartContextValue['saveForLater'] = (productId, size, color) => {
      const item = items.find((i) => sameLine(i, productId, size, color));
      if (!item) return;
      setSavedItems((prev) => {
        if (prev.some((i) => sameLine(i, productId, size, color))) return prev;
        return [...prev, item];
      });
      setItems((prev) => prev.filter((i) => !sameLine(i, productId, size, color)));
      toast({ title: 'Saved for later', description: item.name });
    };

    const moveToCart: CartContextValue['moveToCart'] = (productId, size, color) => {
      const item = savedItems.find((i) => sameLine(i, productId, size, color));
      if (!item) return;
      setItems((prev) => {
        const existing = prev.find((i) => sameLine(i, productId, size, color));
        if (existing) {
          return prev.map((i) =>
            sameLine(i, productId, size, color) ? { ...i, quantity: i.quantity + item.quantity } : i,
          );
        }
        return [...prev, item];
      });
      setSavedItems((prev) => prev.filter((i) => !sameLine(i, productId, size, color)));
      toast({ title: 'Moved to cart', description: item.name });
    };

    const removeSaved: CartContextValue['removeSaved'] = (productId, size, color) => {
      setSavedItems((prev) => prev.filter((i) => !sameLine(i, productId, size, color)));
    };

    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return { items, savedItems, addItem, removeItem, updateQuantity, clear, saveForLater, moveToCart, removeSaved, count, subtotal };
  }, [items, savedItems, toast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
