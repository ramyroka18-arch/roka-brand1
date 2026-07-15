/*
# Create products catalog table

## Overview
Creates a scalable product catalog table in Supabase to replace the hardcoded
product data in lib/data/products.ts. Each product supports bilingual titles
and descriptions (Arabic + English), full inventory tracking, variants,
images, video, and merchandising flags (featured, best seller, new arrival,
trending, flash sale).

## New Tables
- `products` — full product catalog with bilingual fields, inventory, variants, media
## Indexes
- slug, sku (unique), category, brand, status, featured, created_at, price, rating
- GIN full-text search index across title/description/brand/tags (Arabic + English)
## Security
- RLS enabled. Public SELECT for anon+authenticated (storefront catalog).
- Authenticated INSERT/UPDATE/DELETE (admin writes).
## Notes
1. jsonb columns store arrays (images, variants, colors, sizes, tags, details).
2. updated_at auto-maintained via trigger.
3. Full-text search uses 'simple' config to support both Arabic and English.
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en text NOT NULL,
  title_ar text NOT NULL,
  slug text UNIQUE NOT NULL,
  description_en text,
  description_ar text,
  short_description_en text,
  short_description_ar text,
  sku text UNIQUE,
  barcode text,
  category text NOT NULL,
  subcategory text,
  brand text NOT NULL,
  collection text,
  price numeric(10,2) NOT NULL,
  old_price numeric(10,2),
  discount numeric(5,2) DEFAULT 0,
  currency text NOT NULL DEFAULT 'EGP',
  stock_quantity integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  is_featured boolean NOT NULL DEFAULT false,
  is_best_seller boolean NOT NULL DEFAULT false,
  is_new_arrival boolean NOT NULL DEFAULT false,
  is_trending boolean NOT NULL DEFAULT false,
  is_flash_sale boolean NOT NULL DEFAULT false,
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  video text,
  variants jsonb NOT NULL DEFAULT '[]'::jsonb,
  colors jsonb NOT NULL DEFAULT '[]'::jsonb,
  sizes jsonb NOT NULL DEFAULT '[]'::jsonb,
  material text,
  weight numeric(8,2),
  tags jsonb NOT NULL DEFAULT '[]'::jsonb,
  rating numeric(3,2) NOT NULL DEFAULT 0,
  review_count integer NOT NULL DEFAULT 0,
  details jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_slug ON products (slug);
CREATE INDEX IF NOT EXISTS idx_products_sku ON products (sku);
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products (brand);
CREATE INDEX IF NOT EXISTS idx_products_status ON products (status);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products (is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_products_created_at ON products (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_price ON products (price);
CREATE INDEX IF NOT EXISTS idx_products_rating ON products (rating DESC);

-- Full-text search across Arabic + English titles, descriptions, brand, tags
CREATE INDEX IF NOT EXISTS idx_products_search ON products USING gin (
  to_tsvector('simple',
    coalesce(title_en, '') || ' ' ||
    coalesce(title_ar, '') || ' ' ||
    coalesce(description_en, '') || ' ' ||
    coalesce(description_ar, '') || ' ' ||
    coalesce(brand, '') || ' ' ||
    coalesce(tags::text, '')
  )
);

CREATE OR REPLACE FUNCTION update_products_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_products_updated_at ON products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_products_updated_at();

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_products" ON products;
CREATE POLICY "anon_read_products"
  ON products FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "auth_insert_products" ON products;
CREATE POLICY "auth_insert_products"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_products" ON products;
CREATE POLICY "auth_update_products"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_products" ON products;
CREATE POLICY "auth_delete_products"
  ON products FOR DELETE
  TO authenticated
  USING (true);
