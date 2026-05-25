-- Seed MUT Cohort 1 and four hubs
INSERT INTO chapters (id, name, institution, location) VALUES
  ('a0000000-0000-4000-8000-000000000001', 'MUT Campus', 'Murang''a University of Technology', 'Murang''a, Kenya');

INSERT INTO cohorts (id, chapter_id, name, slug, start_date, end_date) VALUES
  ('b0000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000001',
   'Cohort 1 — Foundation Phase', 'mut-cohort-1', '2026-01-15', '2026-03-28');

INSERT INTO hubs (slug, name, icon, description) VALUES
  ('business', 'Business & Entrepreneurship', '💼', 'Marketplace leadership and ethical enterprise'),
  ('creative', 'Creative & Innovation', '🎨', 'Creative communication and innovation'),
  ('advocacy', 'Community Advocacy', '🌍', 'Community impact and advocacy'),
  ('governance', 'Governance & Policy', '🏛️', 'Policy, governance, and civic leadership');

INSERT INTO events (title, description, event_type, starts_at, is_public) VALUES
  ('VOCI Speaker Series #1', 'Know Yourself Early — Foundation for Influence', 'speaker_series', '2026-03-01 18:00:00+03', true),
  ('Constitution Launch', 'Official launch of VOCI Constitution 2035', 'milestone', '2026-02-05 16:00:00+03', true);
