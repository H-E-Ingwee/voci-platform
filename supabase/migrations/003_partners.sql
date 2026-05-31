-- Public partners showcase (marquee + about pages)
CREATE TABLE IF NOT EXISTS partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT,
  logo_url TEXT,
  website_url TEXT,
  status TEXT NOT NULL DEFAULT 'prospect' CHECK (status IN ('active', 'prospect')),
  sort_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
CREATE POLICY partners_public_read ON partners FOR SELECT USING (published = true);
CREATE POLICY partners_staff ON partners FOR ALL USING (is_staff(auth.uid()));

CREATE TRIGGER partners_updated_at
  BEFORE UPDATE ON partners
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Seed default partners (text-only until logos uploaded via admin)
INSERT INTO partners (name, category, status, sort_order, published) VALUES
  ('Murang''a University of Technology', 'University', 'active', 1, true),
  ('KESSHA', 'Education', 'prospect', 2, true),
  ('Safaricom Foundation', 'Corporate', 'prospect', 3, true),
  ('Equity Group Foundation', 'Corporate', 'prospect', 4, true),
  ('Ministry of Education / KICD', 'Government', 'prospect', 5, true),
  ('Office of the Dean of Students', 'University', 'prospect', 6, true),
  ('KEPSA', 'Business', 'prospect', 7, true),
  ('AISA', 'International Schools', 'prospect', 8, true),
  ('Council of International Schools', 'International Schools', 'prospect', 9, true),
  ('National Youth Council', 'Youth', 'prospect', 10, true),
  ('Mang''u High School', 'High School', 'prospect', 11, true),
  ('UNICEF Youth Envoy', 'Global', 'prospect', 12, true);
