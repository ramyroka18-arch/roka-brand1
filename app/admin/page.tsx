'use client';

import { TrendingUp, TrendingDown, Package, DollarSign, ShoppingCart, Users, Clock, ChefHat, Truck, CheckCircle2, Ban, Star, AlertTriangle, Bell, MessageSquare, UserPlus, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/utils';

const stats = [
  { label: "Today's Orders", value: '47', change: '+12%', trend: 'up', icon: ShoppingCart, color: 'from-violet-500/20 to-violet-600/5', iconColor: 'text-violet-400' },
  { label: "Today's Revenue", value: formatPrice(28450), change: '+8%', trend: 'up', icon: DollarSign, color: 'from-gold/20 to-gold/5', iconColor: 'text-gold' },
  { label: 'Monthly Revenue', value: formatPrice(847200), change: '+15%', trend: 'up', icon: TrendingUp, color: 'from-emerald-500/20 to-emerald-600/5', iconColor: 'text-emerald-400' },
  { label: 'Pending Orders', value: '23', change: '+5', trend: 'up', icon: Clock, color: 'from-amber-500/20 to-amber-600/5', iconColor: 'text-amber-400' },
  { label: 'Preparing Orders', value: '14', change: '-2', trend: 'down', icon: ChefHat, color: 'from-blue-500/20 to-blue-600/5', iconColor: 'text-blue-400' },
  { label: 'Shipped Orders', value: '31', change: '+7', trend: 'up', icon: Truck, color: 'from-cyan-500/20 to-cyan-600/5', iconColor: 'text-cyan-400' },
  { label: 'Delivered Orders', value: '128', change: '+18%', trend: 'up', icon: CheckCircle2, color: 'from-green-500/20 to-green-600/5', iconColor: 'text-green-400' },
  { label: 'Cancelled Orders', value: '5', change: '-3', trend: 'down', icon: Ban, color: 'from-red-500/20 to-red-600/5', iconColor: 'text-red-400' },
  { label: 'New Customers', value: '34', change: '+22%', trend: 'up', icon: UserPlus, color: 'from-pink-500/20 to-pink-600/5', iconColor: 'text-pink-400' },
  { label: 'Returning Customers', value: '89', change: '+6%', trend: 'up', icon: RefreshCw, color: 'from-indigo-500/20 to-indigo-600/5', iconColor: 'text-indigo-400' },
  { label: 'Best Sellers', value: '12', change: 'Live', trend: 'up', icon: Star, color: 'from-yellow-500/20 to-yellow-600/5', iconColor: 'text-yellow-400' },
  { label: 'Out of Stock', value: '3', change: 'Alert', trend: 'down', icon: AlertTriangle, color: 'from-red-500/20 to-red-600/5', iconColor: 'text-red-400' },
  { label: 'Low Stock', value: '8', change: 'Warning', trend: 'down', icon: Package, color: 'from-orange-500/20 to-orange-600/5', iconColor: 'text-orange-400' },
  { label: 'Pending Reviews', value: '17', change: '+4', trend: 'up', icon: MessageSquare, color: 'from-teal-500/20 to-teal-600/5', iconColor: 'text-teal-400' },
  { label: 'Unread Messages', value: '6', change: 'New', trend: 'up', icon: MessageSquare, color: 'from-sky-500/20 to-sky-600/5', iconColor: 'text-sky-400' },
  { label: 'Unread Notifications', value: '2', change: 'New', trend: 'up', icon: Bell, color: 'from-purple-500/20 to-purple-600/5', iconColor: 'text-purple-400' },
];

const weeklyRevenue = [
  { day: 'Mon', value: 45 },
  { day: 'Tue', value: 62 },
  { day: 'Wed', value: 38 },
  { day: 'Thu', value: 71 },
  { day: 'Fri', value: 85 },
  { day: 'Sat', value: 92 },
  { day: 'Sun', value: 67 },
];

const topProducts = [
  { name: 'Royal Velvet Evening Gown', sold: 142, revenue: 354858 },
  { name: 'Silk Abaya with Gold Embroidery', sold: 98, revenue: 186122 },
  { name: 'Chiffon Floral Maxi Dress', sold: 76, revenue: 91200 },
  { name: 'White Musk Eau de Parfum', sold: 64, revenue: 44800 },
  { name: 'Satin Night Robe', sold: 52, revenue: 31200 },
];

const recentOrders = [
  { id: 'RB482910', customer: 'Sara Ahmed', total: 2499, status: 'pending' },
  { id: 'RB482909', customer: 'Mariam Hassan', total: 1899, status: 'confirmed' },
  { id: 'RB482908', customer: 'Nour El-Din', total: 899, status: 'preparing' },
  { id: 'RB482907', customer: 'Yasmin Omar', total: 3298, status: 'shipped' },
  { id: 'RB482906', customer: 'Fatma Ali', total: 1299, status: 'delivered' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-amber-500/15 text-amber-400',
  confirmed: 'bg-violet-500/15 text-violet-400',
  preparing: 'bg-blue-500/15 text-blue-400',
  shipped: 'bg-cyan-500/15 text-cyan-400',
  delivered: 'bg-green-500/15 text-green-400',
};

export default function AdminDashboard() {
  const maxRevenue = Math.max(...weeklyRevenue.map(d => d.value));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-white/50">Welcome back, here's what's happening at ROKA BRAND today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 3xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={cn('relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-4', stat.color)}
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-white/60">{stat.label}</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-white lg:text-2xl">{stat.value}</p>
                </div>
                <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5', stat.iconColor)}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3 text-emerald-400" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-400" />
                )}
                <span className={cn('text-xs font-medium', stat.trend === 'up' ? 'text-emerald-400' : 'text-red-400')}>
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts + Recent */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-white">Weekly Revenue</h2>
              <p className="text-xs text-white/50">Last 7 days performance</p>
            </div>
            <div className="text-right">
              <p className="font-display text-xl font-bold text-gold">{formatPrice(847200)}</p>
              <p className="text-xs text-emerald-400">+15% vs last week</p>
            </div>
          </div>
          <div className="mt-6 flex items-end justify-between gap-2 h-48">
            {weeklyRevenue.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="relative w-full flex-1 flex items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-violet-600/40 to-gold/60 transition-all duration-500 hover:from-violet-600/60 hover:to-gold/80"
                    style={{ height: `${(d.value / maxRevenue) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-white/50">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h2 className="font-semibold text-white">Recent Orders</h2>
          <div className="mt-4 space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">#{order.id}</p>
                  <p className="text-xs text-white/50 truncate">{order.customer}</p>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <p className="text-sm font-semibold text-white">{formatPrice(order.total)}</p>
                  <span className={cn('inline-block rounded-full px-2 py-0.5 text-[10px] font-medium', statusColors[order.status])}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h2 className="font-semibold text-white">Best Selling Products</h2>
        <div className="mt-4 space-y-2">
          {topProducts.map((p, i) => (
            <div key={p.name} className="flex items-center gap-4 rounded-xl bg-white/[0.03] p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/15 text-gold text-sm font-bold">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{p.name}</p>
                <p className="text-xs text-white/50">{p.sold} sold</p>
              </div>
              <p className="text-sm font-semibold text-gold shrink-0">{formatPrice(p.revenue)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
