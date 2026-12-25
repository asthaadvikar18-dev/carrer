// In-browser mock of the Flask API, used when VITE_API_BASE_URL is not set.
import type {
  Analytics, Application, AuditLog, Drive, InterviewFeedback, InterviewQuestion, Job, Offer,
  ParticipationRequest, Role, RosterRow, SkillGap, User, VerificationRequest,
} from "./types";
import { ApiError } from "./types";

const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export const demoUsers: Record<Role, User> = {
  student: { id: 1, email: "student@demo.edu", name: "Ananya Rao", role: "student", status: "active" },
  company: { id: 2, email: "hr@techwave.io", name: "TechWave Systems", role: "company", status: "active" },
  tpo: { id: 3, email: "tpo@demo.edu", name: "Dr. R. Kulkarni", role: "tpo", status: "active" },
  super_admin: { id: 4, email: "admin@careerbridge.ai", name: "Platform Admin", role: "super_admin", status: "active" },
};

const jobs: Job[] = [
  { id: 1, title: "Software Engineer I", company: "TechWave Systems", location: "Pune", ctc_lpa: 12, skills: ["React", "Python", "SQL"], min_cgpa: 7, branches: ["CSE", "IT"], status: "open", match_score: 88, source: "campus" },
  { id: 2, title: "Data Analyst", company: "Insightly", location: "Bengaluru", ctc_lpa: 9, skills: ["Python", "SQL", "Power BI"], min_cgpa: 6.5, branches: ["CSE", "IT", "ECE"], status: "open", match_score: 74, source: "campus" },
  { id: 3, title: "ML Engineer Intern", company: "NeuroStack", location: "Remote", ctc_lpa: 6, skills: ["Python", "PyTorch", "Statistics"], min_cgpa: 8, branches: ["CSE"], status: "open", match_score: 61, source: "campus" },
  { id: 4, title: "Cloud Support Associate", company: "Nimbus Cloud", location: "Hyderabad", ctc_lpa: 7.5, skills: ["Linux", "AWS", "Networking"], min_cgpa: 6, branches: ["CSE", "IT", "ECE"], status: "pending_approval", match_score: 55, source: "campus" },
];
const externalJobs: Job[] = [
  { id: 101, title: "Frontend Developer", company: "Remote-first Co.", location: "Remote", ctc_lpa: 10, skills: ["React", "TypeScript"], min_cgpa: 0, branches: [], status: "open", match_score: 79, source: "external", external_url: "https://example.com/jobs/101" },
  { id: 102, title: "Junior Backend Engineer", company: "Fintrail", location: "Mumbai", ctc_lpa: 11, skills: ["Python", "Flask", "MySQL"], min_cgpa: 0, branches: [], status: "open", match_score: 83, source: "external", external_url: "https://example.com/jobs/102" },
];
const applications: Application[] = [
  { id: 1, job_id: 1, job_title: "Software Engineer I", company: "TechWave Systems", student_name: "Ananya Rao", branch: "CSE", cgpa: 8.4, stage: "interview", match_score: 88, applied_at: "2026-11-20" },
  { id: 2, job_id: 2, job_title: "Data Analyst", company: "Insightly", student_name: "Ananya Rao", branch: "CSE", cgpa: 8.4, stage: "applied", match_score: 74, applied_at: "2026-12-02" },
  { id: 3, job_id: 1, job_title: "Software Engineer I", company: "TechWave Systems", student_name: "Karan Mehta", branch: "IT", cgpa: 7.6, stage: "shortlisted", match_score: 81, applied_at: "2026-11-21" },
  { id: 4, job_id: 1, job_title: "Software Engineer I", company: "TechWave Systems", student_name: "Priya Shah", branch: "CSE", cgpa: 9.1, stage: "applied", match_score: 92, applied_at: "2026-11-22" },
  { id: 5, job_id: 1, job_title: "Software Engineer I", company: "TechWave Systems", student_name: "Rahul Verma", branch: "ECE", cgpa: 6.9, stage: "rejected", match_score: 58, applied_at: "2026-11-23" },
];
const offers: Offer[] = [
  { id: 1, student_name: "Ananya Rao", company: "TechWave Systems", job_title: "Software Engineer I", ctc_lpa: 12, status: "pending", issued_at: "2026-12-08" },
  { id: 2, student_name: "Meera Iyer", company: "TechWave Systems", job_title: "Software Engineer I", ctc_lpa: 12, status: "accepted", issued_at: "2026-12-01" },
];
const drives: Drive[] = [
  { id: 1, name: "Winter Campus Drive 2026", date: "2026-12-18", companies: ["TechWave Systems", "Insightly"], eligibility: "CGPA ≥ 7, CSE/IT, Batch 2027", registered: 142, rounds: [ { id: 1, seq: 1, name: "Online Aptitude", status: "done" }, { id: 2, seq: 2, name: "Technical Interview", status: "scheduled" }, { id: 3, seq: 3, name: "HR Interview", status: "scheduled" } ] },
  { id: 2, name: "Core Engineering Drive", date: "2027-01-10", companies: ["Nimbus Cloud"], eligibility: "CGPA ≥ 6, All branches", registered: 87, rounds: [ { id: 4, seq: 1, name: "Group Discussion", status: "scheduled" } ] },
];
const verifications: VerificationRequest[] = [
  { id: 1, type: "student", subject_name: "Karan Mehta", detail: "Roll 21IT045 · IT · Batch 2027 · roster match", documents: ["college_id.pdf"], status: "pending", created_at: "2026-12-09" },
  { id: 2, type: "student", subject_name: "Sneha Patil", detail: "Roll 21CS112 · CSE · not in roster", documents: ["college_id.pdf", "marksheet.pdf"], status: "pending", created_at: "2026-12-10" },
  { id: 3, type: "tpo", subject_name: "Prof. S. Nair — Govt. College of Engineering", detail: "Institution proof submitted", documents: ["appointment_letter.pdf"], status: "pending", created_at: "2026-12-07" },
  { id: 4, type: "company", subject_name: "NeuroStack Pvt Ltd", detail: "CIN U72900PN2021PTC000123 · neurostack.ai", documents: ["incorporation.pdf", "gst.pdf"], status: "pending", created_at: "2026-12-06" },
  { id: 5, type: "company", subject_name: "QuickHire Agency", detail: "No registration number provided", documents: [], status: "pending", created_at: "2026-12-11" },
];
const participation: ParticipationRequest[] = [
  { id: 1, company: "TechWave Systems", institution: "Demo Institute of Technology", status: "approved", requested_at: "2026-11-10" },
  { id: 2, company: "TechWave Systems", institution: "City Engineering College", status: "pending", requested_at: "2026-12-05" },
  { id: 3, company: "TechWave Systems", institution: "Northern University", status: "rejected", requested_at: "2026-10-28" },
  { id: 4, company: "Nimbus Cloud", institution: "Demo Institute of Technology", status: "pending", requested_at: "2026-12-09" },
  { id: 5, company: "NeuroStack Pvt Ltd", institution: "Demo Institute of Technology", status: "pending", requested_at: "2026-12-10" },
];
const users: User[] = [
  demoUsers.student, demoUsers.company, demoUsers.tpo,
  { id: 5, email: "karan@demo.edu", name: "Karan Mehta", role: "student", status: "pending" },
  { id: 6, email: "hr@quickhire.biz", name: "QuickHire Agency", role: "company", status: "pending" },
];
const audit: AuditLog[] = [
  { id: 1, actor: "Platform Admin", action: "approved company", target: "TechWave Systems", at: "2026-12-01 10:12" },
  { id: 2, actor: "Dr. R. Kulkarni", action: "committed roster", target: "Batch 2027 (412 rows)", at: "2026-12-03 15:40" },
  { id: 3, actor: "TechWave Systems", action: "issued offer", target: "Ananya Rao", at: "2026-12-08 11:05" },
];

let nextId = 1000;
const page = <T,>(items: T[]) => ({ items, page: 1, page_size: items.length, total: items.length });

export const mock = {
  async login(email: string, _password: string) {
    await wait();
    const u = Object.values(demoUsers).find((x) => x.email === email.trim().toLowerCase());
    if (!u) throw new ApiError(401, "invalid_credentials", "Email or password is incorrect.");
    return { access_token: `mock-${u.role}`, user: u };
  },
  async register(role: "student" | "company" | "tpo", data: { email: string; name: string }) {
    await wait();
    return { user: { id: ++nextId, email: data.email, name: data.name, role, status: "pending" as const } };
  },
  async jobs(source: "campus" | "external") {
    await wait();
    return page(source === "external" ? externalJobs : jobs.filter((j) => j.status === "open"));
  },
  async recommendations() {
    await wait();
    return page([...jobs.filter((j) => j.status === "open"), ...externalJobs].sort((a, b) => (b.match_score ?? 0) - (a.match_score ?? 0)).slice(0, 4));
  },
  async apply(jobId: number) {
    await wait();
    const j = jobs.find((x) => x.id === jobId);
    if (!j) throw new ApiError(404, "not_found", "Job not found");
    if (applications.some((a) => a.job_id === jobId && a.student_name === demoUsers.student.name))
      throw new ApiError(409, "already_applied", "You have already applied to this job.");
    applications.push({ id: ++nextId, job_id: jobId, job_title: j.title, company: j.company, student_name: demoUsers.student.name, branch: "CSE", cgpa: 8.4, stage: "applied", match_score: j.match_score ?? 0, applied_at: new Date().toISOString().slice(0, 10) });
  },
  async myApplications() { await wait(); return page(applications.filter((a) => a.student_name === demoUsers.student.name)); },
  async myOffers() { await wait(); return page(offers.filter((o) => o.student_name === demoUsers.student.name)); },
  async respondOffer(id: number, action: "accept" | "decline") {
    await wait();
    const o = offers.find((x) => x.id === id);
    if (!o || o.student_name !== demoUsers.student.name) throw new ApiError(403, "forbidden", "This offer does not belong to you.");
    if (o.status !== "pending") throw new ApiError(409, "offer_closed", "This offer has already been answered.");
    o.status = action === "accept" ? "accepted" : "declined";
  },
  async skillGap(role: string): Promise<SkillGap> {
    await wait(600);
    const map: Record<string, string[]> = {
      "Software Engineer": ["Data Structures", "System Design", "Git", "Docker", "React"],
      "Data Analyst": ["SQL", "Excel", "Power BI", "Statistics", "Python"],
      "ML Engineer": ["Python", "PyTorch", "Statistics", "MLOps", "Linear Algebra"],
    };
    const need = map[role] ?? map["Software Engineer"] ?? [];
    const have = ["Python", "SQL", "React", "Git"];
    const missing = need.filter((s) => !have.includes(s)).map((skill) => ({ skill, resource: `Free course: ${skill} fundamentals` }));
    return { target_role: role, have: have.filter((h) => need.includes(h)), missing, readiness: Math.round(((need.length - missing.length) / Math.max(need.length, 1)) * 100) };
  },
  async startInterview(role: string): Promise<{ id: number; questions: InterviewQuestion[] }> {
    await wait(500);
    return { id: ++nextId, questions: [
      { id: 1, text: `Tell me about a project that prepared you for a ${role} role.` },
      { id: 2, text: "Explain the difference between a process and a thread." },
      { id: 3, text: "Describe a time you handled a disagreement in a team." },
    ] };
  },
  async finishInterview(answers: string[]): Promise<InterviewFeedback> {
    await wait(700);
    const words = answers.join(" ").split(/\s+/).filter(Boolean).length;
    return { score: Math.min(95, 40 + words), strengths: ["Clear structure", "Relevant examples"], improvements: words < 60 ? ["Give more detail and concrete outcomes"] : ["Quantify your impact"] };
  },
  async uploadResume(_name: string) { await wait(600); return { skills: ["Python", "SQL", "React", "Git"] }; },
  async drives() { await wait(); return page(drives); },
  async createDrive(d: { name: string; date: string; eligibility: string }) {
    await wait();
    drives.push({ id: ++nextId, ...d, companies: [], registered: 0, rounds: [] });
  },
  async addRound(driveId: number, name: string) {
    await wait();
    const d = drives.find((x) => x.id === driveId);
    if (d) d.rounds.push({ id: ++nextId, seq: d.rounds.length + 1, name, status: "scheduled" });
  },
  async companyJobs() { await wait(); return page(jobs.filter((j) => j.company === demoUsers.company.name)); },
  async createJob(j: { title: string; location: string; ctc_lpa: number; skills: string[]; min_cgpa: number; branches: string[] }) {
    await wait();
    jobs.push({ id: ++nextId, ...j, company: demoUsers.company.name, status: "pending_approval", match_score: 0, source: "campus" });
  },
  async applicants(jobId: number) { await wait(); return page(applications.filter((a) => a.job_id === jobId).sort((a, b) => b.match_score - a.match_score)); },
  async setStage(ids: number[], stage: Application["stage"]) {
    await wait();
    applications.forEach((a) => { if (ids.includes(a.id)) a.stage = stage; });
  },
  async issueOffer(applicationId: number, ctc: number) {
    await wait();
    const a = applications.find((x) => x.id === applicationId);
    if (!a) throw new ApiError(404, "not_found", "Application not found");
    a.stage = "offer";
    offers.push({ id: ++nextId, student_name: a.student_name, company: a.company, job_title: a.job_title, ctc_lpa: ctc, status: "pending", issued_at: new Date().toISOString().slice(0, 10) });
  },
  async companyOffers() { await wait(); return page(offers.filter((o) => o.company === demoUsers.company.name)); },
  async companyParticipation() { await wait(); return page(participation.filter((p) => p.company === demoUsers.company.name)); },
  async requestParticipation(institution: string) {
    await wait();
    participation.push({ id: ++nextId, company: demoUsers.company.name, institution, status: "pending", requested_at: new Date().toISOString().slice(0, 10) });
  },
  async tpoParticipation() { await wait(); return page(participation.filter((p) => p.institution === "Demo Institute of Technology")); },
  async decideParticipation(id: number, approve: boolean) {
    await wait();
    const p = participation.find((x) => x.id === id);
    if (p) p.status = approve ? "approved" : "rejected";
  },
  async pendingJobs() { await wait(); return page(jobs.filter((j) => j.status === "pending_approval")); },
  async approveJob(id: number) { await wait(); const j = jobs.find((x) => x.id === id); if (j) j.status = "open"; },
  async verifications(type: VerificationRequest["type"][]) { await wait(); return page(verifications.filter((v) => type.includes(v.type))); },
  async decideVerification(id: number, approve: boolean, reason?: string) {
    await wait();
    const v = verifications.find((x) => x.id === id);
    if (!v) return;
    v.status = approve ? "approved" : "rejected";
    if (reason) v.reason = reason;
  },
  async rosterPreview(text: string): Promise<RosterRow[]> {
    await wait(400);
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    const rows = lines.slice(1).map((l) => {
      const [roll_no = "", name = "", email = "", branch = "", batch = "", cgpa = ""] = l.split(",").map((c) => c.trim());
      const errors: string[] = [];
      if (!roll_no) errors.push("Missing roll number");
      if (!/^\S+@\S+\.\S+$/.test(email)) errors.push("Invalid email");
      const g = Number(cgpa);
      if (!cgpa || Number.isNaN(g) || g < 0 || g > 10) errors.push("CGPA must be 0–10");
      return { roll_no, name, email, branch, batch, cgpa, errors };
    });
    return rows;
  },
  async rosterCommit(rows: RosterRow[]) { await wait(); return { inserted: rows.filter((r) => r.errors.length === 0).length }; },
  async analytics(): Promise<Analytics> {
    await wait();
    return { placement_rate: 68, placed: 280, total_students: 412, avg_ctc: 8.7,
      by_branch: [ { branch: "CSE", placed: 120, total: 150 }, { branch: "IT", placed: 80, total: 110 }, { branch: "ECE", placed: 50, total: 90 }, { branch: "MECH", placed: 30, total: 62 } ],
      by_company: [ { company: "TechWave", offers: 42 }, { company: "Insightly", offers: 31 }, { company: "Nimbus", offers: 25 }, { company: "NeuroStack", offers: 12 } ] };
  },
  async users() { await wait(); return page(users); },
  async setUserStatus(id: number, status: User["status"]) { await wait(); const u = users.find((x) => x.id === id); if (u) u.status = status; },
  async audit() { await wait(); return page(audit); },
};
