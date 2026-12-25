'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, ChevronLeft, Heart, Minus, Plus, ShoppingBag, Star, Truck, ShieldCheck, RefreshCw, Zap, ZoomIn, X, Play } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { fetchProductBySlug, fetchRelatedProducts } from '@/lib/supabase/product-service';
import { useCart } from '@/lib/context/cart-context';
import { useWishlist } from '@/lib/context/wishlist-context';
import { useBuyNow } from '@/lib/context/buy-now-context';
import { useRecentlyViewed } from '@/lib/hooks/use-recently-viewed';
import { useI18n } from '@/lib/context/i18n-context';
import { SmartRecommendations } from '@/components/product/smart-recommendations';
import { formatPrice, discountPercent, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Product } from '@/lib/types';

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { lang } = useI18n();
  const isAr = lang === 'ar';

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenIndex, setFullscreenIndex] = useState(0);

  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { setBuyNow } = useBuyNow();
  const { trackView } = useRecentlyViewed();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setIsNotFound(false);
      try {
        const p = await fetchProductBySlug(params.slug);
        if (cancelled) return;
        if (!p) {
          setProduct(null);
          setIsNotFound(true);
          return;
        }
        setProduct(p);
        setSelectedColor(p.colors[0] || '');
        setSelectedSize(p.sizes[0] || '');
        trackView(p.id);
        const rel = await fetchRelatedProducts(p, 4);
        if (!cancelled) setRelated(rel);
      } catch {
        if (!cancelled) {
          setProduct(null);
          setIsNotFound(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [params.slug, trackView]);

  const handleBuyNow = useCallback(() => {
    if (!product) return;
    setBuyNow(product, { size: selectedSize, color: selectedColor, quantity });
    router.push('/checkout?buyNow=1');
  }, [product, selectedColor, selectedSize, quantity, router, setBuyNow]);

  // Fullscreen swipe
  const nextImage = () => setFullscreenIndex((i) => (i + 1) % (product?.images.length ?? 1));
  const prevImage = () => setFullscreenIndex((i) => (i - 1 + (product?.images.length ?? 1)) % (product?.images.length ?? 1));

  // Touch swipe
  const [touchStart, setTouchStart] = useState(0);
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextImage();
      else prevImage();
    }
  };

  if (loading) {
    return (
      <PageShell>
        <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="aspect-square animate-pulse rounded-2xl bg-muted" />
            <div className="space-y-4">
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              <div className="h-8 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-6 w-1/3 animate-pulse rounded bg-muted" />
              <div className="h-20 w-full animate-pulse rounded bg-muted" />
            </div>
          </div>
        </div>
      </PageShell>
    );
  }

  if (isNotFound || !product) {
    return (
      <PageShell>
        <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold">
            {isAr ? 'المنتج غير موجود' : 'Product Not Found'}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {isAr
              ? 'عذراً، لم نتمكن من العثور على المنتج الذي تبحثين عنه. ربما تم نقله أو نفذت كميته.'
              : "Sorry, we couldn't find the product you're looking for. It may have been moved or is no longer available."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/products">
                {isAr ? 'تصفح جميع المنتجات' : 'Browse All Products'}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8">
              <Link href="/">
                {isAr ? 'العودة للرئيسية' : 'Back to Home'}
              </Link>
            </Button>
          </div>
        </div>
      </PageShell>
    );
  }

  const wished = has(product.id);
  const discount = discountPercent(product.price, product.oldPrice);
  const displayName = isAr && product.nameAr ? product.nameAr : product.name;
  const displayDesc = isAr && product.descriptionAr ? product.descriptionAr : product.description;

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap">
          <Link href="/" className="hover:text-primary">{isAr ? 'الرئيسية' : 'Home'}</Link>
          <ChevronRight className="h-4 w-4 ltr-flip" />
          <Link href={`/categories/${product.category}`} className="hover:text-primary capitalize">{product.category}</Link>
          <ChevronRight className="h-4 w-4 ltr-flip" />
          <span className="text-foreground line-clamp-1">{displayName}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div className="flex flex-col gap-4">
            <div
              className="relative aspect-square overflow-hidden rounded-2xl border border-border/60 bg-muted cursor-zoom-in group"
              onClick={() => { setFullscreenIndex(activeImage); setFullscreen(true); }}
            >
              <Image
                src={product.images[activeImage]}
                alt={displayName}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {discount > 0 && (
                <span dir="ltr" className="absolute left-4 top-4 rounded-full bg-destructive px-3 py-1.5 text-xs font-bold text-white">
                  -{discount}%
                </span>
              )}
              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full glass-strong text-foreground">
                <ZoomIn className="h-4 w-4" />
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn('relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors', activeImage === i ? 'border-primary' : 'border-border hover:border-primary/40')}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
                {product.video && (
                  <button
                    onClick={() => setActiveImage(0)}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-border flex items-center justify-center bg-muted hover:border-primary/40"
                  >
                    <Play className="h-6 w-6 text-primary" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">{product.brand}</p>
              {product.isTrending && (
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">TRENDING</span>
              )}
              {product.isFlashSale && (
                <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-bold text-destructive">FLASH SALE</span>
              )}
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold lg:text-3xl">{displayName}</h1>
            {product.sku && (
              <p className="mt-1 text-xs text-muted-foreground">SKU: {product.sku}</p>
            )}

            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={cn('h-4 w-4', s <= Math.round(product.rating) ? 'fill-gold text-gold' : 'text-muted-foreground')} />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">· {product.reviewCount} reviews</span>
            </div>

            <div className="mt-5 flex items-end gap-3">
              <span className="font-display text-3xl font-bold">{formatPrice(product.price, product.currency)}</span>
              {product.oldPrice && (
                <span className="mb-1 text-lg text-muted-foreground line-through">{formatPrice(product.oldPrice, product.currency)}</span>
              )}
              {discount > 0 && (
                <span className="mb-1.5 rounded-full bg-destructive/15 px-2.5 py-1 text-xs font-bold text-destructive">Save {discount}%</span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-foreground/75">{displayDesc}</p>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold">{isAr ? 'اللون' : 'Color'}</p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Color ${color}`}
                      className={cn('h-9 w-9 rounded-full border-2 transition-all', selectedColor === color ? 'border-primary ring-2 ring-primary/30 scale-110' : 'border-border')}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold">{isAr ? 'المقاس' : 'Size'}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn('min-w-[3rem] rounded-lg border px-3 py-2 text-sm font-medium transition-colors', selectedSize === size ? 'border-primary bg-primary text-white' : 'border-border bg-muted/40 hover:border-primary/40')}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="mt-7 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-border">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center rounded-l-full hover:bg-muted transition-colors" aria-label="Decrease quantity">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                <button onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))} className="flex h-11 w-11 items-center justify-center rounded-r-full hover:bg-muted transition-colors" aria-label="Increase quantity">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button size="lg" className="flex-1 rounded-full" onClick={() => addItem(product, { size: selectedSize, color: selectedColor, quantity })} disabled={!product.inStock}>
                <ShoppingBag className="mr-2 h-4 w-4" />
                {product.inStock ? (isAr ? 'أضف للسلة' : 'Add to Cart') : (isAr ? 'غير متوفر' : 'Out of Stock')}
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-4" onClick={() => toggle(product.id)} aria-label="Toggle wishlist">
                <Heart className={cn('h-5 w-5', wished && 'fill-accent text-accent')} />
              </Button>
            </div>

            <Button size="lg" variant="outline" className="mt-3 w-full rounded-full border-primary/40 text-primary hover:bg-primary/10 hover:text-primary" onClick={handleBuyNow} disabled={!product.inStock}>
              <Zap className="mr-2 h-4 w-4" /> {isAr ? 'اشتر الآن' : 'Buy Now — Skip Cart'}
            </Button>

            {product.inStock && (
              <p className="mt-3 text-xs text-success">● {isAr ? `متوفر — ${product.stockCount} قطعة` : `In stock — ${product.stockCount} available`}</p>
            )}

            {/* Trust badges */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border/60 pt-6">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <Truck className="h-5 w-5 text-primary" />
                <p className="text-[11px] text-muted-foreground">{isAr ? 'شحن مجاني فوق ١٥٠٠ ج' : 'Free shipping over EGP 1,500'}</p>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <p className="text-[11px] text-muted-foreground">{isAr ? 'أصلي ١٠٠٪' : '100% authentic'}</p>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-center">
                <RefreshCw className="h-5 w-5 text-primary" />
                <p className="text-[11px] text-muted-foreground">{isAr ? 'إرجاع خلال ١٤ يوم' : '14-day returns'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14 max-w-3xl">
          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">{isAr ? 'التفاصيل' : 'Details'}</TabsTrigger>
              <TabsTrigger value="specs">{isAr ? 'المواصفات' : 'Specifications'}</TabsTrigger>
              <TabsTrigger value="reviews">{isAr ? 'المراجعات' : 'Reviews'}</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-6">
              <ul className="space-y-2.5">
                {product.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {d}
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="specs" className="mt-6">
              <div className="overflow-hidden rounded-xl border border-border/60">
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Brand</td><td className="px-4 py-3">{product.brand}</td></tr>
                    <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Category</td><td className="px-4 py-3 capitalize">{product.category}</td></tr>
                    {product.sku && <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">SKU</td><td className="px-4 py-3">{product.sku}</td></tr>}
                    {product.barcode && <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Barcode</td><td className="px-4 py-3">{product.barcode}</td></tr>}
                    {product.material && <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Material</td><td className="px-4 py-3">{product.material}</td></tr>}
                    {product.weight && <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Weight</td><td className="px-4 py-3">{product.weight}g</td></tr>}
                    <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Colors</td><td className="px-4 py-3">{product.colors.length}</td></tr>
                    <tr className="border-b border-border/60"><td className="bg-muted/40 px-4 py-3 font-medium">Sizes</td><td className="px-4 py-3">{product.sizes.join(', ')}</td></tr>
                    <tr><td className="bg-muted/40 px-4 py-3 font-medium">Tags</td><td className="px-4 py-3">{product.tags.join(', ')}</td></tr>
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="font-display text-4xl font-bold">{product.rating.toFixed(1)}</p>
                  <div className="mt-1 flex justify-center">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={cn('h-4 w-4', s <= Math.round(product.rating) ? 'fill-gold text-gold' : 'text-muted-foreground')} />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{product.reviewCount} reviews</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-2">
                      <span className="w-3 text-xs text-muted-foreground">{star}</span>
                      <Star className="h-3 w-3 fill-gold text-gold" />
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-gold" style={{ width: `${star === 5 ? 68 : star === 4 ? 22 : star === 3 ? 7 : star === 2 ? 2 : 1}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold">{isAr ? 'قد يعجبك أيضاً' : 'You May Also Like'}</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* AI Smart Recommendations */}
        <div className="mt-16">
          <SmartRecommendations product={product} />
        </div>
      </div>

      {/* Fullscreen Gallery */}
      {fullscreen && product && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm" onClick={() => setFullscreen(false)}>
          <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setFullscreen(false)}>
            <X className="h-5 w-5" />
          </button>
          <button className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="relative h-[80vh] w-[90vw] max-w-4xl" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onClick={(e) => e.stopPropagation()}>
            <Image src={product.images[fullscreenIndex]} alt={displayName} fill className="object-contain" sizes="90vw" />
          </div>
          <button className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {product.images.map((_, i) => (
              <button key={i} onClick={(e) => { e.stopPropagation(); setFullscreenIndex(i); }} className={cn('h-2 rounded-full transition-all', fullscreenIndex === i ? 'w-8 bg-white' : 'w-2 bg-white/40')} />
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
