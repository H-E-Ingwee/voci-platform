-- Contact form submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY contact_insert_public ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY contact_staff ON contact_messages FOR SELECT USING (is_staff(auth.uid()));

-- Public testimonials CMS
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT,
  impact TEXT,
  avatar_url TEXT,
  published BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY testimonials_public ON testimonials FOR SELECT USING (published = true);
CREATE POLICY testimonials_staff ON testimonials FOR ALL USING (is_staff(auth.uid()));

-- Per-user notification read state
CREATE TABLE IF NOT EXISTS notification_reads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  announcement_id UUID REFERENCES announcements(id) ON DELETE CASCADE,
  read_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, announcement_id)
);

ALTER TABLE notification_reads ENABLE ROW LEVEL SECURITY;
CREATE POLICY notification_reads_own ON notification_reads FOR ALL USING (auth.uid() = user_id);

-- Staff audit log
CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES profiles(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY audit_log_staff ON audit_log FOR SELECT USING (is_staff(auth.uid()));
CREATE POLICY audit_log_insert_staff ON audit_log FOR INSERT WITH CHECK (is_staff(auth.uid()));

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'member')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Additional RLS for member portal reads
CREATE POLICY sessions_read_members ON sessions FOR SELECT USING (
  EXISTS (SELECT 1 FROM memberships m WHERE m.user_id = auth.uid() AND m.cohort_id = sessions.cohort_id)
  OR is_staff(auth.uid())
);

CREATE POLICY assignments_read_members ON assignments FOR SELECT USING (
  EXISTS (SELECT 1 FROM memberships m WHERE m.user_id = auth.uid() AND m.cohort_id = assignments.cohort_id)
  OR is_staff(auth.uid())
);

CREATE POLICY announcements_read_members ON announcements FOR SELECT USING (
  cohort_id IS NULL
  OR EXISTS (SELECT 1 FROM memberships m WHERE m.user_id = auth.uid() AND m.cohort_id = announcements.cohort_id)
  OR is_staff(auth.uid())
);

CREATE POLICY hub_posts_read ON hub_posts FOR SELECT USING (true);
CREATE POLICY hub_posts_insert ON hub_posts FOR INSERT WITH CHECK (auth.uid() = author_id);

CREATE POLICY attendance_read ON attendance FOR SELECT USING (
  auth.uid() = user_id OR is_staff(auth.uid())
);
CREATE POLICY attendance_insert_own ON attendance FOR INSERT WITH CHECK (auth.uid() = user_id);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
