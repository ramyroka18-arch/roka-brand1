'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Package, Heart, Settings, Bell, MapPin, CreditCard, LogOut, ChevronRight, Star } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { useWishlist } from '@/lib/context/wishlist-context';
import { useAuth } from '@/lib/context/auth-context';
import { mockOrders } from '@/lib/data/orders';
import { signOutUser } from '@/lib/services/auth-service';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const menuItems = [
  { href: '/orders', label: 'My Orders', icon: Package, desc: 'Track and manage your orders' },
  { href: '/wishlist', label: 'Wishlist', icon: Heart, desc: 'Your saved products' },
  { href: '/notifications', label: 'Notifications', icon: Bell, desc: 'Updates and offers' },
  { href: '/settings', label: 'Settings', icon: Settings, desc: 'Account preferences' },
];

export default function ProfilePage() {
  const { count: wishCount } = useWishlist();
  const { profile, isAnonymous } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [signingOut, setSigningOut] = useState(false);
  const orderCount = mockOrders.length;

  const displayName = profile?.fullName || (isAnonymous ? 'Guest' : 'Roka');
  const email = profile?.email || 'guest@roka.com';
  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).getFullYear()
    : 2026;
  const membershipLevel = profile?.membershipLevel || 'bronze';
  const loyaltyPoints = profile?.loyaltyPoints ?? 2450;

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOutUser();
    setSigningOut(false);
    toast({ title: 'Signed out', description: 'You have been signed out.' });
    router.push('/login');
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 lg:px-8 py-8">
        {/* Header card */}
        <div className="relative overflow-hidden rounded-3xl border border-border/60 luxury-gradient p-6 lg:p-8">
          <div className="absolute inset-0 bg-luxury-radial opacity-50" />
          <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white text-3xl font-bold premium-shadow">
              R
            </div>
            <div className="text-center sm:text-left">
              <h1 className="font-display text-2xl font-bold lg:text-3xl">Welcome back, {displayName}</h1>
              <p className="mt-1 text-sm text-foreground/70">{email} · Member since {memberSince}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span className="flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 text-xs font-medium text-gold">
                  <Star className="h-3 w-3 fill-gold" /> {membershipLevel.charAt(0).toUpperCase() + membershipLevel.slice(1)} Member
                </span>
                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                  {orderCount} orders
                </span>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
                  {wishCount} wishlist
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-border/60 bg-card p-5 text-center">
            <p className="font-display text-2xl font-bold gold-text">{orderCount}</p>
            <p className="text-xs text-muted-foreground">Total Orders</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-5 text-center">
            <p className="font-display text-2xl font-bold gold-text">{wishCount}</p>
            <p className="text-xs text-muted-foreground">Wishlist Items</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-5 text-center">
            <p className="font-display text-2xl font-bold gold-text">{loyaltyPoints.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Loyalty Points</p>
          </div>
        </div>

        {/* Menu */}
        <div className="mt-6 space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-5 hover:border-primary/40 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            );
          })}
        </div>

        {/* Address & payment shortcuts */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link href="/settings" className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-5 hover:border-primary/40 transition-colors">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold">Saved Addresses</p>
              <p className="text-xs text-muted-foreground">Manage delivery addresses</p>
            </div>
          </Link>
          <Link href="/settings" className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-5 hover:border-primary/40 transition-colors">
            <CreditCard className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold">Payment Methods</p>
              <p className="text-xs text-muted-foreground">Manage your cards</p>
            </div>
          </Link>
        </div>

        <Button variant="outline" onClick={handleSignOut} disabled={signingOut} className="mt-6 w-full rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive">
          <LogOut className="mr-2 h-4 w-4" /> {signingOut ? 'Signing out...' : 'Sign Out'}
        </Button>
      </div>
    </PageShell>
  );
}
