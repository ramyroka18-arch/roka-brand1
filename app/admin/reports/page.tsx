'use client';

import { useState } from 'react';
import { BarChart3, Download, TrendingUp, ShoppingCart, Users, Package, FileText, FileSpreadsheet } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

type Period = 'daily' | 'weekly' | 'monthly' | 'yearly';

const salesData: Record<Period, { label: string; revenue: number; orders: number; customers: number }[]> = {
  daily: [
    { label: 'Mon', revenue: 12400, orders: 28, customers: 19 },
    { label: 'Tue', revenue: 18600, orders: 42, customers: 31 },
    { label: 'Wed', revenue: 9800, orders: 22, customers: 15 },
    { label: 'Thu', revenue: 22300, orders: 51, customers: 38 },
    { label: 'Fri', revenue: 28450, orders: 64, customers: 47 },
    { label: 'Sat', revenue: 31200, orders: 72, customers: 52 },
    { label: 'Sun', revenue: 19800, orders: 45, customers: 33 },
  ],
  weekly: [
    { label: 'W1', revenue: 84700, orders: 198, customers: 142 },
    { label: 'W2', revenue: 92300, orders: 215, customers: 158 },
    { label: 'W3', revenue: 78900, orders: 187, customers: 131 },
    { label: 'W4', revenue: 105400, orders: 248, customers: 176 },
  ],
  monthly: [
    { label: 'Jan', revenue: 285000, orders: 642, customers: 421 },
    { label: 'Feb', revenue: 312000, orders: 698, customers: 467 },
    { label: 'Mar', revenue: 298000, orders: 671, customers: 445 },
    { label: 'Apr', revenue: 345000, orders: 782, customers: 512 },
    { label: 'May', revenue: 389000, orders: 871, customers: 587 },
    { label: 'Jun', revenue: 412000, orders: 924, customers: 621 },
    { label: 'Jul', revenue: 28450, orders: 64, customers: 47 },
  ],
  yearly: [
    { label: '2020', revenue: 1200000, orders: 2800, customers: 1900 },
    { label: '2021', revenue: 1850000, orders: 4200, customers: 2800 },
    { label: '2022', revenue: 2400000, orders: 5400, customers: 3600 },
    { label: '2023', revenue: 3100000, orders: 6900, customers: 4600 },
    { label: '2024', revenue: 1680000, orders: 3800, customers: 2500 },
  ],
};

const topCategories = [
  { name: 'Dresses', revenue: 412000, percentage: 28 },
  { name: 'Perfumes', revenue: 286000, percentage: 19 },
  { name: 'Abayas', revenue: 234000, percentage: 16 },
  { name: 'Makeup', revenue: 198000, percentage: 13 },
  { name: 'Skincare', revenue: 156000, percentage: 11 },
  { name: 'Accessories', revenue: 98000, percentage: 7 },
  { name: 'Bags', revenue: 86000, percentage: 6 },
];

const analytics = [
  { label: 'Visitors', value: '12,847', change: '+18%', icon: Users, color: 'text-violet-400' },
  { label: 'Sessions', value: '8,421', change: '+12%', icon: BarChart3, color: 'text-blue-400' },
  { label: 'Conversion Rate', value: '3.2%', change: '+0.4%', icon: TrendingUp, color: 'text-emerald-400' },
  { label: 'Cart Abandonment', value: '24.8%', change: '-3.2%', icon: ShoppingCart, color: 'text-amber-400' },
  { label: 'Avg Order Value', value: formatPrice(1247), change: '+8%', icon: Package, color: 'text-gold' },
  { label: 'Customer Growth', value: '+621', change: '+15%', icon: Users, color: 'text-pink-400' },
];

export default function AdminReportsPage() {
  const { toast } = useToast();
  const [period, setPeriod] = useState<Period>('daily');
  const data = salesData[period];
  const maxRevenue = Math.max(...data.map((d) => d.revenue));
  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = data.reduce((sum, d) => sum + d.orders, 0);

  const handleExport = (format: 'excel' | 'pdf') => {
    toast({ title: `Exporting as ${format.toUpperCase()}`, description: `Report for ${period} sales period.` });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Reports & Analytics</h1>
          <p className="mt-1 text-sm text-white/50">Track performance and export reports</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => handleExport('excel')} variant="outline" className="border-white/15 text-white/70">
            <FileSpreadsheet className="mr-1.5 h-4 w-4" /> Excel
          </Button>
          <Button onClick={() => handleExport('pdf')} variant="outline" className="border-white/15 text-white/70">
            <FileText className="mr-1.5 h-4 w-4" /> PDF
          </Button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex gap-1 rounded-xl border border-white/10 bg-white/[0.02] p-1">
        {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((p) => (
          <button key={p} onClick={() => setPeriod(p)} className={cn('flex-1 rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors', period === p ? 'bg-gold/15 text-gold' : 'text-white/50 hover:text-white')}>
            {p}
          </button>
        ))}
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {analytics.map((a) => {
          const Icon = a.icon;
          return (
            <div key={a.label} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center justify-between">
                <Icon className={cn('h-4 w-4', a.color)} />
                <span className="text-xs text-emerald-400">{a.change}</span>
              </div>
              <p className="mt-2 font-display text-lg font-bold text-white">{a.value}</p>
              <p className="text-xs text-white/40">{a.label}</p>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-white capitalize">{period} Revenue</h2>
            <p className="text-xs text-white/50">{totalOrders} orders · {formatPrice(totalRevenue)} total</p>
          </div>
          <div className="text-right">
            <p className="font-display text-xl font-bold text-gold">{formatPrice(totalRevenue)}</p>
            <p className="text-xs text-emerald-400">+15% vs last period</p>
          </div>
        </div>
        <div className="mt-6 flex items-end justify-between gap-2 h-56">
          {data.map((d) => (
            <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative w-full flex-1 flex items-end group">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white/10 px-2 py-1 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {formatPrice(d.revenue)}
                </div>
                <div className="w-full rounded-t-lg bg-gradient-to-t from-violet-600/40 to-gold/60 transition-all duration-500 hover:from-violet-600/60 hover:to-gold/80" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }} />
              </div>
              <span className="text-xs text-white/50">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Two columns */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Categories */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h2 className="font-semibold text-white">Top Categories</h2>
          <div className="mt-4 space-y-3">
            {topCategories.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">{c.name}</span>
                  <span className="text-white/50">{formatPrice(c.revenue)}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-500/60 to-gold/60" style={{ width: `${c.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Orders + Customers */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h2 className="font-semibold text-white">Orders & Customers</h2>
          <div className="mt-4 space-y-3">
            {data.map((d) => (
              <div key={d.label} className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3">
                <span className="text-sm text-white/70">{d.label}</span>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-white/50">{d.orders} orders</span>
                  <span className="text-white/50">{d.customers} customers</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
