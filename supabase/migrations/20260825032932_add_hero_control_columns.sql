/*
# Add hero banner control columns to site_settings

1. Purpose
   Allow the admin to fully control the homepage hero banner:
   the background image, the CTA button label (AR/EN), and the CTA button link.
   The headline and subtext columns already exist; this adds the missing pieces.

2. New Columns on `site_settings`
   - `hero_image`     (text) — URL of the hero background image (uploaded via Storage or pasted)
   - `hero_cta_en`    (text) — CTA button label in English
   - `hero_cta_ar`    (text) — CTA button label in Arabic
   - `hero_cta_link`  (text) — internal path or external URL the CTA button points to

3. Defaults
   All columns default to empty string so existing rows remain valid.
   A backfill sets sensible starting values for the existing single row (id=1).

4. Security
   No new tables. RLS already enabled on `site_settings`.
   No policy changes — existing anon-read + admin-write pattern is unchanged.
*/

ALTER TABLE site_settings
  ADD COLUMN IF NOT EXISTS hero_image text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hero_cta_en text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hero_cta_ar text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hero_cta_link text NOT NULL DEFAULT '';

-- Backfill the single settings row with sensible starting values
UPDATE site_settings
SET
  hero_cta_en  = COALESCE(NULLIF(hero_cta_en, ''),  'Shop the Collection'),
  hero_cta_ar  = COALESCE(NULLIF(hero_cta_ar, ''),  'تسوّق المجموعة'),
  hero_cta_link = COALESCE(NULLIF(hero_cta_link, ''), '/collections')
WHERE id = 1;
