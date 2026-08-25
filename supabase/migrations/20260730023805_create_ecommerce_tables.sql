/*
# Create e-commerce catalog tables (single-tenant, no auth)

1. New Tables
- `categories`
  - `id` (text, primary key) — slug-style key e.g. 'tshirts'
  - `name_en` (text), `name_ar` (text) — localized labels
  - `created_at` (timestamptz)
- `collections`
  - `slug` (text, primary key)
  - `name_en`, `name_ar` (text)
  - `tagline_en`, `tagline_ar` (text)
  - `description_en`, `description_ar` (text)
  - `hero_image` (text) — URL
  - `inspiration_en`, `inspiration_ar` (text)
  - `created_at` (timestamptz)
- `products`
  - `id` (uuid, primary key)
  - `slug` (text, unique)
  - `name_en`, `name_ar` (text)
  - `category_id` (text, references categories)
  - `collection_slug` (text, references collections, nullable)
  - `price` (numeric)
  - `old_price` (numeric, nullable)
  - `images` (jsonb) — array of image URL strings
  - `colors` (jsonb) — array of {name_en, name_ar, hex}
  - `sizes` (jsonb) — array of strings
  - `badge` (text, nullable) — 'new' | 'bestSeller'
  - `stock` (int)
  - `description_en`, `description_ar` (text)
  - `story_en`, `story_ar` (text)
  - `material_en`, `material_ar` (text)
  - `rating` (numeric)
  - `reviews_count` (int)
  - `created_at` (timestamptz)
2. Security
- RLS enabled on all tables.
- Single-tenant (no sign-in): anon + authenticated get full CRUD (data is intentionally shared).
*/

CREATE TABLE IF NOT EXISTS categories (
  id text PRIMARY KEY,
  name_en text NOT NULL,
  name_ar text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_categories" ON categories;
CREATE POLICY "anon_select_categories" ON categories FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_categories" ON categories;
CREATE POLICY "anon_insert_categories" ON categories FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_categories" ON categories;
CREATE POLICY "anon_update_categories" ON categories FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_categories" ON categories;
CREATE POLICY "anon_delete_categories" ON categories FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS collections (
  slug text PRIMARY KEY,
  name_en text NOT NULL,
  name_ar text NOT NULL,
  tagline_en text NOT NULL DEFAULT '',
  tagline_ar text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ar text NOT NULL DEFAULT '',
  hero_image text NOT NULL DEFAULT '',
  inspiration_en text NOT NULL DEFAULT '',
  inspiration_ar text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_collections" ON collections;
CREATE POLICY "anon_select_collections" ON collections FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_collections" ON collections;
CREATE POLICY "anon_insert_collections" ON collections FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_collections" ON collections;
CREATE POLICY "anon_update_collections" ON collections FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_collections" ON collections;
CREATE POLICY "anon_delete_collections" ON collections FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name_en text NOT NULL,
  name_ar text NOT NULL,
  category_id text NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  collection_slug text REFERENCES collections(slug) ON DELETE SET NULL,
  price numeric NOT NULL DEFAULT 0,
  old_price numeric,
  images jsonb NOT NULL DEFAULT '[]'::jsonb,
  colors jsonb NOT NULL DEFAULT '[]'::jsonb,
  sizes jsonb NOT NULL DEFAULT '[]'::jsonb,
  badge text CHECK (badge IS NULL OR badge IN ('new','bestSeller')),
  stock int NOT NULL DEFAULT 0,
  description_en text NOT NULL DEFAULT '',
  description_ar text NOT NULL DEFAULT '',
  story_en text NOT NULL DEFAULT '',
  story_ar text NOT NULL DEFAULT '',
  material_en text NOT NULL DEFAULT '',
  material_ar text NOT NULL DEFAULT '',
  rating numeric NOT NULL DEFAULT 0,
  reviews_count int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "anon_select_products" ON products;
CREATE POLICY "anon_select_products" ON products FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_products" ON products;
CREATE POLICY "anon_insert_products" ON products FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_products" ON products;
CREATE POLICY "anon_update_products" ON products FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_products" ON products;
CREATE POLICY "anon_delete_products" ON products FOR DELETE TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_collection ON products(collection_slug);
CREATE INDEX IF NOT EXISTS idx_products_badge ON products(badge);
