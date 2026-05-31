-- Gallery items for public session photos
CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  session_date DATE,
  pillar TEXT,
  caption TEXT,
  image_url TEXT NOT NULL,
  featured BOOLEAN DEFAULT false,
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY gallery_read ON gallery_items FOR SELECT USING (published = true);
CREATE POLICY gallery_staff ON gallery_items FOR ALL USING (is_staff(auth.uid()));
