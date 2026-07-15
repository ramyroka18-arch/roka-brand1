'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, FolderTree, ShoppingCart, Users,
  Tag, Home, Bell, BarChart3, Settings, Search, Menu, X,
  LogOut, ChevronRight, Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AdminGlobalSearch } from '@/components/admin/admin-search';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/promotions', label: 'Promotions', icon: Tag },
  { href: '/admin/home-manager', label: 'Home Page', icon: Home },
  { href: '/admin/notifications', label: 'Notifications', icon: Bell },
  { href: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-[#0d0817] text-white">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-[#130b22] px-4 py-3 lg:hidden">
        <button onClick={() => setSidebarOpen(true)} className="text-white/80">
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/admin" className="flex items-center gap-2">
          <span className="font-display text-lg font-bold gold-text">ROKA</span>
          <span className="text-xs font-medium text-white/50">Admin</span>
        </Link>
        <Link href="/" className="text-white/60 text-xs">View Store</Link>
      </div>

      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 overflow-y-auto border-r border-white/10 bg-[#130b22] animate-fade-in">
            <SidebarContent isActive={isActive} onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col border-r border-white/10 bg-[#130b22] lg:flex">
        <SidebarContent isActive={isActive} />
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Desktop top bar */}
        <header className="sticky top-0 z-30 hidden items-center justify-between border-b border-white/10 bg-[#130b22]/80 px-8 py-4 backdrop-blur-md lg:flex">
          <AdminGlobalSearch />
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-white/60 hover:text-white transition-colors">
              View Store →
            </Link>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-65px)] p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ isActive, onClose }: { isActive: (href: string) => boolean; onClose?: () => void }) {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <Link href="/admin" className="flex items-center gap-2.5" onClick={onClose}>
          <Image src="/roka-logo.png" alt="ROKA BRAND" width={36} height={36} className="rounded-lg" />
          <div>
            <p className="font-display text-base font-bold text-white">ROKA BRAND</p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-gold/70">Admin Panel</p>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="text-white/60 lg:hidden">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-gradient-to-r from-primary/30 to-gold/10 text-gold border border-gold/20'
                  : 'text-white/60 hover:bg-white/5 hover:text-white',
              )}
            >
              <Icon className={cn('h-4.5 w-4.5 shrink-0', active ? 'text-gold' : 'text-white/50 group-hover:text-white/80')} />
              {item.label}
              {active && <ChevronRight className="ml-auto h-4 w-4 text-gold/50" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-3 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4 text-white/50" />
          Exit to Store
        </Link>
      </div>
    </>
  );
}
