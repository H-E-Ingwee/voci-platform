# VOCI Platform — RBAC Matrix

Aligned with Policy Framework (VOCI/GOV/PF/2026) and Leadership V3.

## Roles

| Role | Scope |
|------|--------|
| `founder` | Full platform access, policy, partnerships, all cohorts |
| `elt` | Applications, sessions, assignments, announcements, impact (all cohorts) |
| `cohort_coordinator` | Single cohort: attendance, members, applications review |
| `hub_leader` | Assigned hub: posts, hub attendance |
| `peer_leader` | Assigned peer group only |
| `member` | Own profile, submissions, hub read/participate |

## Permissions

| Action | founder | elt | cohort_coordinator | hub_leader | peer_leader | member |
|--------|---------|-----|-------------------|------------|-------------|--------|
| Review applications | ✓ | ✓ | ✓ (own cohort) | | | |
| Manage sessions | ✓ | ✓ | ✓ | | | |
| Mark attendance | ✓ | ✓ | ✓ | | | |
| Grade assignments | ✓ | ✓ | ✓ | | | |
| Voice Levels assess | ✓ | ✓ | ✓ | | | |
| View own Voice Level | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| View others Voice Level | ✓ | ✓ | ✓ | | | |
| Hub posts | ✓ | ✓ | ✓ | ✓ | | ✓ (comment) |
| Impact export | ✓ | ✓ | | | | |
| Partner inquiries | ✓ | ✓ | | | | |

## Constitution highlights (2035)

- Supreme vision/mission immutable without GLA ¾ vote (platform: policy version table, Phase 3)
- Six core values non-negotiable in conduct enforcement
- Tiered decisions: strategic (founder), operational (founder+ELT), administrative (ELT), member (self)
- Attendance tiers: 90–100% exemplary, 70–89% satisfactory, 50–69% at risk, &lt;50% critical

## RLS principle

Members never read `voice_assessments` for other users. Coordinators read assessments only for members in their `cohort_id`.
