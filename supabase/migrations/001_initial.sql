-- VOCI Platform initial schema
-- Run in Supabase SQL editor or via supabase db push

CREATE TYPE user_role AS ENUM (
  'founder', 'elt', 'cohort_coordinator', 'hub_leader', 'peer_leader', 'member'
);

CREATE TYPE application_status AS ENUM ('pending', 'approved', 'declined', 'waitlisted');
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'excused', 'late');
CREATE TYPE submission_status AS ENUM ('draft', 'submitted', 'graded', 'returned');
CREATE TYPE session_type AS ENUM ('primary', 'recap', 'event', 'hub');

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  role user_role NOT NULL DEFAULT 'member',
  sphere TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  institution TEXT NOT NULL,
  location TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE cohorts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID REFERENCES chapters(id),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cohort_id UUID NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'active',
  attendance_rate NUMERIC(5,2) DEFAULT 0,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, cohort_id)
);

CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_code TEXT NOT NULL UNIQUE,
  cohort_id UUID REFERENCES cohorts(id),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  date_of_birth DATE,
  year_of_study TEXT,
  course TEXT,
  student_id TEXT,
  gender TEXT,
  background TEXT,
  why_voci TEXT,
  skill_goal TEXT,
  sphere TEXT,
  commitment_accepted BOOLEAN NOT NULL DEFAULT FALSE,
  status application_status NOT NULL DEFAULT 'pending',
  reviewed_by UUID REFERENCES profiles(id),
  reviewed_at TIMESTAMPTZ,
  review_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE partner_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  org_type TEXT NOT NULL,
  geography TEXT,
  intent TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id UUID NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  pillar TEXT,
  session_type session_type NOT NULL DEFAULT 'primary',
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  meet_url TEXT,
  content_capture_owner UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status attendance_status NOT NULL DEFAULT 'present',
  marked_by UUID REFERENCES profiles(id),
  marked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(session_id, user_id)
);

CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES sessions(id) ON DELETE SET NULL,
  cohort_id UUID NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  due_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id UUID NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status submission_status NOT NULL DEFAULT 'draft',
  content_text TEXT,
  file_url TEXT,
  grade NUMERIC(4,2),
  feedback TEXT,
  submitted_at TIMESTAMPTZ,
  graded_by UUID REFERENCES profiles(id),
  graded_at TIMESTAMPTZ,
  UNIQUE(assignment_id, user_id)
);

CREATE TABLE hubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  icon TEXT,
  description TEXT
);

CREATE TABLE hub_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hub_id UUID NOT NULL REFERENCES hubs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cohort_id UUID REFERENCES cohorts(id),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(hub_id, user_id)
);

CREATE TABLE hub_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hub_id UUID NOT NULL REFERENCES hubs(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id),
  title TEXT,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE peer_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id UUID NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  leader_id UUID REFERENCES profiles(id),
  reading_challenge TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE peer_group_members (
  group_id UUID NOT NULL REFERENCES peer_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE voice_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cohort_id UUID NOT NULL REFERENCES cohorts(id),
  assessor_id UUID NOT NULL REFERENCES profiles(id),
  session_attendance SMALLINT CHECK (session_attendance BETWEEN 1 AND 5),
  assignment_completion SMALLINT CHECK (assignment_completion BETWEEN 1 AND 5),
  self_awareness SMALLINT CHECK (self_awareness BETWEEN 1 AND 5),
  communication_confidence SMALLINT CHECK (communication_confidence BETWEEN 1 AND 5),
  personal_brand SMALLINT CHECK (personal_brand BETWEEN 1 AND 5),
  peer_engagement SMALLINT CHECK (peer_engagement BETWEEN 1 AND 5),
  leadership_initiative SMALLINT CHECK (leadership_initiative BETWEEN 1 AND 5),
  community_impact SMALLINT CHECK (community_impact BETWEEN 1 AND 5),
  total_score SMALLINT NOT NULL,
  voice_level SMALLINT NOT NULL CHECK (voice_level BETWEEN 1 AND 5),
  narrative TEXT,
  next_steps TEXT,
  next_assessment_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cohort_id UUID REFERENCES cohorts(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  author_id UUID REFERENCES profiles(id),
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  event_type TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  meet_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_memberships_cohort ON memberships(cohort_id);
CREATE INDEX idx_sessions_cohort ON sessions(cohort_id);
CREATE INDEX idx_applications_status ON applications(status);
CREATE INDEX idx_voice_assessments_user ON voice_assessments(user_id);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE voice_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE hub_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_inquiries ENABLE ROW LEVEL SECURITY;

-- Helper: is staff
CREATE OR REPLACE FUNCTION is_staff(uid UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = uid
    AND role IN ('founder', 'elt', 'cohort_coordinator')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE POLICY profiles_select ON profiles FOR SELECT USING (true);
CREATE POLICY profiles_update_own ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY applications_insert_public ON applications FOR INSERT WITH CHECK (true);
CREATE POLICY applications_select_staff ON applications FOR SELECT USING (is_staff(auth.uid()));
CREATE POLICY applications_update_staff ON applications FOR UPDATE USING (is_staff(auth.uid()));

CREATE POLICY voice_assessments_select ON voice_assessments FOR SELECT USING (
  auth.uid() = user_id OR is_staff(auth.uid())
);
CREATE POLICY voice_assessments_insert_staff ON voice_assessments FOR INSERT WITH CHECK (is_staff(auth.uid()));

CREATE POLICY submissions_select ON submissions FOR SELECT USING (
  auth.uid() = user_id OR is_staff(auth.uid())
);
CREATE POLICY submissions_all_own ON submissions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY partner_inquiries_insert ON partner_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY partner_inquiries_staff ON partner_inquiries FOR SELECT USING (is_staff(auth.uid()));

-- Public read for cohorts, sessions (members see via app logic), hubs
ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE hubs ENABLE ROW LEVEL SECURITY;
CREATE POLICY cohorts_read ON cohorts FOR SELECT USING (true);
CREATE POLICY hubs_read ON hubs FOR SELECT USING (true);
