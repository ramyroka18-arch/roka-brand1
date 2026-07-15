'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, Truck, Wallet, MapPin, Zap, Copy, Clock, Info } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { useCart } from '@/lib/context/cart-context';
import { useBuyNow } from '@/lib/context/buy-now-context';
import { formatPrice, cn } from '@/lib/utils';
import { CartItem, OrderStatus } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { getSettings, computeShipping, computeDeposit, computeRemaining, defaultSettings } from '@/lib/services/admin-settings-service';
import type { AppSettings } from '@/lib/types';
import { createOrder } from '@/lib/services/order-service';
import { processNewOrder, calculateOrderDeposit } from '@/lib/services/order-automation-service';

const egyptGovernorates = [
  'Cairo', 'Giza', 'Alexandria', 'Dakahlia', 'Red Sea', 'Beheira', 'Fayoum',
  'Gharbia', 'Ismailia', 'Minufia', 'Minya', 'Qalyubia', 'New Valley',
  'Suez', 'Aswan', 'Assiut', 'Beni Suef', 'Port Said', 'Damietta',
  'Sharkia', 'South Sinai', 'Kafr El Sheikh', 'Matrouh', 'Luxor',
  'Sohag', 'North Sinai', 'Qena',
];

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const { product: buyNowProduct, options: buyNowOptions, clear: clearBuyNow } = useBuyNow();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [placed, setPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [depositTransferred, setDepositTransferred] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  const isBuyNow = searchParams.get('buyNow') === '1' && buyNowProduct !== null;

  const buyNowItem: CartItem | null = buyNowProduct
    ? {
        productId: buyNowProduct.id,
        name: buyNowProduct.name,
        slug: buyNowProduct.slug,
        price: buyNowProduct.price,
        image: buyNowProduct.images[0],
        size: buyNowOptions.size,
        color: buyNowOptions.color,
        quantity: buyNowOptions.quantity,
      }
    : null;

  const activeItems: CartItem[] = isBuyNow && buyNowItem ? [buyNowItem] : items;
  const activeSubtotal = isBuyNow && buyNowItem ? buyNowItem.price * buyNowItem.quantity : subtotal;
  const shipping = computeShipping(activeSubtotal, settings);
  const total = activeSubtotal + shipping;
  const depositAmount = computeDeposit(total, settings);
  const remainingAmount = computeRemaining(total, depositAmount);

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(settings.walletNumber);
    setCopied(true);
    toast({ title: 'Wallet number copied successfully', description: settings.walletNumber });
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositTransferred) {
      toast({ title: 'Deposit required', description: 'Please confirm you have transferred the deposit.', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const orderId = `RB${Date.now().toString().slice(-8)}`;
    const orderData = {
      orderId,
      userId: 'guest',
      customerName: `${formData.get('fullName')}`,
      phone: `${formData.get('phone')}`,
      governorate: `${formData.get('governorate')}`,
      city: `${formData.get('city')}`,
      fullAddress: `${formData.get('address')}`,
      landmark: `${formData.get('landmark') || ''}`,
      notes: `${formData.get('notes') || ''}`,
      products: activeItems.map((i) => ({
        productId: i.productId,
        name: i.name,
        slug: i.slug,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
        size: i.size,
        color: i.color,
      })),
      subtotal: activeSubtotal,
      shipping,
      discount: 0,
      total,
      paymentMethod: 'wallet_deposit' as const,
      paymentStatus: 'deposit_pending' as const,
      orderStatus: 'pending' as const,
      depositAmount,
      depositType: settings.depositType,
      remainingAmount,
      depositVerified: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    await createOrder(orderData);
    await processNewOrder(orderData as any, settings);

    setPlacedOrderId(orderId);
    setPlaced(true);
    if (!isBuyNow) clear();
    else clearBuyNow();
    setSubmitting(false);
  };

  if (placed) {
    return (
      <PageShell>
        <div className="mx-auto max-w-md px-4 py-20 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/15 text-success animate-scale-in">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold">Order Placed!</h1>
          <p className="mt-3 text-muted-foreground">
            Your order is now <span className="font-semibold text-warning">Waiting For Deposit Verification</span>.
            We will confirm your deposit and process your order shortly.
          </p>
          <div className="mt-6 rounded-2xl border border-border/60 bg-card p-5 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Order Number</span>
              <span className="font-semibold">#{placedOrderId}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Deposit Paid</span>
              <span className="font-semibold">{formatPrice(depositAmount)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Remaining (COD)</span>
              <span className="font-semibold">{formatPrice(remainingAmount)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Estimated Delivery</span>
              <span className="font-semibold">3-5 business days</span>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <Button asChild className="flex-1 rounded-full">
              <Link href={`/orders/${placedOrderId}`}>Track Order</Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 rounded-full">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </PageShell>
    );
  }

  if (activeItems.length === 0) {
    return (
      <PageShell>
        <div className="mx-auto max-w-md px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
          <p className="mt-2 text-muted-foreground">Add items before checking out.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <h1 className="font-display text-3xl font-bold lg:text-4xl">Checkout</h1>

        {isBuyNow && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3">
            <Zap className="h-5 w-5 text-primary" />
            <p className="text-sm font-medium text-primary">Buy Now — You're checking out a single item directly.</p>
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping */}
            <section className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-lg">Shipping Address</h2>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" name="fullName" required className="mt-1.5" placeholder="Your full name" />
                </div>
                <div>
                  <Label htmlFor="phone">Mobile Number</Label>
                  <Input id="phone" name="phone" type="tel" required className="mt-1.5" placeholder="01XXXXXXXXX" />
                </div>
                <div>
                  <Label htmlFor="governorate">Governorate</Label>
                  <Select name="governorate" required>
                    <SelectTrigger className="mt-1.5"><SelectValue placeholder="Select governorate" /></SelectTrigger>
                    <SelectContent>
                      {egyptGovernorates.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" required className="mt-1.5" placeholder="e.g. Nasr City" />
                </div>
                <div>
                  <Label htmlFor="landmark">Nearest Landmark</Label>
                  <Input id="landmark" name="landmark" className="mt-1.5" placeholder="e.g. Near metro station" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Full Address</Label>
                  <Input id="address" name="address" required className="mt-1.5" placeholder="Street, building, floor, apartment" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea id="notes" name="notes" className="mt-1.5" placeholder="Any special delivery instructions..." />
                </div>
              </div>
            </section>

            {/* Payment — Wallet Deposit */}
            <section className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-lg">Payment — Wallet Deposit</h2>
              </div>

              <div className="mt-5 rounded-xl border border-primary/30 bg-primary/5 p-5">
                <p className="text-sm font-medium">Pay a deposit now, rest on delivery</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Transfer the deposit amount to the wallet below, then confirm. The remaining amount is paid cash on delivery.
                </p>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-background/60 p-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Wallet Number</p>
                    <p className="font-display text-xl font-bold tracking-wider">{settings.walletNumber}</p>
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={handleCopyWallet} className={cn(copied && 'border-success text-success')}>
                    {copied ? <><Check className="mr-1.5 h-3.5 w-3.5" /> Copied</> : <><Copy className="mr-1.5 h-3.5 w-3.5" /> Copy</>}
                  </Button>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-background/40 p-3">
                    <p className="text-xs text-muted-foreground">Deposit</p>
                    <p className="font-bold text-primary">{formatPrice(depositAmount)}</p>
                  </div>
                  <div className="rounded-lg bg-background/40 p-3">
                    <p className="text-xs text-muted-foreground">Remaining (COD)</p>
                    <p className="font-bold">{formatPrice(remainingAmount)}</p>
                  </div>
                  <div className="rounded-lg bg-background/40 p-3">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="font-bold">{formatPrice(total)}</p>
                  </div>
                </div>

                {settings.depositType === 'percentage' && (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Deposit is {settings.depositAmount}% of order total.
                  </p>
                )}
              </div>

              {/* Transfer confirmation */}
              <label className={cn(
                'mt-4 flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors',
                depositTransferred ? 'border-success bg-success/5' : 'border-border hover:border-primary/40',
              )}>
                <input
                  type="checkbox"
                  checked={depositTransferred}
                  onChange={(e) => setDepositTransferred(e.target.checked)}
                  className="mt-0.5 h-5 w-5 rounded accent-primary"
                />
                <div>
                  <p className="text-sm font-medium">I Have Transferred the Deposit</p>
                  <p className="text-xs text-muted-foreground">
                    By checking this, you confirm you have transferred {formatPrice(depositAmount)} to wallet {settings.walletNumber}.
                  </p>
                </div>
              </label>
            </section>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl border border-border/60 bg-card p-6">
              <h2 className="font-semibold text-lg">Your Order</h2>
              <div className="mt-4 max-h-64 space-y-3 overflow-y-auto">
                {activeItems.map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3">
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="flex-1 text-sm">
                      <p className="font-medium line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                    </div>
                    <span className="text-sm font-medium shrink-0">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(activeSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-border/60 pt-2 text-base font-bold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-primary">Deposit Now</span>
                  <span className="font-semibold text-primary">{formatPrice(depositAmount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cash on Delivery</span>
                  <span className="font-medium">{formatPrice(remainingAmount)}</span>
                </div>
              </div>
              <Button type="submit" size="lg" className="mt-5 w-full rounded-full" disabled={submitting || !depositTransferred}>
                {submitting ? 'Placing Order...' : 'Place Order'}
              </Button>
              {!depositTransferred && (
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Confirm deposit transfer to continue
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
