'use client';

import { useRecentlyViewed } from '@/lib/hooks/use-recently-viewed';
import { products } from '@/lib/data/products';
import { ProductCard } from '@/components/product/product-card';
import { SectionHeading } from '@/components/home/section-heading';

export function RecentlyViewed() {
  const { ids, hydrated } = useRecentlyViewed();

  if (!hydrated || ids.length === 0) return null;

  const items = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 5);

  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
      <SectionHeading title="Recently Viewed" subtitle="Pick up where you left off" />
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
