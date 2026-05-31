-- Hub moderation fields
ALTER TABLE hub_posts ADD COLUMN IF NOT EXISTS pinned BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE hub_posts ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'active'
  CHECK (status IN ('active', 'hidden', 'flagged'));

CREATE INDEX IF NOT EXISTS idx_hub_posts_status ON hub_posts(status);

-- Staff can delete any hub post
CREATE POLICY hub_posts_delete_staff ON hub_posts FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('founder', 'admin', 'cohort_coordinator')
    )
  );

-- Tighten resources: members-only items require authenticated cohort membership
DROP POLICY IF EXISTS resources_read ON resources;
CREATE POLICY resources_read ON resources FOR SELECT USING (
  published = true AND (
    audience = 'public'
    OR (
      audience = 'members'
      AND auth.uid() IS NOT NULL
      AND EXISTS (
        SELECT 1 FROM memberships m
        WHERE m.user_id = auth.uid()
        AND m.cohort_id = resources.cohort_id
        AND m.status = 'active'
      )
    )
  )
);

-- Seed public resources for the default cohort (idempotent)
INSERT INTO resources (cohort_id, title, pillar, resource_type, description, url, published, audience)
SELECT c.id, v.title, v.pillar, v.resource_type, v.description, v.url, true, 'public'
FROM cohorts c
CROSS JOIN (
  VALUES
    ('Personal Vision Worksheet', 'Foundation', 'Worksheet', 'Guided worksheet from Session 1 — identity, purpose, and personal vision.', '#'),
    ('VOCI Policy Framework (excerpt)', 'Foundation', 'Policy', 'Public excerpt of the VOCI constitution and membership expectations.', '#'),
    ('Communication Pillar Overview', 'Communication', 'Guide', 'Overview of the Effective Communication curriculum pillar.', '#')
) AS v(title, pillar, resource_type, description, url)
WHERE c.slug = 'cohort-1-foundation'
AND NOT EXISTS (
  SELECT 1 FROM resources r
  WHERE r.cohort_id = c.id AND r.title = v.title AND r.audience = 'public'
);
