import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Truck, ShieldCheck, RefreshCw, Headphones, TrendingUp, Flame } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { HeroSlider } from '@/components/home/hero-slider';
import { FlashSaleCountdown } from '@/components/home/flash-sale-countdown';
import { SectionHeading } from '@/components/home/section-heading';
import { Newsletter } from '@/components/home/newsletter';
import { PromoCards } from '@/components/home/promo-cards';
import { RecentlyViewed } from '@/components/home/recently-viewed';
import { PersonalizedForYou } from '@/components/home/personalized-for-you';
import { categories } from '@/lib/data/categories';
import {
  getBestSellers,
  getNewArrivals,
  getOffers,
  getTrending,
  getFeatured,
  getTodaysDeals,
  getAllBrands,
} from '@/lib/data/products';
import { Button } from '@/components/ui/button';

const valueProps = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over EGP 1,500' },
  { icon: ShieldCheck, title: 'Authentic Only', desc: '100% original products' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '14-day return policy' },
  { icon: Headphones, title: '24/7 Support', desc: 'Always here for you' },
];

export default function HomePage() {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();
  const offers = getOffers();
  const trending = getTrending();
  const featured = getFeatured();
  const todaysDeals = getTodaysDeals();
  const flashSaleProducts = offers.slice(0, 6);
  const featuredCats = categories.filter((c) => c.featured);
  const brands = getAllBrands();

  return (
    <PageShell>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Value props */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-px lg:grid-cols-4">
            {valueProps.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="flex items-center gap-3 px-4 py-5 lg:px-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{v.title}</p>
                    <p className="text-xs text-muted-foreground">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flash Sale with Countdown */}
      <FlashSaleCountdown products={flashSaleProducts} hours={12} />

      {/* AI Assistant Banner */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-6">
        <Link
          href="/ai-assistant"
          className="group relative flex items-center justify-between overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 p-6 transition-all hover:border-primary/50 hover:shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-lg font-bold">AI Shopping Assistant</p>
              <p className="text-sm text-muted-foreground">Get personalized recommendations from our AI stylist</p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
        </Link>
      </section>

      {/* Personalized For You */}
      <PersonalizedForYou />

      {/* Categories */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-14">
        <SectionHeading
          title="Shop by Category"
          subtitle="Find exactly what you're looking for"
          href="/categories"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {featuredCats.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-border/60 animate-fade-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-lg">{cat.icon}</p>
                <p className="mt-1 text-sm font-semibold text-white">{cat.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Today's Deals */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <SectionHeading
          title="Today's Deals"
          subtitle="Handpicked offers just for today"
          href="/offers"
          linkLabel="View all deals"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {todaysDeals.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <SectionHeading
          title="Best Sellers"
          subtitle="Loved by thousands of women"
          href="/products?filter=bestseller"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {bestSellers.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Promo Cards — Seasonal Collections */}
      <PromoCards />

      {/* Trending */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <SectionHeading
          title="Trending Now"
          subtitle="What everyone's talking about"
          href="/products?filter=trending"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {trending.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Offers banner */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-14">
        <div className="relative overflow-hidden rounded-3xl luxury-gradient p-8 lg:p-14">
          <div className="absolute inset-0 bg-luxury-radial opacity-60" />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
                <Sparkles className="h-3.5 w-3.5" /> Limited Time
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold lg:text-4xl">Up to 40% Off</h2>
              <p className="mt-2 max-w-md text-foreground/70">
                Indulge in luxury for less. Shop our exclusive offers on fashion, beauty, and perfumes before they're gone.
              </p>
            </div>
            <Button asChild size="lg" className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90 px-8">
              <Link href="/offers">Shop Offers</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <SectionHeading
          title="New Arrivals"
          subtitle="The latest in luxury"
          href="/products?filter=new"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {newArrivals.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <SectionHeading
          title="Featured Collections"
          subtitle="Curated picks from our editors"
          href="/products?filter=featured"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {featured.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Special Offers grid */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <SectionHeading
          title="Special Offers"
          subtitle="Premium products, exceptional prices"
          href="/offers"
        />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {offers.slice(0, 5).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Brands Section */}
      <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-10">
        <SectionHeading title="Our Brands" subtitle="Trusted names in luxury" />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:gap-6">
          {brands.map((brand, i) => (
            <div
              key={brand}
              className="flex h-20 w-40 items-center justify-center rounded-2xl border border-border/60 bg-card px-6 text-center text-sm font-medium text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors animate-fade-up"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      <RecentlyViewed />

      {/* Newsletter */}
      <Newsletter />
    </PageShell>
  );
}
