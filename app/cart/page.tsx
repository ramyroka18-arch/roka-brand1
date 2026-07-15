'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight, Bookmark, RotateCcw } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { useCart } from '@/lib/context/cart-context';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CartPage() {
  const { items, savedItems, updateQuantity, removeItem, saveForLater, moveToCart, removeSaved, subtotal, count } = useCart();
  const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 60;
  const total = subtotal + shipping;

  if (count === 0 && savedItems.length === 0) {
    return (
      <PageShell>
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
          <h1 className="font-display text-3xl font-bold lg:text-4xl">Shopping Cart</h1>
          <div className="mt-16 flex flex-col items-center justify-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-9 w-9 text-muted-foreground" />
            </div>
            <p className="mt-6 text-lg font-medium">Your cart is empty</p>
            <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
              Discover our curated collection of premium fashion and beauty.
            </p>
            <Button asChild className="mt-6 rounded-full">
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <h1 className="font-display text-3xl font-bold lg:text-4xl">Shopping Cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">{count} item{count !== 1 ? 's' : ''}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {count === 0 ? (
              <div className="rounded-2xl border border-border/60 bg-card p-8 text-center">
                <p className="text-sm text-muted-foreground">Your cart is empty. Browse our collection and add items.</p>
                <Button asChild className="mt-4 rounded-full">
                  <Link href="/products">Shop Now</Link>
                </Button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 rounded-2xl border border-border/60 bg-card p-4 animate-fade-up"
                >
                  <Link href={`/products/${item.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/products/${item.slug}`} className="text-sm font-medium hover:text-primary line-clamp-2">
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-1 flex gap-3 text-xs text-muted-foreground">
                      {item.size && <span>Size: {item.size}</span>}
                      {item.color && (
                        <span className="flex items-center gap-1">
                          Color:
                          <span className="inline-block h-3 w-3 rounded-full border border-border" style={{ backgroundColor: item.color }} />
                        </span>
                      )}
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="flex items-center rounded-full border border-border">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.size, item.color)}
                          className="flex h-8 w-8 items-center justify-center rounded-l-full hover:bg-muted"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.size, item.color)}
                          className="flex h-8 w-8 items-center justify-center rounded-r-full hover:bg-muted"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                    {/* Save for later */}
                    <button
                      onClick={() => saveForLater(item.productId, item.size, item.color)}
                      className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors self-start"
                    >
                      <Bookmark className="h-3.5 w-3.5" /> Save for later
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Saved for later */}
            {savedItems.length > 0 && (
              <div className="mt-8">
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <Bookmark className="h-5 w-5 text-primary" />
                  Saved for Later ({savedItems.length})
                </h2>
                <div className="mt-4 space-y-3">
                  {savedItems.map((item) => (
                    <div
                      key={`saved-${item.productId}-${item.size}-${item.color}`}
                      className="flex gap-4 rounded-2xl border border-border/60 bg-muted/20 p-4"
                    >
                      <Link href={`/products/${item.slug}`} className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <Link href={`/products/${item.slug}`} className="text-sm font-medium hover:text-primary line-clamp-1">
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">{formatPrice(item.price)}</p>
                        <div className="mt-auto flex items-center gap-3 pt-2">
                          <button
                            onClick={() => moveToCart(item.productId, item.size, item.color)}
                            className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                          >
                            <RotateCcw className="h-3.5 w-3.5" /> Move to cart
                          </button>
                          <button
                            onClick={() => removeSaved(item.productId, item.size, item.color)}
                            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-2xl border border-border/60 bg-card p-6">
              <h2 className="font-semibold text-lg">Order Summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-primary">
                    Add {formatPrice(1500 - subtotal)} more for free shipping
                  </p>
                )}
                <div className="border-t border-border/60 pt-3 flex justify-between text-base">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex gap-2">
                  <Input placeholder="Promo code" className="flex-1" />
                  <Button variant="outline">Apply</Button>
                </div>
              </div>

              <Button asChild size="lg" className="mt-5 w-full rounded-full">
                <Link href="/checkout">
                  Checkout <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost" className="mt-2 w-full">
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
