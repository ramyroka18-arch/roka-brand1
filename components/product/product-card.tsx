'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Heart, Star, ShoppingBag, Eye, Zap } from 'lucide-react';
import { Product } from '@/lib/types';
import { useWishlist } from '@/lib/context/wishlist-context';
import { useCart } from '@/lib/context/cart-context';
import { useBuyNow } from '@/lib/context/buy-now-context';
import { formatPrice, discountPercent, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const router = useRouter();
  const { has, toggle } = useWishlist();
  const { addItem } = useCart();
  const { setBuyNow } = useBuyNow();
  const wished = has(product.id);
  const discount = discountPercent(product.price, product.oldPrice);

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBuyNow(product, { size: product.sizes[0], color: product.colors[0], quantity: 1 });
    router.push('/checkout?buyNow=1');
  };

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card card-hover animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 60, 480)}ms` }}
    >
      <Link href={`/products/${product.slug}`} className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span dir="ltr" className="rounded-full bg-destructive px-2.5 py-1 text-[10px] font-bold text-white">
              -{discount}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="rounded-full bg-success px-2.5 py-1 text-[10px] font-bold text-white">
              NEW
            </span>
          )}
          {product.isBestSeller && (
            <span className="rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold text-gold-foreground">
              BESTSELLER
            </span>
          )}
          {product.isTrending && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-white">
              TRENDING
            </span>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle(product.id);
          }}
          aria-label="Toggle wishlist"
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all',
            wished ? 'bg-accent text-white' : 'bg-black/40 text-white hover:bg-black/60',
          )}
        >
          <Heart className={cn('h-4 w-4', wished && 'fill-current')} />
        </button>

        {/* Quick View — appears on hover */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <Button
            size="sm"
            variant="secondary"
            className="flex-1 rounded-full glass-strong text-xs"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              router.push(`/products/${product.slug}`);
            }}
          >
            <Eye className="mr-1.5 h-3.5 w-3.5" /> Quick View
          </Button>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {product.brand}
        </p>
        <Link href={`/products/${product.slug}`} className="mt-1 line-clamp-2 text-sm font-medium leading-snug hover:text-primary transition-colors">
          {product.name}
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" />
          <span className="text-xs font-medium">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        <div className="mt-3 flex flex-col gap-2">
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-col">
              <span className="text-base font-bold text-foreground">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product.oldPrice, product.currency)}
                </span>
              )}
            </div>
            <Button
              size="icon"
              className="h-9 w-9 rounded-full"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem(product);
              }}
              aria-label="Add to cart"
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
          {/* Buy Now */}
          <Button
            size="sm"
            variant="outline"
            className="w-full rounded-full border-primary/30 text-primary hover:bg-primary/10 hover:text-primary text-xs"
            onClick={handleBuyNow}
          >
            <Zap className="mr-1.5 h-3.5 w-3.5" /> Buy Now
          </Button>
        </div>
      </div>
    </article>
  );
}
