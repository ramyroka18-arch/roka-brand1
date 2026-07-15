'use client';

import { useMemo } from 'react';
import { ProductCard } from '@/components/product/product-card';
import { SectionHeading } from '@/components/home/section-heading';
import {
  getCustomersAlsoBought,
  getYouMayLike,
  getCompleteTheLook,
  getFrequentlyBoughtTogether,
} from '@/lib/services/ai-recommendation-service';
import type { Product } from '@/lib/types';

export function SmartRecommendations({ product }: { product: Product }) {
  const alsoBought = useMemo(() => getCustomersAlsoBought(product.id, 6), [product.id]);
  const youMayLike = useMemo(() => getYouMayLike(product.id, 6), [product.id]);
  const completeLook = useMemo(() => getCompleteTheLook(product.id, 5), [product.id]);
  const together = useMemo(() => getFrequentlyBoughtTogether(product.id, 3), [product.id]);

  if (alsoBought.length === 0 && youMayLike.length === 0 && completeLook.length === 0) return null;

  return (
    <div className="space-y-12">
      {completeLook.length > 0 && (
        <section>
          <SectionHeading title="Complete The Look" subtitle="AI-curated outfit to match this product" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {completeLook.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {together.length > 0 && (
        <section>
          <SectionHeading title="Frequently Bought Together" subtitle="Customers who bought this also bought these" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {together.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {alsoBought.length > 0 && (
        <section>
          <SectionHeading title="Customers Also Bought" subtitle="Popular picks from this category" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {alsoBought.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {youMayLike.length > 0 && (
        <section>
          <SectionHeading title="You May Like" subtitle="Similar products you might enjoy" />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {youMayLike.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
