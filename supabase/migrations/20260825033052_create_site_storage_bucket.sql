/*
# Create site storage bucket for hero images

1. Purpose
   A public storage bucket so the admin can upload the hero background image
   directly from the content management page.

2. Storage
   - Creates bucket `site` (public).
   - Allows public read; writes are handled via the anon key from the admin panel.

3. Policies
   - SELECT (public read): anon + authenticated can read all objects.
   - INSERT/UPDATE: anon + authenticated can upload (admin panel uses anon key).
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('site', 'site', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "site_public_read" ON storage.objects;
CREATE POLICY "site_public_read"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'site');

DROP POLICY IF EXISTS "site_anon_upload" ON storage.objects;
CREATE POLICY "site_anon_upload"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'site');

DROP POLICY IF EXISTS "site_anon_update" ON storage.objects;
CREATE POLICY "site_anon_update"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id = 'site') WITH CHECK (bucket_id = 'site');
