'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Package, ShoppingCart, Users, Tag, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { products } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { mockOrders } from '@/lib/data/orders';
import { formatPrice } from '@/lib/utils';

interface SearchResult {
  type: 'product' | 'order' | 'customer' | 'category' | 'coupon';
  label: string;
  subtitle: string;
  href: string;
  icon: typeof Package;
}

export function AdminGlobalSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const found: SearchResult[] = [];

    // Products
    products.filter((p) => p.name.toLowerCase().includes(q) || p.id.includes(q)).slice(0, 4).forEach((p) => {
      found.push({ type: 'product', label: p.name, subtitle: `Product · ${formatPrice(p.price)}`, href: '/admin/products', icon: Package });
    });

    // Orders
    mockOrders.filter((o) => o.id.toLowerCase().includes(q)).slice(0, 3).forEach((o) => {
      found.push({ type: 'order', label: `#${o.id}`, subtitle: `Order · ${formatPrice(o.total)}`, href: '/admin/orders', icon: ShoppingCart });
    });

    // Categories
    categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 3).forEach((c) => {
      found.push({ type: 'category', label: c.name, subtitle: 'Category', href: '/admin/categories', icon: Tag });
    });

    // Customers (mock)
    ['Sara Ahmed', 'Mariam Hassan', 'Yasmin Omar'].filter((n) => n.toLowerCase().includes(q)).forEach((n) => {
      found.push({ type: 'customer', label: n, subtitle: 'Customer', href: '/admin/customers', icon: Users });
    });

    setResults(found);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={containerRef} className="relative w-96 max-w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40 pointer-events-none" />
      <Input
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Search products, orders, customers..."
        className="border-white/10 bg-white/5 pl-10 pr-8 text-sm text-white placeholder:text-white/40 focus:border-gold/40"
      />
      {query && (
        <button onClick={() => { setQuery(''); setResults([]); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
          <X className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Results dropdown */}
      {open && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a0f2e] shadow-2xl z-50">
          <div className="max-h-80 overflow-y-auto">
            {results.map((r, i) => {
              const Icon = r.icon;
              return (
                <a
                  key={i}
                  href={r.href}
                  onClick={() => { setOpen(false); setQuery(''); }}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/60">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{r.label}</p>
                    <p className="text-xs text-white/40">{r.subtitle}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
