-- Resources library and hub engagement

CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id UUID NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  pillar TEXT,
  resource_type TEXT NOT NULL DEFAULT 'Guide',
  url TEXT,
  file_path TEXT,
  session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hub_post_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES hub_posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hub_post_reactions (
  post_id UUID NOT NULL REFERENCES hub_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  reaction TEXT NOT NULL DEFAULT 'like',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (post_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_resources_cohort ON resources(cohort_id);
CREATE INDEX IF NOT EXISTS idx_hub_post_comments_post ON hub_post_comments(post_id);

ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE hub_post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE hub_post_reactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY resources_read ON resources FOR SELECT USING (published = true);
CREATE POLICY hub_comments_read ON hub_post_comments FOR SELECT USING (true);
CREATE POLICY hub_reactions_read ON hub_post_reactions FOR SELECT USING (true);
CREATE POLICY hub_comments_insert ON hub_post_comments FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY hub_reactions_insert ON hub_post_reactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY hub_reactions_delete ON hub_post_reactions FOR DELETE USING (auth.uid() = user_id);
