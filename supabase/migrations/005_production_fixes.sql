-- Production fixes: memberships visibility, staff writes, announcements

-- Members must read their own membership rows (required for session/assignment RLS subqueries)
DROP POLICY IF EXISTS memberships_select_own ON memberships;
CREATE POLICY memberships_select_own ON memberships
  FOR SELECT USING (auth.uid() = user_id OR is_staff(auth.uid()));

-- Staff can manage sessions
DROP POLICY IF EXISTS sessions_staff_insert ON sessions;
CREATE POLICY sessions_staff_insert ON sessions
  FOR INSERT WITH CHECK (is_staff(auth.uid()));
DROP POLICY IF EXISTS sessions_staff_update ON sessions;
CREATE POLICY sessions_staff_update ON sessions
  FOR UPDATE USING (is_staff(auth.uid()));

-- Staff can manage assignments
DROP POLICY IF EXISTS assignments_staff_all ON assignments;
CREATE POLICY assignments_staff_all ON assignments
  FOR ALL USING (is_staff(auth.uid()));

-- Staff can grade submissions
DROP POLICY IF EXISTS submissions_staff_update ON submissions;
CREATE POLICY submissions_staff_update ON submissions
  FOR UPDATE USING (is_staff(auth.uid()));

-- Staff can manage attendance for any member
DROP POLICY IF EXISTS attendance_staff_insert ON attendance;
CREATE POLICY attendance_staff_insert ON attendance
  FOR INSERT WITH CHECK (is_staff(auth.uid()));
DROP POLICY IF EXISTS attendance_staff_update ON attendance;
CREATE POLICY attendance_staff_update ON attendance
  FOR UPDATE USING (is_staff(auth.uid()));
DROP POLICY IF EXISTS attendance_staff_delete ON attendance;
CREATE POLICY attendance_staff_delete ON attendance
  FOR DELETE USING (is_staff(auth.uid()));

-- Staff announcements
DROP POLICY IF EXISTS announcements_staff_insert ON announcements;
CREATE POLICY announcements_staff_insert ON announcements
  FOR INSERT WITH CHECK (is_staff(auth.uid()));
DROP POLICY IF EXISTS announcements_staff_update ON announcements;
CREATE POLICY announcements_staff_update ON announcements
  FOR UPDATE USING (is_staff(auth.uid()));

-- Staff can read all submissions for grading
DROP POLICY IF EXISTS submissions_staff_select ON submissions;
CREATE POLICY submissions_staff_select ON submissions
  FOR SELECT USING (is_staff(auth.uid()));

-- Staff can update contact message status
DROP POLICY IF EXISTS contact_staff_update ON contact_messages;
CREATE POLICY contact_staff_update ON contact_messages
  FOR UPDATE USING (is_staff(auth.uid()));

-- Staff can update partner inquiries
DROP POLICY IF EXISTS partner_inquiries_staff_update ON partner_inquiries;
CREATE POLICY partner_inquiries_staff_update ON partner_inquiries
  FOR UPDATE USING (is_staff(auth.uid()));
