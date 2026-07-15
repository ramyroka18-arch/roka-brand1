'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Search, ShoppingBag, User, Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/context/cart-context';
import { useWishlist } from '@/lib/context/wishlist-context';
import { useI18n } from '@/lib/context/i18n-context';
import { categories } from '@/lib/data/categories';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { SmartSearch } from '@/components/search/smart-search';

const navLinks = [
  { href: '/', label: 'Home', labelAr: 'الرئيسية' },
  { href: '/categories', label: 'Categories', labelAr: 'الفئات' },
  { href: '/products', label: 'Shop All', labelAr: 'تسوق الكل' },
  { href: '/offers', label: 'Offers', labelAr: 'العروض' },
  { href: '/about', label: 'About', labelAr: 'من نحن' },
];

export function Header() {
  const pathname = usePathname();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { lang, setLang } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAr = lang === 'ar';

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-primary/90 via-accent/80 to-primary/90 text-white text-center text-xs py-2 px-4">
        {isAr
          ? 'شحن مجاني للطلبات فوق ١٥٠٠ جنيه · الدفع عند الاستلام متاح'
          : 'Free shipping on orders over EGP 1,500 · Cash on delivery available'}
      </div>

      {/* Main header */}
      <div className="glass-strong border-b border-border/60">
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] p-0">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between p-6 border-b border-border">
                    <Image src="/roka-logo.png" alt="ROKA BRAND" width={36} height={36} className="rounded-lg" />
                    <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  <nav className="flex-1 overflow-y-auto p-4">
                    <div className="space-y-1">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'block rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                            pathname === link.href
                              ? 'bg-primary/15 text-primary'
                              : 'text-foreground/80 hover:bg-muted hover:text-foreground',
                          )}
                        >
                          {isAr ? link.labelAr : link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-6">
                      <p className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {isAr ? 'الفئات' : 'Categories'}
                      </p>
                      <div className="mt-2 space-y-1">
                        {categories.slice(0, 12).map((c) => (
                          <Link
                            key={c.id}
                            href={`/categories/${c.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-foreground/80 hover:bg-muted"
                          >
                            <span className="text-lg">{c.icon}</span>
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <Image src="/roka-logo.png" alt="ROKA BRAND" width={40} height={40} className="rounded-lg" priority />
              <span className="font-display text-xl lg:text-2xl font-bold tracking-tight">
                <span className="gold-text">ROKA</span>{' '}
                <span className="text-foreground">BRAND</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium transition-colors rounded-lg',
                    pathname === link.href
                      ? 'text-primary'
                      : 'text-foreground/80 hover:text-foreground',
                  )}
                >
                  {isAr ? link.labelAr : link.label}
                  {pathname === link.href && (
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Search (desktop) */}
            <div className="hidden md:flex flex-1 max-w-md">
              <SmartSearch />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 lg:gap-2">
              {/* Language switcher */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                className="gap-1.5 rounded-full text-xs font-medium"
                aria-label="Switch language"
              >
                <Globe className="h-4 w-4" />
                {isAr ? 'EN' : 'ع'}
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative" aria-label="Search">
                <Link href="/products">
                  <Search className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative hidden sm:flex" aria-label="Wishlist">
                <Link href="/wishlist">
                  <Heart className="h-5 w-5" />
                  {wishCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                      {wishCount}
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative" aria-label="Cart">
                <Link href="/cart">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="hidden sm:flex" aria-label="Account">
                <Link href="/profile">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
