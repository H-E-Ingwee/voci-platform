-- Run in Supabase Dashboard → Storage after creating buckets:
-- gallery, partner-logos, submissions, avatars (all public read where noted)

-- Bucket: partner-logos (public)
-- Policy: public read
-- CREATE POLICY "Public read partner logos" ON storage.objects FOR SELECT USING (bucket_id = 'partner-logos');
-- Policy: staff upload
-- CREATE POLICY "Staff upload partner logos" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'partner-logos' AND is_staff(auth.uid()));

-- Bucket: gallery (public)
-- Bucket: submissions (authenticated upload, owner read)
-- Bucket: avatars (public read, owner write)
