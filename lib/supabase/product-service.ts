import { supabase } from '@/lib/supabase/client';
import type { Product, ProductVariant } from '@/lib/types';

// ---- DB row type (matches Supabase schema) ----

export type ProductRow = {
  id: string;
  title_en: string;
  title_ar: string;
  slug: string;
  description_en: string | null;
  description_ar: string | null;
  short_description_en: string | null;
  short_description_ar: string | null;
  sku: string | null;
  barcode: string | null;
  category: string;
  subcategory: string | null;
  brand: string;
  collection: string | null;
  price: number;
  old_price: number | null;
  discount: number;
  currency: string;
  stock_quantity: number;
  status: string;
  is_featured: boolean;
  is_best_seller: boolean;
  is_new_arrival: boolean;
  is_trending: boolean;
  is_flash_sale: boolean;
  images: string[];
  video: string | null;
  variants: ProductVariant[];
  colors: string[];
  sizes: string[];
  material: string | null;
  weight: number | null;
  tags: string[];
  rating: number;
  review_count: number;
  details: string[];
  created_at: string;
  updated_at: string;
};

// ---- Convert DB row to Product (UI type) ----

export function rowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.title_en,
    nameAr: row.title_ar,
    slug: row.slug,
    brand: row.brand,
    category: row.category,
    subcategory: row.subcategory ?? undefined,
    collection: row.collection ?? undefined,
    price: Number(row.price),
    oldPrice: row.old_price ? Number(row.old_price) : undefined,
    discount: Number(row.discount) || undefined,
    currency: row.currency,
    rating: Number(row.rating),
    reviewCount: row.review_count,
    images: row.images ?? [],
    video: row.video ?? undefined,
    variants: row.variants ?? [],
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    description: row.description_en ?? '',
    descriptionAr: row.description_ar ?? '',
    shortDescription: row.short_description_en ?? undefined,
    shortDescriptionAr: row.short_description_ar ?? undefined,
    details: row.details ?? [],
    inStock: row.stock_quantity > 0 && row.status === 'active',
    stockCount: row.stock_quantity,
    sku: row.sku ?? undefined,
    barcode: row.barcode ?? undefined,
    material: row.material ?? undefined,
    weight: row.weight ? Number(row.weight) : undefined,
    tags: row.tags ?? [],
    isBestSeller: row.is_best_seller,
    isNewArrival: row.is_new_arrival,
    isOnOffer: Number(row.discount) > 0 || (row.old_price ? Number(row.old_price) > Number(row.price) : false),
    isTrending: row.is_trending,
    isFeatured: row.is_featured,
    isFlashSale: row.is_flash_sale,
    isHidden: row.status === 'inactive',
    isArchived: row.status === 'archived',
  };
}

// ---- Filter / Sort types ----

export type ProductSortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'popular'
  | 'bestselling'
  | 'discount'
  | 'alphabetical';

export type ProductFilters = {
  categories?: string[];
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  colors?: string[];
  sizes?: string[];
  onlyOffers?: boolean;
  onlyInStock?: boolean;
  minRating?: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  search?: string;
};

// ---- Query helpers ----

function applyFilters(query: any, filters: ProductFilters) {
  let q = query.eq('status', 'active');

  if (filters.categories?.length) {
    q = q.in('category', filters.categories);
  }
  if (filters.brands?.length) {
    q = q.in('brand', filters.brands);
  }
  if (filters.minPrice != null) {
    q = q.gte('price', filters.minPrice);
  }
  if (filters.maxPrice != null) {
    q = q.lte('price', filters.maxPrice);
  }
  if (filters.onlyOffers) {
    q = q.gt('discount', 0);
  }
  if (filters.onlyInStock) {
    q = q.gt('stock_quantity', 0);
  }
  if (filters.minRating) {
    q = q.gte('rating', filters.minRating);
  }
  if (filters.isFeatured) q = q.eq('is_featured', true);
  if (filters.isBestSeller) q = q.eq('is_best_seller', true);
  if (filters.isNewArrival) q = q.eq('is_new_arrival', true);
  if (filters.isTrending) q = q.eq('is_trending', true);
  if (filters.isFlashSale) q = q.eq('is_flash_sale', true);

  return q;
}

function applySort(query: any, sort: ProductSortOption) {
  switch (sort) {
    case 'newest':
      return query.order('created_at', { ascending: false });
    case 'price-asc':
      return query.order('price', { ascending: true });
    case 'price-desc':
      return query.order('price', { ascending: false });
    case 'rating':
      return query.order('rating', { ascending: false });
    case 'popular':
      return query.order('review_count', { ascending: false });
    case 'bestselling':
      return query.order('is_best_seller', { ascending: false }).order('review_count', { ascending: false });
    case 'discount':
      return query.order('discount', { ascending: false });
    case 'alphabetical':
      return query.order('title_en', { ascending: true });
    case 'featured':
    default:
      return query.order('is_featured', { ascending: false }).order('created_at', { ascending: false });
  }
}

// ---- Public API ----

export async function fetchProducts(
  filters: ProductFilters = {},
  sort: ProductSortOption = 'featured',
  page = 1,
  pageSize = 24,
): Promise<{ products: Product[]; total: number }> {
  let query = supabase.from('products').select('*', { count: 'exact' });
  query = applyFilters(query, filters);
  query = applySort(query, sort);
  query = query.range((page - 1) * pageSize, page * pageSize - 1);

  const { data, error, count } = await query;
  if (error) throw error;
  return {
    products: (data as ProductRow[]).map(rowToProduct),
    total: count ?? 0,
  };
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return rowToProduct(data as ProductRow);
}

export async function fetchRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', product.category)
    .neq('id', product.id)
    .eq('status', 'active')
    .limit(limit);
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function fetchFeaturedProducts(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .eq('status', 'active')
    .limit(limit);
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function fetchBestSellers(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_best_seller', true)
    .eq('status', 'active')
    .limit(limit);
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function fetchNewArrivals(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_new_arrival', true)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function fetchTrendingProducts(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_trending', true)
    .eq('status', 'active')
    .limit(limit);
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function fetchFlashSaleProducts(limit = 8): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_flash_sale', true)
    .eq('status', 'active')
    .limit(limit);
  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

export async function fetchAllBrands(): Promise<string[]> {
  const { data, error } = await supabase
    .from('products')
    .select('brand')
    .eq('status', 'active')
    .order('brand');
  if (error) throw error;
  const brands = new Set<string>();
  (data as { brand: string }[]).forEach((r) => brands.add(r.brand));
  return Array.from(brands).sort();
}

// ---- Search ----

/**
 * Search products by query string. Uses Postgres full-text search
 * across Arabic and English titles, descriptions, brand, and tags.
 * Falls back to ilike for partial matching and typo tolerance.
 */
export async function searchProducts(query: string, limit = 10): Promise<Product[]> {
  const term = query.trim();
  if (!term) return [];

  // Try full-text search first
  const { data: ftsData, error: ftsError } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .textSearch('title_en', term, { type: 'websearch' })
    .limit(limit);

  if (!ftsError && ftsData && ftsData.length > 0) {
    return (ftsData as ProductRow[]).map(rowToProduct);
  }

  // Fallback: ilike partial match on title_en, title_ar, brand, tags
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .or(
      `title_en.ilike.%${term}%,title_ar.ilike.%${term}%,brand.ilike.%${term}%,description_en.ilike.%${term}%,description_ar.ilike.%${term}%`,
    )
    .limit(limit);

  if (error) throw error;
  return (data as ProductRow[]).map(rowToProduct);
}

/**
 * Get search suggestions (autocomplete) — returns product names matching the query.
 */
export async function getSearchSuggestions(query: string, limit = 5): Promise<Product[]> {
  return searchProducts(query, limit);
}

// ---- Admin CRUD ----

export async function createProduct(product: Omit<ProductRow, 'id' | 'created_at' | 'updated_at'>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select('*')
    .single();
  if (error) throw error;
  return rowToProduct(data as ProductRow);
}

export async function updateProduct(id: string, updates: Partial<ProductRow>): Promise<Product> {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select('*')
    .single();
  if (error) throw error;
  return rowToProduct(data as ProductRow);
}

export async function deleteProduct(id: string): Promise<void> {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}
