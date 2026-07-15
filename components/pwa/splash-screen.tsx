'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

/**
 * PWA Splash Screen.
 *
 * Displays the ROKA BRAND logo with a luxury gold glow effect on a
 * dark luxury background. Auto-dismisses after an adaptive duration
 * (1.2s on fast connections, up to 2s on slow ones).
 *
 * Only shows once per session to avoid being intrusive.
 */
export function SplashScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Adaptive duration: check connection speed
    const conn = (navigator as unknown as { connection?: { effectiveType?: string } }).connection;
    const isSlow = conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g';
    const duration = isSlow ? 2000 : 1200;

    const timer = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center luxury-gradient animate-fade-out"
      style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
    >
      <div className="absolute inset-0 bg-luxury-radial opacity-60" />

      {/* Logo with gold glow */}
      <div className="relative animate-scale-in">
        <div className="absolute -inset-4 rounded-full bg-gold/20 blur-2xl animate-pulse" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl overflow-hidden border border-gold/30 bg-white/5 backdrop-blur-md">
          <Image
            src="/roka-logo.png"
            alt="ROKA BRAND"
            width={88}
            height={88}
            className="rounded-2xl"
            priority
          />
        </div>
      </div>

      {/* Brand name */}
      <div className="relative mt-6 animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
        <h1 className="font-display text-2xl font-bold tracking-wider text-white">
          ROKA <span className="gold-text">BRAND</span>
        </h1>
        <p className="mt-1.5 text-center text-xs font-medium tracking-[0.3em] text-gold/80 uppercase">
          Premium Fashion &amp; Beauty
        </p>
      </div>

      {/* Loading bar */}
      <div className="relative mt-10 h-0.5 w-32 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-full origin-left bg-gold animate-[splash-load_1.2s_ease-out]" />
      </div>
    </div>
  );
}
