'use client';

import { useMemo, useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ProductGridSkeleton } from '@/components/ui/skeleton-loader';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/data/categories';
import { fetchProducts, fetchAllBrands, type ProductSortOption } from '@/lib/supabase/product-service';
import type { Product } from '@/lib/types';

const sortOptions: { value: ProductSortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'bestselling', label: 'Best Selling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'discount', label: 'Biggest Discount' },
  { value: 'alphabetical', label: 'Alphabetical' },
];

const allColors = ['#4a1d6e', '#0d0d0d', '#7d1d3f', '#c9a96e', '#f5e6d3', '#1a1a2e', '#e8d4a8', '#9a9a9a'];
const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size', 'Standard', '35', '36', '37', '38', '39', '40', '41'];
const ratingOptions = [4, 3, 2];

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get('filter');
  const searchQuery = searchParams.get('q');

  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [minPrice, setMinPrice] = useState(0);
  const [sort, setSort] = useState<ProductSortOption>('featured');
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (initialFilter === 'bestseller') setSort('bestselling');
    else if (initialFilter === 'new') setSort('newest');
    else if (initialFilter === 'trending') setSort('popular');
    else if (initialFilter === 'featured') setSort('featured');
  }, [initialFilter]);

  useEffect(() => {
    fetchAllBrands().then(setBrands).catch(() => {});
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { products: data, total: count } = await fetchProducts(
        {
          categories: selectedCats.length ? selectedCats : undefined,
          brands: selectedBrands.length ? selectedBrands : undefined,
          minPrice: minPrice > 0 ? minPrice : undefined,
          maxPrice: maxPrice < 3000 ? maxPrice : undefined,
          onlyOffers: onlyOffers || undefined,
          onlyInStock: onlyInStock || undefined,
          minRating: minRating > 0 ? minRating : undefined,
          search: searchQuery || undefined,
        },
        sort,
      );
      setProducts(data);
      setTotal(count);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCats, selectedBrands, minPrice, maxPrice, onlyOffers, onlyInStock, minRating, sort, searchQuery]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Client-side color/size filtering (jsonb array containment)
  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedColors.length > 0) {
      list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c)));
    }
    if (selectedSizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }
    return list;
  }, [products, selectedColors, selectedSizes]);

  const toggleCat = (slug: string) =>
    setSelectedCats((prev) => (prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]));
  const toggleBrand = (brand: string) =>
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));
  const toggleColor = (color: string) =>
    setSelectedColors((prev) => (prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]));
  const toggleSize = (size: string) =>
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]));

  const hasActiveFilters =
    selectedCats.length > 0 ||
    selectedBrands.length > 0 ||
    onlyOffers ||
    onlyInStock ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    minRating > 0 ||
    minPrice > 0 ||
    maxPrice < 3000 ||
    Boolean(searchQuery);

  const clearSearch = () => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete('q');
    const qs = nextParams.toString();
    router.push(qs ? `/products?${qs}` : '/products');
  };

  const clearAll = () => {
    setSelectedCats([]);
    setSelectedBrands([]);
    setMaxPrice(3000);
    setMinPrice(0);
    setOnlyOffers(false);
    setOnlyInStock(false);
    setSelectedColors([]);
    setSelectedSizes([]);
    setMinRating(0);
    if (searchQuery || initialFilter) {
      router.push('/products');
    }
  };

  const FilterPanel = () => (
    <div className="space-y-7">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Categories</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.slice(0, 12).map((c) => (
            <button
              key={c.id}
              onClick={() => toggleCat(c.slug)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                selectedCats.includes(c.slug)
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-muted/50 text-foreground/80 hover:border-primary/40',
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Brands</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => toggleBrand(brand)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                  selectedBrands.includes(brand)
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-muted/50 text-foreground/80 hover:border-primary/40',
                )}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Price Range</h3>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1">
            <label className="text-xs text-muted-foreground">Min: EGP {minPrice.toLocaleString()}</label>
            <input type="range" min={0} max={3000} step={100} value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} className="mt-1 w-full accent-primary" />
          </div>
          <div className="flex-1">
            <label className="text-xs text-muted-foreground">Max: EGP {maxPrice.toLocaleString()}</label>
            <input type="range" min={100} max={3000} step={100} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-1 w-full accent-primary" />
          </div>
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Color</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color}
              onClick={() => toggleColor(color)}
              aria-label={`Filter by color ${color}`}
              className={cn('h-8 w-8 rounded-full border-2 transition-all', selectedColors.includes(color) ? 'border-primary ring-2 ring-primary/30 scale-110' : 'border-border hover:border-primary/40')}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Size</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={cn('min-w-[2.5rem] rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors', selectedSizes.includes(size) ? 'border-primary bg-primary text-white' : 'border-border bg-muted/40 hover:border-primary/40')}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Rating</h3>
        <div className="mt-3 space-y-2">
          {ratingOptions.map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(minRating === r ? 0 : r)}
              aria-label={`${r} stars & up`}
              className={cn('flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors', minRating === r ? 'bg-primary/10 text-primary' : 'hover:bg-muted')}
            >
              <span className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className={cn('text-base', s <= r ? 'text-gold' : 'text-muted-foreground')}>★</span>
                ))}
              </span>
              <span className="text-xs text-muted-foreground">& up</span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
          <input type="checkbox" checked={onlyOffers} onChange={(e) => setOnlyOffers(e.target.checked)} className="h-4 w-4 rounded accent-primary" />
          On offer only
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
          <input type="checkbox" checked={onlyInStock} onChange={(e) => setOnlyInStock(e.target.checked)} className="h-4 w-4 rounded accent-primary" />
          In stock only
        </label>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearAll}>Clear all filters</Button>
      )}
    </div>
  );

  return (
    <PageShell>
      <div className="mx-auto max-w-[1600px] px-4 lg:px-8 py-8">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold lg:text-4xl">Shop All</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {loading ? 'Loading...' : `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={sort} onValueChange={(v) => setSort(v as ProductSortOption)}>
              <SelectTrigger className="w-[160px] lg:w-[200px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Filters">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] overflow-y-auto">
                <div className="p-6">
                  <h2 className="font-display text-lg font-bold">Filters</h2>
                  <div className="mt-6"><FilterPanel /></div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Active filter chips */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap gap-2">
            {searchQuery && (
              <button onClick={clearSearch} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Search: &quot;{searchQuery}&quot; <X className="h-3 w-3" />
              </button>
            )}
            {selectedCats.map((slug) => {
              const cat = categories.find((c) => c.slug === slug);
              return cat ? (
                <button key={slug} onClick={() => toggleCat(slug)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {cat.name} <X className="h-3 w-3" />
                </button>
              ) : null;
            })}
            {selectedBrands.map((brand) => (
              <button key={brand} onClick={() => toggleBrand(brand)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {brand} <X className="h-3 w-3" />
              </button>
            ))}
            {selectedColors.map((color) => (
              <button key={color} onClick={() => toggleColor(color)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <span className="h-3 w-3 rounded-full border border-border" style={{ backgroundColor: color }} />
                <X className="h-3 w-3" />
              </button>
            ))}
            {selectedSizes.map((size) => (
              <button key={size} onClick={() => toggleSize(size)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {size} <X className="h-3 w-3" />
              </button>
            ))}
            {onlyOffers && (
              <button onClick={() => setOnlyOffers(false)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                On Offer <X className="h-3 w-3" />
              </button>
            )}
            {onlyInStock && (
              <button onClick={() => setOnlyInStock(false)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                In Stock <X className="h-3 w-3" />
              </button>
            )}
            {minRating > 0 && (
              <button onClick={() => setMinRating(0)} className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {minRating}★ & up <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        <div className="mt-8 flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28">
              <div className="flex items-center gap-2 mb-5">
                <SlidersHorizontal className="h-4 w-4" />
                <h2 className="font-semibold">Filters</h2>
              </div>
              <FilterPanel />
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {loading ? (
              <ProductGridSkeleton count={12} />
            ) : filtered.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <X className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-lg font-medium">No products match your filters</p>
                <p className="mt-1 text-sm text-muted-foreground">Try adjusting your selection.</p>
                <Button variant="outline" className="mt-4 rounded-full" onClick={clearAll}>Clear all filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
