import Link from 'next/link';
import Image from 'next/image';
import { Package, ChevronRight, CheckCircle2, Truck, Clock, XCircle } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { mockOrders } from '@/lib/data/orders';
import { formatPrice, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const statusConfig = {
  processing: { label: 'Processing', icon: Clock, color: 'text-warning' },
  shipped: { label: 'Shipped', icon: Truck, color: 'text-primary' },
  delivered: { label: 'Delivered', icon: CheckCircle2, color: 'text-success' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'text-destructive' },
};

export const metadata = { title: 'My Orders' };

export default function OrdersPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 lg:px-8 py-8">
        <div className="flex items-center gap-3">
          <Package className="h-7 w-7 text-primary" />
          <h1 className="font-display text-3xl font-bold lg:text-4xl">My Orders</h1>
        </div>

        <div className="mt-8 space-y-4">
          {mockOrders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon;
            return (
              <div key={order.id} className="rounded-2xl border border-border/60 bg-card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 p-5">
                  <div>
                    <p className="text-sm font-semibold">Order #{order.id}</p>
                    <p className="text-xs text-muted-foreground">
                      Placed on {new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn('flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium', statusConfig[order.status].color)}>
                      <StatusIcon className="h-3.5 w-3.5" />
                      {statusConfig[order.status].label}
                    </span>
                    <span className="font-semibold">{formatPrice(order.total)}</span>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex gap-3 overflow-x-auto no-scrollbar">
                    {order.items.map((item) => (
                      <Link
                        key={`${item.productId}-${item.size}-${item.color}`}
                        href={`/products/${item.slug}`}
                        className="flex shrink-0 items-center gap-3 rounded-xl bg-muted/40 p-2 pr-4 hover:bg-muted transition-colors"
                      >
                        <div className="relative h-16 w-14 overflow-hidden rounded-lg bg-muted">
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                        </div>
                        <div>
                          <p className="text-xs font-medium line-clamp-1 max-w-[160px]">{item.name}</p>
                          <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {order.trackingNumber && <>Tracking: {order.trackingNumber}</>}
                    </p>
                    <Button asChild variant="outline" size="sm" className="rounded-full">
                      <Link href={`/orders/${order.id}`}>
                        Track Order <ChevronRight className="ml-1 h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
