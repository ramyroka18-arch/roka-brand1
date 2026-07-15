'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { useCart } from '@/lib/context/cart-context';
import { useWishlist } from '@/lib/context/wishlist-context';
import { cn } from '@/lib/utils';

const items = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/products', label: 'Shop', icon: Search },
  { href: '/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/cart', label: 'Cart', icon: ShoppingBag },
  { href: '/profile', label: 'Profile', icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <div className="glass-strong border-t border-border/60 px-2 pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-around">
          {items.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            const badge = item.href === '/cart' ? cartCount : item.href === '/wishlist' ? wishCount : 0;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
                {badge > 0 && (
                  <span className="absolute right-[22%] top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                    {badge}
                  </span>
                )}
                <span>{item.label}</span>
                {active && <span className="absolute -bottom-px h-0.5 w-8 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
