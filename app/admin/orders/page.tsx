'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Package, Check, X, ChefHat, PackageCheck, Truck, CheckCircle2,
  Ban, RefreshCw, Search, Filter, Clock, Wallet, Phone, MapPin,
} from 'lucide-react';
import { formatPrice, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { FirestoreOrder, OrderStatus } from '@/lib/types';
import { mockOrders } from '@/lib/data/orders';
import { getSettings, defaultSettings } from '@/lib/services/admin-settings-service';
import { processOrderStatusChange } from '@/lib/services/order-automation-service';
import type { AppSettings } from '@/lib/types';

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: 'Waiting Deposit Verification', color: 'bg-warning/15 text-warning', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-violet-500/15 text-violet-400', icon: Check },
  preparing: { label: 'Preparing', color: 'bg-accent/15 text-accent', icon: ChefHat },
  ready_to_ship: { label: 'Ready to Ship', color: 'bg-info/15 text-info', icon: PackageCheck },
  shipped: { label: 'Out for Delivery', color: 'bg-cyan-500/15 text-cyan-400', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-success/15 text-success', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'bg-destructive/15 text-destructive', icon: Ban },
  refunded: { label: 'Refunded', color: 'bg-destructive/15 text-destructive', icon: RefreshCw },
};

const statusActions: { status: OrderStatus; label: string; icon: typeof Check; variant: 'default' | 'outline' | 'destructive' }[] = [
  { status: 'confirmed', label: 'Approve', icon: Check, variant: 'default' },
  { status: 'preparing', label: 'Preparing', icon: ChefHat, variant: 'outline' },
  { status: 'ready_to_ship', label: 'Ready to Ship', icon: PackageCheck, variant: 'outline' },
  { status: 'shipped', label: 'Out for Delivery', icon: Truck, variant: 'outline' },
  { status: 'delivered', label: 'Delivered', icon: CheckCircle2, variant: 'outline' },
  { status: 'cancelled', label: 'Reject', icon: Ban, variant: 'destructive' },
  { status: 'refunded', label: 'Refund', icon: RefreshCw, variant: 'destructive' },
];

// Mock admin orders with deposit info
const adminOrders: FirestoreOrder[] = mockOrders.map((o) => ({
  orderId: o.id,
  userId: 'mock-user',
  customerName: 'Roka Customer',
  phone: '01000000000',
  governorate: 'Cairo',
  city: 'Nasr City',
  fullAddress: o.address,
  landmark: '',
  notes: '',
  products: o.items.map((i) => ({
    productId: i.productId,
    name: i.name,
    slug: i.slug,
    price: i.price,
    quantity: i.quantity,
    image: i.image,
    size: i.size,
    color: i.color,
  })),
  subtotal: o.total,
  shipping: 0,
  discount: 0,
  total: o.total,
  paymentMethod: 'wallet_deposit',
  paymentStatus: 'deposit_pending',
  orderStatus: 'pending',
  depositAmount: 100,
  depositType: 'fixed',
  remainingAmount: o.total - 100,
  depositVerified: false,
  createdAt: new Date(o.date).getTime(),
  updatedAt: Date.now(),
}));

export default function AdminOrdersPage() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<FirestoreOrder[]>(adminOrders);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [processing, setProcessing] = useState<string | null>(null);

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.orderId.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search);
    const matchStatus = statusFilter === 'all' || o.orderStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleStatusChange = async (order: FirestoreOrder, newStatus: OrderStatus) => {
    setProcessing(order.orderId);
    await processOrderStatusChange(order.orderId, newStatus, order, settings);
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === order.orderId
          ? { ...o, orderStatus: newStatus, updatedAt: Date.now() }
          : o,
      ),
    );
    setProcessing(null);
    const action = statusActions.find((a) => a.status === newStatus);
    toast({
      title: `Order ${action?.label || 'updated'}`,
      description: `WhatsApp + Push notification sent to customer automatically.`,
    });
  };

  return (
    <div>
      <div className="mx-auto max-w-[1600px]">
        <div className="flex items-center gap-3">
          <Package className="h-7 w-7 text-gold" />
          <div>
            <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Orders Management</h1>
            <p className="text-sm text-white/50">{filtered.length} orders · All actions auto-notify the customer</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order ID, name, or phone..."
              className="pl-10 border-white/10 bg-white/5 text-white placeholder:text-white/40"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[200px] border-white/10 bg-white/5 text-white"><Filter className="mr-2 h-4 w-4" /><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {Object.entries(statusConfig).map(([key, cfg]) => (
                <SelectItem key={key} value={key}>{cfg.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Orders */}
        <div className="mt-6 space-y-4">
          {filtered.map((order) => {
            const StatusIcon = statusConfig[order.orderStatus].icon;
            return (
              <div key={order.orderId} className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-semibold">#{order.orderId}</p>
                      <p className="text-xs text-white/40">
                        {new Date(order.createdAt).toLocaleString('en-EG', { dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                    </div>
                    <span className={cn('flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium', statusConfig[order.orderStatus].color)}>
                      <StatusIcon className="h-3.5 w-3.5" />
                      {statusConfig[order.orderStatus].label}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-right">
                      <p className="font-bold">{formatPrice(order.total)}</p>
                      <p className="text-xs text-white/40">Deposit: {formatPrice(order.depositAmount ?? 0)}</p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="grid gap-4 p-5 lg:grid-cols-3">
                  {/* Customer */}
                  <div className="space-y-2 text-sm">
                    <p className="font-semibold text-xs uppercase tracking-wider text-white/40">Customer</p>
                    <p>{order.customerName}</p>
                    <p className="flex items-center gap-1.5 text-white/60"><Phone className="h-3.5 w-3.5" /> {order.phone}</p>
                    <p className="flex items-start gap-1.5 text-white/60"><MapPin className="h-3.5 w-3.5 mt-0.5" /> {order.governorate}, {order.city}</p>
                    <p className="text-xs text-white/40">{order.fullAddress}</p>
                  </div>

                  {/* Products */}
                  <div className="space-y-2">
                    <p className="font-semibold text-xs uppercase tracking-wider text-white/40">Products</p>
                    {order.products.map((p) => (
                      <div key={p.productId} className="flex items-center gap-2">
                        <div className="relative h-10 w-8 shrink-0 overflow-hidden rounded bg-muted">
                          <Image src={p.image} alt={p.name} fill className="object-cover" sizes="32px" />
                        </div>
                        <p className="text-xs line-clamp-1">{p.name} × {p.quantity}</p>
                      </div>
                    ))}
                  </div>

                  {/* Payment */}
                  <div className="space-y-2 text-sm">
                    <p className="font-semibold text-xs uppercase tracking-wider text-white/40">Payment</p>
                    <div className="flex items-center gap-1.5"><Wallet className="h-3.5 w-3.5 text-gold" /> Wallet Deposit</div>
                    <div className="flex justify-between text-xs"><span className="text-white/40">Deposit</span><span className="font-medium text-gold">{formatPrice(order.depositAmount ?? 0)}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-white/40">Remaining (COD)</span><span className="font-medium text-white">{formatPrice(order.remainingAmount ?? 0)}</span></div>
                    <div className="flex justify-between text-xs border-t border-white/10 pt-1"><span className="font-semibold text-white">Total</span><span className="font-bold text-white">{formatPrice(order.total)}</span></div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 border-t border-white/10 bg-white/[0.02] p-4">
                  {statusActions.map((action) => {
                    const Icon = action.icon;
                    const isCurrent = order.orderStatus === action.status;
                    const isTerminal = ['delivered', 'cancelled', 'refunded'].includes(order.orderStatus);
                    return (
                      <Button
                        key={action.status}
                        size="sm"
                        variant={action.variant}
                        disabled={isCurrent || (isTerminal && action.status !== 'refunded') || processing === order.orderId}
                        onClick={() => handleStatusChange(order, action.status)}
                        className={cn(isCurrent && 'opacity-50 cursor-default')}
                      >
                        <Icon className="mr-1.5 h-3.5 w-3.5" />
                        {action.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Package className="h-12 w-12 text-white/30" />
              <p className="mt-4 text-lg font-medium">No orders found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
