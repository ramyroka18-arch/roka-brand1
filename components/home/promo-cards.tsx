import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

type PromoCard = {
  title: string;
  description: string;
  image: string;
  href: string;
  cta: string;
};

const promos: PromoCard[] = [
  {
    title: 'Seasonal Collection',
    description: 'Summer-ready dresses and accessories curated for the season.',
    image: 'https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=800',
    href: '/categories/dresses',
    cta: 'Explore Summer',
  },
  {
    title: 'The Fragrance Edit',
    description: 'Discover our most-loved perfumes, oud, and musk collections.',
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=800',
    href: '/categories/perfumes',
    cta: 'Shop Fragrances',
  },
  {
    title: 'Modest Luxury',
    description: 'Premium abayas, hijabs, and khimar — elegance in every thread.',
    image: 'https://images.pexels.com/photos/9880858/pexels-photo-9880858.jpeg?auto=compress&cs=tinysrgb&w=800',
    href: '/categories/abayas',
    cta: 'Shop Modest Wear',
  },
];

export function PromoCards() {
  return (
    <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-10">
      <div className="grid gap-5 md:grid-cols-3">
        {promos.map((promo, i) => (
          <Link
            key={promo.title}
            href={promo.href}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border/60 animate-fade-up sm:aspect-[4/3] md:aspect-[3/4]"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <Image
              src={promo.image}
              alt={promo.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-xl font-bold text-white">{promo.title}</h3>
              <p className="mt-1.5 text-sm text-white/70 line-clamp-2">{promo.description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold">
                {promo.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
