export const jobStatuses = [
  "saved",
  "applied",
  "interview",
  "offer",
  "rejected",
  "archived",
] as const;

export type JobStatus = (typeof jobStatuses)[number];

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  updated_at: string;
};

export type Job = {
  id: string;
  user_id: string;
  company: string;
  role: string;
  status: JobStatus;
  location: string | null;
  job_url: string | null;
  job_description: string | null;
  resume_text: string | null;
  tailored_resume: string | null;
  match_percentage: number | null;
  suggestions: string[];
  notes: string | null;
  contact_name: string | null;
  contact_email: string | null;
  deadline: string | null;
  created_at: string;
  updated_at: string;
};

export type ResumeAnalysis = {
  id?: string;
  job_id?: string | null;
  job_url?: string | null;
  job_description: string;
  original_resume: string;
  tailored_resume: string;
  match_percentage: number;
  matched_keywords: string[];
  missing_keywords: string[];
  suggestions: string[];
};

export type ResumeAnalyzerState = {
  analysis: ResumeAnalysis | null;
  message: string;
};

export type SessionUser = {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    name?: string;
  };
};

export type AuthSession = {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  token_type?: string;
  user?: SessionUser;
};
