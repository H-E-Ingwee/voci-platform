ALTER TABLE resources ADD COLUMN IF NOT EXISTS audience TEXT NOT NULL DEFAULT 'members'
  CHECK (audience IN ('public', 'members'));

UPDATE resources SET audience = 'public' WHERE resource_type IN ('Policy', 'Guide') AND audience = 'members';
