'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Download, X, Sparkles, Bell, Zap, ShieldCheck } from 'lucide-react';
import { usePwaInstall } from '@/lib/hooks/use-pwa-install';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const features = [
  { icon: Zap, text: 'Faster shopping experience' },
  { icon: Bell, text: 'Instant order notifications' },
  { icon: ShieldCheck, text: 'One-tap access, offline ready' },
];

export function InstallPrompt() {
  const { canInstall, isStandalone, promptInstall, dismiss } = usePwaInstall();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (canInstall) {
      // Small delay so it doesn't feel intrusive on first load
      const timer = setTimeout(() => setVisible(true), 2500);
      return () => clearTimeout(timer);
    }
  }, [canInstall]);

  // Never show if already installed or not available
  if (isStandalone || !canInstall || !visible) return null;

  const handleInstall = async () => {
    const accepted = await promptInstall();
    if (!accepted) dismiss();
    setVisible(false);
  };

  const handleLater = () => {
    dismiss();
    setVisible(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 animate-fade-in sm:items-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleLater}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        role="dialog"
        aria-labelledby="install-title"
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gold/30 bg-card premium-shadow animate-scale-in"
      >
        {/* Close */}
        <button
          onClick={handleLater}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header — luxury gradient */}
        <div className="relative luxury-gradient p-8 pb-6 text-center">
          <div className="absolute inset-0 bg-luxury-radial opacity-50" />
          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl overflow-hidden border border-gold/30 bg-white/5 backdrop-blur-md">
              <Image src="/roka-logo.png" alt="ROKA BRAND" width={56} height={56} className="rounded-xl" priority />
            </div>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
              <Sparkles className="h-3 w-3" /> Get the App
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 pt-4">
          <h2 id="install-title" className="font-display text-xl font-bold text-center">
            Install ROKA BRAND
          </h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Install ROKA BRAND for a faster shopping experience, instant notifications and one-tap access.
          </p>

          {/* Features */}
          <div className="mt-5 space-y-2.5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.text} className="flex items-center gap-3 rounded-xl bg-muted/30 px-4 py-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium">{f.text}</span>
                </div>
              );
            })}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-col gap-2.5">
            <Button size="lg" className="w-full rounded-full bg-gold text-gold-foreground hover:bg-gold/90" onClick={handleInstall}>
              <Download className="mr-2 h-4 w-4" /> Install Now
            </Button>
            <Button size="lg" variant="ghost" className="w-full rounded-full text-muted-foreground" onClick={handleLater}>
              Maybe Later
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
