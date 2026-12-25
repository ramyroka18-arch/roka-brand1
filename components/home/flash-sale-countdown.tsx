'use client';

import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import { ProductCard } from '@/components/product/product-card';
import { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

type TimeLeft = { hours: number; minutes: number; seconds: number };

function computeTimeLeft(endTime: number): TimeLeft {
  const diff = Math.max(0, endTime - Date.now());
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive font-display text-xl font-bold text-white tabular-nums sm:h-14 sm:w-14 sm:text-2xl">
        {String(value).padStart(2, '0')}
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

export function FlashSaleCountdown({ products, hours = 12 }: { products: Product[]; hours?: number }) {
  const [endTime] = useState(() => Date.now() + hours * 60 * 60 * 1000);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft(endTime));
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const left = computeTimeLeft(endTime);
      setTimeLeft(left);
      if (left.hours === 0 && left.minutes === 0 && left.seconds === 0) {
        setExpired(true);
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  if (expired || products.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1600px] px-4 lg:px-8 py-10">
      <div className="rounded-3xl border border-destructive/30 bg-gradient-to-r from-destructive/10 via-card to-destructive/10 p-6 lg:p-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive text-white">
              <Zap className="h-6 w-6 fill-white" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold lg:text-3xl">Flash Sale</h2>
              <p className="text-sm text-muted-foreground">Limited time — up to 40% off</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Ends in:</span>
            <div dir="ltr" className="flex items-center gap-2">
              <TimeBox value={timeLeft.hours} label="Hrs" />
              <span className={cn('font-display text-2xl font-bold text-destructive')}>:</span>
              <TimeBox value={timeLeft.minutes} label="Min" />
              <span className={cn('font-display text-2xl font-bold text-destructive')}>:</span>
              <TimeBox value={timeLeft.seconds} label="Sec" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {products.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
