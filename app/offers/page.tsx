import { Sparkles } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { getOffers } from '@/lib/data/products';

export const metadata = { title: 'Offers' };

export default function OffersPage() {
  const offers = getOffers();

  return (
    <PageShell>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 luxury-gradient" />
        <div className="absolute inset-0 bg-luxury-radial" />
        <div className="relative mx-auto max-w-[1600px] px-4 lg:px-8 py-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5 text-xs font-semibold text-gold">
            <Sparkles className="h-3.5 w-3.5" /> Limited Time Offers
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold lg:text-5xl">Up to 40% Off</h1>
          <p className="mt-4 max-w-xl mx-auto text-foreground/70">
            Indulge in luxury for less. Shop our exclusive collection of premium products at exceptional prices.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {offers.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </PageShell>
  );
}
