import Link from 'next/link';
import { ReactNode } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';

const perks = [
  'Exclusive access to new arrivals',
  'Member-only offers & discounts',
  'Faster checkout & order tracking',
  'Save your wishlist across devices',
];

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 luxury-gradient" />
        <div className="absolute inset-0 bg-luxury-radial" />
        <div className="relative h-full flex flex-col justify-between p-12">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/roka-logo.png" alt="ROKA BRAND" width={44} height={44} className="rounded-lg" priority />
            <span className="font-display text-2xl font-bold">
              <span className="gold-text">ROKA</span> <span className="text-white">BRAND</span>
            </span>
          </Link>
          <div className="relative aspect-[4/3] w-full max-w-md mx-auto rounded-3xl overflow-hidden premium-shadow">
            <Image
              src="https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="ROKA BRAND"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-white">
              Egypt&apos;s premium fashion &amp; beauty destination
            </h2>
            <ul className="mt-6 space-y-3">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 text-gold">
                    <Check className="h-3 w-3" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex min-h-screen flex-col justify-center px-4 py-10 sm:px-8">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="lg:hidden mb-8 flex items-center gap-3">
            <Image src="/roka-logo.png" alt="ROKA BRAND" width={40} height={40} className="rounded-lg" priority />
            <span className="font-display text-2xl font-bold">
              <span className="gold-text">ROKA</span> <span className="text-foreground">BRAND</span>
            </span>
          </Link>
          <h1 className="font-display text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
