// Single entry point for every backend call. Uses the Flask API when VITE_API_BASE_URL is set,
// otherwise the in-browser mock with the same shapes.
import { request, USE_MOCK } from "./client";
import { mock } from "./mock";
import type {
  Analytics, Application, AuditLog, Drive, InterviewFeedback, InterviewQuestion, Job, Offer,
  Paginated, ParticipationRequest, RosterRow, SkillGap, Stage, User, VerificationRequest, VerificationType,
} from "./types";

export * from "./types";
export { USE_MOCK } from "./client";

const live = {
  login: (email: string, password: string) =>
    request<{ access_token: string; user: User }>("/auth/login", { method: "POST", body: { email, password } }),
  register: (role: "student" | "company" | "tpo", data: Record<string, string>) =>
    request<{ user: User }>(`/auth/register/${role}`, { method: "POST", body: data }),
  jobs: (source: "campus" | "external") =>
    request<Paginated<Job>>(source === "external" ? "/jobs/external" : "/jobs"),
  recommendations: () => request<Paginated<Job>>("/students/me/recommendations"),
  apply: (jobId: number) => request<void>(`/jobs/${jobId}/apply`, { method: "POST" }),
  myApplications: () => request<Paginated<Application>>("/students/me/applications"),
  myOffers: () => request<Paginated<Offer>>("/students/me/offers"),
  respondOffer: (id: number, action: "accept" | "decline") =>
    request<void>(`/offers/${id}`, { method: "PATCH", body: { action } }),
  skillGap: (role: string) =>
    request<SkillGap>("/students/me/skill-gap", { method: "POST", body: { target_role: role } }),
  startInterview: (role: string) =>
    request<{ id: number; questions: InterviewQuestion[] }>("/mock-interviews", { method: "POST", body: { role } }),
  finishInterview: (answers: string[], id?: number) =>
    request<InterviewFeedback>(`/mock-interviews/${id ?? 0}/finish`, { method: "POST", body: { answers } }),
  uploadResume: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<{ skills: string[] }>("/students/me/resume", { method: "POST", form });
  },
  drives: () => request<Paginated<Drive>>("/tpo/drives"),
  createDrive: (d: { name: string; date: string; eligibility: string }) =>
    request<void>("/tpo/drives", { method: "POST", body: d }),
  addRound: (driveId: number, name: string) =>
    request<void>(`/tpo/drives/${driveId}/rounds`, { method: "POST", body: { name } }),
  companyJobs: () => request<Paginated<Job>>("/companies/me/jobs"),
  createJob: (j: { title: string; location: string; ctc_lpa: number; skills: string[]; min_cgpa: number; branches: string[] }) =>
    request<void>("/companies/me/jobs", { method: "POST", body: j }),
  applicants: (jobId: number) => request<Paginated<Application>>(`/jobs/${jobId}/applicants`),
  setStage: (ids: number[], stage: Stage) =>
    request<void>("/applications/bulk-update", { method: "POST", body: { ids, stage } }),
  issueOffer: (applicationId: number, ctc: number) =>
    request<void>("/offers", { method: "POST", body: { application_id: applicationId, ctc_lpa: ctc } }),
  companyOffers: () => request<Paginated<Offer>>("/companies/me/offers"),
  companyParticipation: () => request<Paginated<ParticipationRequest>>("/companies/me/participation-requests"),
  requestParticipation: (institution: string) =>
    request<void>("/companies/me/participation-requests", { method: "POST", body: { institution } }),
  tpoParticipation: () => request<Paginated<ParticipationRequest>>("/tpo/company-participation"),
  decideParticipation: (id: number, approve: boolean) =>
    request<void>(`/tpo/company-participation/${id}`, { method: "PATCH", body: { action: approve ? "approve" : "reject" } }),
  pendingJobs: () => request<Paginated<Job>>("/tpo/jobs?status=pending_approval"),
  approveJob: (id: number) => request<void>(`/tpo/jobs/${id}/approve`, { method: "PATCH" }),
  verifications: (types: VerificationType[]) =>
    types.includes("student")
      ? request<Paginated<VerificationRequest>>("/tpo/verifications?type=student")
      : request<Paginated<VerificationRequest>>(`/admin/verifications?type=${types.join(",")}`),
  decideVerification: (id: number, approve: boolean, reason?: string, scope: "tpo" | "admin" = "admin") =>
    request<void>(`/${scope}/verifications/${id}`, { method: "PATCH", body: { action: approve ? "approve" : "reject", ...(reason ? { reason } : {}) } }),
  rosterPreview: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<RosterRow[]>("/tpo/roster/preview", { method: "POST", form });
  },
  rosterCommit: (rows: RosterRow[]) =>
    request<{ inserted: number }>("/tpo/roster/commit", { method: "POST", body: { rows } }),
  analytics: () => request<Analytics>("/tpo/analytics"),
  users: () => request<Paginated<User>>("/admin/users"),
  setUserStatus: (id: number, status: User["status"]) =>
    request<void>(`/admin/users/${id}`, { method: "PATCH", body: { status } }),
  audit: () => request<Paginated<AuditLog>>("/admin/audit-logs"),
};

export const api = {
  ...live,
  ...(USE_MOCK
    ? {
        ...mock,
        register: (role: "student" | "company" | "tpo", data: Record<string, string>) =>
          mock.register(role, { email: data["email"] ?? "", name: data["name"] ?? "" }),
        finishInterview: (answers: string[]) => mock.finishInterview(answers),
        uploadResume: (file: File) => mock.uploadResume(file.name),
        rosterPreview: async (file: File) => mock.rosterPreview(await file.text()),
        decideVerification: (id: number, approve: boolean, reason?: string) =>
          mock.decideVerification(id, approve, reason),
      }
    : {}),
} as typeof live;
