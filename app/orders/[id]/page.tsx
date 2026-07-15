import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2, Truck, Package, MapPin, ChevronRight, Clock,
  ChefHat, PackageCheck, Ban, Wallet, Info,
} from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { mockOrders } from '@/lib/data/orders';
import { formatPrice, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const trackingSteps = [
  { key: 'pending', label: 'Waiting Deposit Verification', icon: Clock },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle2 },
  { key: 'preparing', label: 'Preparing', icon: ChefHat },
  { key: 'ready_to_ship', label: 'Ready to Ship', icon: PackageCheck },
  { key: 'shipped', label: 'Out for Delivery', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2 },
];

const statusOrder = ['pending', 'confirmed', 'preparing', 'ready_to_ship', 'shipped', 'delivered'];

export function generateStaticParams() {
  return mockOrders.map((o) => ({ id: o.id }));
}

export default function TrackOrderPage({ params }: { params: { id: string } }) {
  const order = mockOrders.find((o) => o.id === params.id);
  if (!order) notFound();

  const currentStatus = 'pending'; // Default to pending for demo
  const currentStepIndex = statusOrder.indexOf(currentStatus);
  const isCancelled = false;

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 lg:px-8 py-8">
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/orders" className="hover:text-primary">Orders</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">#{order.id}</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-bold">Track Order</h1>
        <p className="mt-1 text-sm text-muted-foreground">Order #{order.id}</p>

        {/* Deposit Info Banner */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/5 p-4">
          <Wallet className="h-5 w-5 text-warning shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-warning">Waiting for Deposit Verification</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              We received your order and are verifying your deposit transfer. Once confirmed, we'll start preparing your order.
            </p>
          </div>
        </div>

        {/* Tracker Timeline */}
        <div className="mt-8 rounded-2xl border border-border/60 bg-card p-6">
          {isCancelled ? (
            <div className="text-center py-6">
              <Ban className="mx-auto h-10 w-10 text-destructive" />
              <p className="mt-3 text-lg font-medium text-destructive">Order Cancelled</p>
              <p className="mt-1 text-sm text-muted-foreground">This order was cancelled.</p>
            </div>
          ) : (
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-muted" />
              <div
                className="absolute left-6 top-6 w-0.5 bg-primary transition-all duration-700"
                style={{ height: `${(currentStepIndex / (trackingSteps.length - 1)) * 100}%` }}
              />

              <div className="space-y-6">
                {trackingSteps.map((step, i) => {
                  const Icon = step.icon;
                  const done = i <= currentStepIndex;
                  const isCurrent = i === currentStepIndex;
                  return (
                    <div key={step.key} className="relative flex items-center gap-4">
                      <div
                        className={cn(
                          'relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors',
                          done ? 'border-primary bg-primary text-white' : 'border-border bg-card text-muted-foreground',
                          isCurrent && 'ring-4 ring-primary/20',
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className={cn('text-sm font-medium', done ? 'text-foreground' : 'text-muted-foreground')}>
                          {step.label}
                        </p>
                        {isCurrent && (
                          <p className="text-xs text-primary mt-0.5">Current status</p>
                        )}
                        {done && !isCurrent && (
                          <p className="text-xs text-success mt-0.5">✓ Completed</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Delivery info */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="h-4 w-4 text-primary" /> Delivery Address
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{order.address}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Truck className="h-4 w-4 text-primary" /> Estimated Delivery
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {new Date(order.estimatedDelivery || order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            {order.trackingNumber && (
              <p className="mt-1 text-xs text-muted-foreground">Tracking: {order.trackingNumber}</p>
            )}
          </div>
        </div>

        {/* Payment Summary */}
        <div className="mt-6 rounded-2xl border border-border/60 bg-card p-5">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Wallet className="h-4 w-4 text-primary" /> Payment Summary
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Deposit Paid</span>
              <span className="font-medium text-primary">{formatPrice(100)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Remaining (COD)</span>
              <span className="font-medium">{formatPrice(order.total - 100)}</span>
            </div>
            <div className="flex justify-between border-t border-border/60 pt-2">
              <span className="font-semibold">Total</span>
              <span className="font-bold">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Items */}
        <h2 className="mt-8 font-semibold text-lg">Items in this order</h2>
        <div className="mt-4 space-y-3">
          {order.items.map((item) => (
            <Link
              key={`${item.productId}-${item.size}-${item.color}`}
              href={`/products/${item.slug}`}
              className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 hover:border-primary/40 transition-colors"
            >
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.size && `Size: ${item.size} · `}× {item.quantity}
                </p>
              </div>
              <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
