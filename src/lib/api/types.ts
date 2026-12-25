// API contracts shared with the Flask backend (/api/v1). Flask + MySQL own all data.
export type Role = "student" | "company" | "tpo" | "super_admin";
export type AccountStatus = "pending" | "active" | "rejected" | "suspended";

export interface User {
  id: number;
  email: string;
  name: string;
  role: Role;
  status: AccountStatus;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  page_size: number;
  total: number;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  ctc_lpa: number;
  skills: string[];
  min_cgpa: number;
  branches: string[];
  status: "open" | "closed" | "pending_approval";
  match_score?: number;
  source: "campus" | "external";
  external_url?: string;
}

export type Stage = "applied" | "shortlisted" | "interview" | "offer" | "rejected";

export interface Application {
  id: number;
  job_id: number;
  job_title: string;
  company: string;
  student_name: string;
  branch: string;
  cgpa: number;
  stage: Stage;
  match_score: number;
  applied_at: string;
}

export type OfferStatus = "pending" | "accepted" | "declined";
export interface Offer {
  id: number;
  student_name: string;
  company: string;
  job_title: string;
  ctc_lpa: number;
  status: OfferStatus;
  issued_at: string;
}

export interface Drive {
  id: number;
  name: string;
  date: string;
  companies: string[];
  eligibility: string;
  registered: number;
  rounds: { id: number; seq: number; name: string; status: "scheduled" | "done" }[];
}

export type VerificationType = "student" | "tpo" | "company";
export interface VerificationRequest {
  id: number;
  type: VerificationType;
  subject_name: string;
  detail: string;
  documents: string[];
  status: "pending" | "approved" | "rejected";
  created_at: string;
  reason?: string;
}

export interface ParticipationRequest {
  id: number;
  company: string;
  institution: string;
  status: "pending" | "approved" | "rejected";
  requested_at: string;
}

export interface SkillGap {
  target_role: string;
  have: string[];
  missing: { skill: string; resource: string }[];
  readiness: number;
}

export interface InterviewQuestion {
  id: number;
  text: string;
}
export interface InterviewFeedback {
  score: number;
  strengths: string[];
  improvements: string[];
}

export interface RosterRow {
  roll_no: string;
  name: string;
  email: string;
  branch: string;
  batch: string;
  cgpa: string;
  errors: string[];
}

export interface Analytics {
  placement_rate: number;
  placed: number;
  total_students: number;
  avg_ctc: number;
  by_branch: { branch: string; placed: number; total: number }[];
  by_company: { company: string; offers: number }[];
}

export interface AuditLog {
  id: number;
  actor: string;
  action: string;
  target: string;
  at: string;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public fields?: Record<string, string>,
  ) {
    super(message);
  }
}
