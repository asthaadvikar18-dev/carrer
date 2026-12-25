# CareerBridge AI — PS-03: AI-Driven Training & Placement Support System — Architecture & Phased Plan

## 1. Architecture

```text
 Browser (Lovable frontend: TanStack Start + React + Tailwind)
   |  HTTPS + JWT (Authorization: Bearer)
   v
 Flask REST API  (/api/v1/...)  -- primary backend, owned by your team
   |-- MySQL (primary and only database)
   |-- File storage for resumes/rosters (Flask-managed: disk or S3)
   |-- AI services (recommendations, skill gap, mock interview) called by Flask
   |-- External job APIs (aggregated, normalized and cached by Flask)
```

- No Supabase / Lovable Cloud database. The frontend holds no business data; everything goes through Flask.
- One API client module with base URL from env (`VITE_API_BASE_URL`), JWT attach, typed errors; 401 handling waits on the Flask API contract (refresh unconfirmed).
- Mock mode: a switchable mock layer (same typed contracts) so UI can be built before Flask endpoints exist.
- Flask + MySQL are the only backend and database; the frontend never calls AI or external job APIs directly.
- Role from JWT (`student | company | tpo | super_admin`) drives routing; Flask remains the authority on every permission.

## 2. Portals, Pages & Navigation

### Public
- `/` landing (what the platform is, portal entry buttons)
- `/login` (single login, role detected from token) · `/register/student` · `/register/company` · `/register/tpo`
- `/verify-email`, `/forgot-password`, `/reset-password`
- `/pending-verification` (account awaiting TPO/Admin approval)

### Student Portal (`/student/*`) — sidebar
- Dashboard: profile completeness, recommended jobs, upcoming drives, application status
- Profile: academics, skills, projects, certifications
- Resume: upload/replace PDF, versions, AI-parsed skills preview
- Jobs: AI-recommended list with match score, campus jobs, external jobs (from Flask-proxied job APIs, apply via external link), filters, job detail, apply
- Applications: status timeline (applied → shortlisted → interview → offer/rejected)
- Skill Gap: target role picker, missing skills, suggested learning resources
- Mock Interview: start session (role + type), Q&A (text, optional voice), feedback report, history
- Placement Drives: eligible drives, register, schedule
- Notifications, Settings

### Company Portal (`/company/*`)
- Dashboard: active jobs, applicant counts, pipeline summary
- Company Profile (verification status shown)
- Jobs: create/edit (role, CTC, eligibility: branch, CGPA, batch, skills), close
- Applicants per job: table, filters, AI match score, resume view, bulk shortlist/reject, stage change
- Drives: request/participate in TPO drives, interview slots
- Offers: issued offers and student response status
- Campus Participation: requests per institution (pending / approved / rejected)
- Notifications, Settings

### TPO Portal (`/tpo/*`)
- Dashboard: placement %, students placed, active drives, pending verifications
- Students: roster upload (CSV/XLSX template, preview, validation errors, confirm), list, verify accounts, detail
- Company participation: approve/reject Super-Admin-verified companies for this campus's drives
- Placement Drives: create, eligibility rules, linked companies, registered students, rounds (per-round shortlist/results), offers issued
- Jobs oversight: approve job posts for the campus
- Analytics: placement by branch/batch, CTC distribution, company-wise offers, skill gap trends; export CSV
- Announcements, Settings

### Super Admin Portal (`/admin/*`)
- Dashboard: platform totals, pending verifications
- Verification queues (separate): TPO accounts and company authenticity (documents, approve/reject with reason)
- Institutions / TPO accounts management
- Users: search, suspend, reset
- Audit logs, system settings (AI toggles, skill taxonomy)

## 3. Reusable Components
- Layout: `PortalShell` (sidebar + topbar per role), `RoleGuard`, `PageHeader`, breadcrumbs
- Data: `DataTable` (server pagination, sort, filter in URL), `StatCard`, charts (Recharts), `EmptyState`, skeletons
- Forms: react-hook-form + zod field set, `FileUpload` (PDF/CSV, size/type checks), `StatusBadge`, `MatchScore` ring
- Domain: `JobCard`, `ApplicationTimeline`, `SkillChips`, `SkillGapChart`, `InterviewChat`, `DriveCard`, `RosterPreviewTable`, `VerificationCard`, `NotificationBell`
- Feedback: toasts, confirm dialog, error boundary per portal

## 4. Key User Flows
Verification workflows are kept separate, each with its own `verification_requests.type`, queue, reviewer and status:
- Student verification: reviewed by the student's TPO (roster match + documents).
- TPO verification: reviewed by Super Admin (institution proof).
- Company authenticity: reviewed by Super Admin (registration documents).
- Company campus participation: a separate approval by each TPO, only for already-verified companies; not a verification of authenticity.

1. Student: register → verify email → TPO verifies (roster match) → complete profile → upload resume → see AI + external jobs → apply → track.
2. TPO: register → Super Admin verifies → upload roster → verify students → create drive with rounds → approve company participation → record round results and offers → analytics.
3. Company: register → Super Admin verifies authenticity → request campus participation → TPO approves → post jobs / join drives → review AI-ranked applicants → progress rounds → issue offer.
4. Super Admin: separate TPO and company queues → approve/reject with reason → audit.
5. Mock interview: pick role → Flask generates questions → student answers → Flask scores → feedback report saved.

## 5. Backend API Requirements (Flask, `/api/v1`)
Auth: `POST /auth/register/student`, `/auth/register/company`, `/auth/register/tpo`, `/auth/login`, `/auth/logout`, `/auth/verify-email`, `/auth/forgot-password`, `/auth/reset-password`, `GET /auth/me`

Student: `GET/PUT /students/me`, `POST /students/me/resume` (multipart), `GET /students/me/resumes`, `GET /students/me/recommendations`, `POST /students/me/skill-gap {target_role}`, `POST /students/me/verification` (documents), `GET /students/me/offers`, `PATCH /offers/:id {accept|decline}` (student-owned offers only; Flask validates ownership and that the offer is still pending), `GET /jobs`, `GET /jobs/external?q=&location=` (Flask proxies external job APIs), `GET /jobs/:id`, `POST /jobs/:id/apply`, `GET /students/me/applications`, `POST /mock-interviews`, `POST /mock-interviews/:id/answers`, `POST /mock-interviews/:id/finish`, `GET /mock-interviews/:id`, `GET /drives?eligible=true`, `POST /drives/:id/register`

Company: `GET/PUT /companies/me`, `POST /companies/me/documents`, `POST /companies/me/participation-requests {institution_id}`, `GET /companies/me/participation-requests` (all institutions, status pending|approved|rejected), `GET /companies/me/offers` (issued offers with response status), `POST /offers`, `POST/PUT/DELETE /companies/me/jobs`, `GET /jobs/:id/applicants`, `PATCH /applications/:id {stage}`, `POST /applications/bulk-update`, `GET /applications/:id/resume` (signed/streamed)

TPO: `POST /tpo/me/documents`, `GET /tpo/verifications?type=student`, `PATCH /tpo/verifications/:id`, `GET /tpo/company-participation`, `PATCH /tpo/company-participation/:id {approve|reject}`, `CRUD /tpo/drives/:id/rounds`, `PUT /tpo/drives/:id/rounds/:roundId/results`, `GET /tpo/offers`, `POST /tpo/roster/preview`, `POST /tpo/roster/commit`, `GET /tpo/students`, `PATCH /tpo/students/:id/verify`, `CRUD /tpo/drives`, `GET /tpo/drives/:id/registrations`, `PATCH /tpo/jobs/:id/approve`, `GET /tpo/analytics?batch=&branch=`, `GET /tpo/analytics/export`

Admin: `GET /admin/verifications?type=tpo|company`, `PATCH /admin/verifications/:id {approve|reject, reason}`, `GET/PATCH /admin/users`, `CRUD /admin/institutions`, `GET /admin/audit-logs`, `GET /documents/:id` (role-checked, short-lived link), `GET/PUT /admin/settings`

Token refresh: to be confirmed against the Flask API contract. No refresh endpoint is assumed; if the contract has none, an expired token sends the user back to login.

Common: `GET /notifications`, `PATCH /notifications/:id/read`; list endpoints return `{items, page, page_size, total}`; errors `{error:{code,message,fields}}`.

## 6. MySQL Dependencies (owned by Flask)
users(id, email, password_hash, role, status, email_verified) · institutions · tpo_profiles · students(user_id, institution_id, roll_no, branch, batch, cgpa, verified) · roster_entries · companies(authenticity_status) · company_campus_participation(company_id, institution_id, status, approved_by) · verification_requests(id, type: student|tpo|company, subject_id, reviewer_role, reviewer_id, status, reason, created_at, reviewed_at) · documents(id, owner_type, owner_id, verification_request_id, kind, file_path, mime, size, uploaded_at) · skills / student_skills · resumes(file_path, parsed_json, is_active) · jobs(company_id, eligibility_json, status, approved_by) · job_skills · applications(job_id, student_id, stage, match_score) · application_events · drives · drive_companies · drive_registrations · placement_drive_rounds(id, drive_id, seq, name, type, scheduled_at, status) · round_results(round_id, student_id, outcome) · offers(id, student_id, company_id, job_id, drive_id, ctc, status, issued_at, responded_at) · mock_interviews / interview_questions / interview_answers · skill_gap_reports · notifications · audit_logs · refresh_tokens (only if the Flask API contract includes token refresh).

## 7. Security Considerations
- JWT handling follows the Flask API contract; refresh behavior and token storage (httpOnly cookie vs bearer) are confirmed with the Flask team before Phase 1 auth work. Avoid localStorage for tokens where possible.
- Flask enforces role and ownership on every endpoint (company sees only its jobs' applicants; TPO only its institution). Frontend guards are UX only.
- CORS allowlist: preview + published domains only; CSRF protection on any cookie-based auth endpoint the Flask contract defines.
- File uploads: type/size validation server-side, virus scan optional, private storage, short-lived download URLs.
- Rate limiting on login/register/AI endpoints (Flask-Limiter), bcrypt/argon2 hashes, parameterized SQL (SQLAlchemy).
- PII: resumes and contact data visible only to applied-to companies and the student's TPO; audit log for verifications and stage changes.
- External job API keys and AI keys live only in Flask env, never in frontend.

## 8. Phased Delivery
1. Foundation: design system, public pages, API client + mock layer, auth screens, role routing, portal shells.
2. Student core: profile, verification documents, resume upload, jobs (campus + external), apply, applications, offers.
3. Company: registration, authenticity documents, campus participation requests, job posting, applicant management, offers.
4. TPO: registration/verification, roster upload, student verification, company participation approval, drives with rounds and offers, job approval.
5. Super Admin: separate TPO and company authenticity queues, users, audit logs.
6. AI features: recommendations, skill gap, mock interviews.
7. Analytics dashboards, notifications, exports.
8. Hardening: switch mocks to live Flask, error states, accessibility, responsive QA.

## 9. Technical Details
- Stack: TanStack Start routes per portal (`/student`, `/company`, `/tpo`, `/admin` layout routes with `beforeLoad` role check), TanStack Query for all API calls, zod schemas shared as API contracts (exportable as OpenAPI reference for the Flask team).
- Calls go browser → Flask directly (no server functions proxy), so Flask must allow CORS for the Lovable domains.

## 10. Open Items for You
- Flask base URL and token storage method.
- Whether the Flask API contract provides token refresh; it stays unconfirmed until the contract is available.
- Which external job APIs Flask integrates and their response shape.
- Whether an OpenAPI spec exists to align contracts.
