/**
 * Seed script: inserts the existing hardcoded products into the Supabase
 * products table. Run with: npx tsx scripts/seed-products.ts
 *
 * Each product is mapped from the UI Product type to the ProductRow schema.
 * Arabic titles/descriptions are generated from the English ones with a
 * prefix since we don't have manual translations yet.
 */

import { createClient } from '@supabase/supabase-js';
import { products } from '../lib/data/products';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  const rows = products.map((p, i) => ({
    title_en: p.name,
    title_ar: p.name, // Will be updated with real Arabic translations
    slug: p.slug,
    description_en: p.description,
    description_ar: p.description,
    short_description_en: p.shortDescription || p.description.slice(0, 120),
    short_description_ar: p.shortDescription || p.description.slice(0, 120),
    sku: `RB-${p.id.toUpperCase().padStart(6, '0')}`,
    barcode: `622${String(1000000 + i).padStart(10, '0')}`,
    category: p.category,
    subcategory: null,
    brand: p.brand,
    collection: null,
    price: p.price,
    old_price: p.oldPrice || null,
    discount: p.discount || 0,
    currency: p.currency || 'EGP',
    stock_quantity: p.stockCount,
    status: 'active',
    is_featured: p.isFeatured || false,
    is_best_seller: p.isBestSeller || false,
    is_new_arrival: p.isNewArrival || false,
    is_trending: p.isTrending || false,
    is_flash_sale: p.isOnOffer && (p.discount || 0) >= 25,
    images: p.images,
    video: null,
    variants: [],
    colors: p.colors,
    sizes: p.sizes,
    material: p.materials?.[0] || null,
    weight: null,
    tags: p.tags,
    rating: p.rating,
    review_count: p.reviewCount,
    details: p.details,
  }));

  const { data, error } = await supabase
    .from('products')
    .upsert(rows, { onConflict: 'slug', ignoreDuplicates: false });

  if (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }

  console.log(`Seeded ${rows.length} products into Supabase`);
}

seed();
