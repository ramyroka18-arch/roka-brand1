'use client';

import Link from 'next/link';
import Image from 'next/image';
import { WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center luxury-gradient">
      <div className="absolute inset-0 bg-luxury-radial opacity-40" />
      <div className="relative flex flex-col items-center">
        <Image src="/roka-logo.png" alt="ROKA BRAND" width={64} height={64} className="rounded-2xl" priority />
        <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
          <WifiOff className="h-8 w-8 text-gold" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-white">You&apos;re Offline</h1>
        <p className="mt-2 max-w-sm text-sm text-white/70">
          It looks like you&apos;ve lost your internet connection. Some pages may still be available from cache.
        </p>
        <div className="mt-6 flex gap-3">
          <Button onClick={() => window.location.reload()} variant="outline">Try Again</Button>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
