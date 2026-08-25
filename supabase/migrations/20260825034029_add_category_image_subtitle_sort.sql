/*
# Add image, subtitle, and sort order to categories

1. Purpose
   Allow the admin to fully control each category card shown on the homepage:
   the background image, a subtitle line (AR/EN), and the display order.
   The name columns already exist; this adds the missing visual pieces.

2. New Columns on `categories`
   - `image_url`    (text) — URL of the category card background image
   - `subtitle_en`  (text) — short tagline shown under the category name (EN)
   - `subtitle_ar`  (text) — short tagline shown under the category name (AR)
   - `sort_order`   (int)  — display order on the homepage (lower = first)

3. Defaults
   All columns default to empty string / zero so existing rows remain valid.
   A backfill seeds the four original homepage categories with their current
   images and a sensible sort order so the homepage looks identical until
   the admin changes something.

4. Security
   No new tables. RLS already enabled on `categories` with anon CRUD.
   No policy changes needed.
*/

ALTER TABLE categories
  ADD COLUMN IF NOT EXISTS image_url text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS subtitle_en text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS subtitle_ar text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS sort_order int NOT NULL DEFAULT 0;

-- Backfill known categories with their current homepage images + order
UPDATE categories SET image_url = 'https://k.top4top.io/p_3864cbbh91.png', sort_order = 1 WHERE id = 'tshirts';
UPDATE categories SET image_url = 'https://a.top4top.io/p_3864ar0xe3.png', sort_order = 2 WHERE id = 'pants';
UPDATE categories SET image_url = 'https://b.top4top.io/p_3864vdhqp4.png', sort_order = 3 WHERE id = 'shorts';
UPDATE categories SET image_url = 'https://l.top4top.io/p_3864mn7902.png', sort_order = 4 WHERE id = 'caps';

-- Add an index on sort_order for homepage queries
CREATE INDEX IF NOT EXISTS idx_categories_sort_order ON categories(sort_order);
