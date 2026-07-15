'use client';

import { useEffect, useState } from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { ProductCard } from '@/components/product/product-card';
import { SectionHeading } from '@/components/home/section-heading';
import { useRecentlyViewed } from '@/lib/hooks/use-recently-viewed';
import { buildCustomerPreferences, getForYouRecommendations, getSeasonalProducts } from '@/lib/services/ai-recommendation-service';
import type { Product } from '@/lib/types';
import { useWishlist } from '@/lib/context/wishlist-context';

export function PersonalizedForYou() {
  const { ids: recentlyViewedIds } = useRecentlyViewed();
  const { ids: wishlistIds } = useWishlist();
  const [products, setProducts] = useState<Product[]>([]);
  const [isPersonalized, setIsPersonalized] = useState(false);

  useEffect(() => {
    const prefs = buildCustomerPreferences({
      recentlyViewed: recentlyViewedIds,
      wishlist: wishlistIds,
    });

    const hasData = recentlyViewedIds.length > 0 || wishlistIds.length > 0;
    setIsPersonalized(hasData);

    if (hasData) {
      setProducts(getForYouRecommendations(prefs, 12));
    } else {
      // Cold start — show seasonal + trending
      setProducts(getSeasonalProducts(12));
    }
  }, [recentlyViewedIds, wishlistIds]);

  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
      <SectionHeading
        title={isPersonalized ? 'For You' : 'Trending Now'}
        subtitle={isPersonalized ? 'Personalized picks based on your activity' : 'Popular products this season'}
        href="/products"
      />
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 3xl:grid-cols-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
