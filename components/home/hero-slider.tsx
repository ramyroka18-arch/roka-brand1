'use client';

import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Slide = {
  image: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  cta: { label: string; href: string };
};

const slides: Slide[] = [
  {
    image: 'https://images.pexels.com/photos/33366460/pexels-photo-33366460/free-photo-of-elegant-woman-in-red-velvet-dress-smiling.jpeg?auto=compress&cs=tinysrgb&w=1600',
    badge: 'Egypt\'s Premium Fashion & Beauty',
    title: 'Where every woman finds her',
    highlight: 'signature',
    description: 'Discover curated luxury — from elegant abayas and hijabs to original perfumes, makeup, and skincare. One destination, endless elegance.',
    cta: { label: 'Shop Now', href: '/products' },
  },
  {
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=1600',
    badge: 'Original Perfumes & Musk',
    title: 'Scents that define',
    highlight: 'your presence',
    description: 'Explore our exclusive collection of original perfumes, oud, and musk. Long-lasting, unforgettable, and 100% authentic.',
    cta: { label: 'Shop Perfumes', href: '/categories/perfumes' },
  },
  {
    image: 'https://images.pexels.com/photos/9880858/pexels-photo-9880858.jpeg?auto=compress&cs=tinysrgb&w=1600',
    badge: 'Modest Luxury Collection',
    title: 'Elegance in every',
    highlight: 'thread',
    description: 'Premium abayas, hijabs, khimar, and niqab — crafted with the finest materials for the woman who values both modesty and luxury.',
    cta: { label: 'Shop Modest Wear', href: '/categories/abayas' },
  },
  {
    image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=1600',
    badge: 'Original Makeup & Skincare',
    title: 'Beauty that',
    highlight: 'radiates',
    description: 'From 24K gold serums to luxury matte lipsticks — discover original makeup and skincare curated for the modern woman.',
    cta: { label: 'Shop Beauty', href: '/categories/makeup' },
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[520px] sm:h-[560px] lg:h-[640px]">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000',
              i === current ? 'opacity-100' : 'opacity-0 pointer-events-none',
            )}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

            <div className="relative mx-auto flex h-full max-w-[1600px] items-center px-14 sm:px-16 lg:px-20">
              <div className="max-w-xl animate-fade-up" key={`content-${current}-${i}`}>
                <div className={cn('inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold', i !== current && 'opacity-0')}>
                  <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                  {slide.badge}
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                  {slide.title}{' '}
                  <span className="gold-text">{slide.highlight}</span>
                </h2>
                <p className="mt-4 max-w-md text-sm text-foreground/70 lg:text-base">
                  {slide.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="rounded-full px-7">
                    <Link href={slide.cta.href}>
                      {slide.cta.label} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full px-7 border-gold/40 text-gold hover:bg-gold/10 hover:text-gold">
                    <Link href="/offers">View Offers</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full glass-strong text-foreground hover:bg-primary hover:text-white transition-colors lg:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full glass-strong text-foreground hover:bg-primary hover:text-white transition-colors lg:right-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                'h-2 rounded-full transition-all',
                i === current ? 'w-8 bg-primary' : 'w-2 bg-white/40 hover:bg-white/60',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
