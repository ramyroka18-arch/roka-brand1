'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { useWishlist } from '@/lib/context/wishlist-context';
import { products } from '@/lib/data/products';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const { ids, remove } = useWishlist();
  const wished = products.filter((p) => ids.includes(p.id));

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <div className="flex items-center gap-3">
          <Heart className="h-7 w-7 text-accent" />
          <h1 className="font-display text-3xl font-bold lg:text-4xl">My Wishlist</h1>
          <span className="text-sm text-muted-foreground">({wished.length} items)</span>
        </div>

        {wished.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {wished.map((p, i) => (
              <div key={p.id} className="relative">
                <ProductCard product={p} index={i} />
                <button
                  onClick={() => remove(p.id)}
                  className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-destructive text-white opacity-0 transition-opacity hover:bg-destructive/90 group-hover:opacity-100"
                  aria-label="Remove from wishlist"
                  style={{ opacity: 1 }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center justify-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Heart className="h-9 w-9 text-muted-foreground" />
            </div>
            <p className="mt-6 text-lg font-medium">Your wishlist is empty</p>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              Tap the heart icon on any product to save it here for later.
            </p>
            <Button asChild className="mt-6 rounded-full">
              <Link href="/products">
                <ShoppingBag className="mr-2 h-4 w-4" /> Start Shopping
              </Link>
            </Button>
          </div>
        )}
      </div>
    </PageShell>
  );
}
