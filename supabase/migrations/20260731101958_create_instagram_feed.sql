/*
# Create instagram_posts table (admin-managed feed, single-tenant, no auth)

1. New Tables
- `instagram_posts`
  - `id` (uuid, primary key)
  - `image_url` (text, not null) — URL of the Instagram image to display
  - `caption` (text, nullable) — optional caption text
  - `link` (text, nullable) — optional link the tile opens
  - `sort_order` (int, not null, default 0) — ordering, lower comes first
  - `is_active` (boolean, default true) — whether the post is shown on the site
  - `created_at` (timestamptz)
2. Security
- RLS enabled.
- Single-tenant (no sign-in): anon + authenticated get full CRUD (data is intentionally shared).
3. Indexes
- `idx_instagram_sort` on (is_active, sort_order) for fast ordered reads.
*/

CREATE TABLE IF NOT EXISTS instagram_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  caption text,
  link text,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE instagram_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_instagram" ON instagram_posts;
CREATE POLICY "anon_select_instagram" ON instagram_posts FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "anon_insert_instagram" ON instagram_posts;
CREATE POLICY "anon_insert_instagram" ON instagram_posts FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "anon_update_instagram" ON instagram_posts;
CREATE POLICY "anon_update_instagram" ON instagram_posts FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "anon_delete_instagram" ON instagram_posts;
CREATE POLICY "anon_delete_instagram" ON instagram_posts FOR DELETE TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_instagram_sort ON instagram_posts (is_active, sort_order);
