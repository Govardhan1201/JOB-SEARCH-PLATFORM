// Core Types for EnableWork Platform

export type UserRole = 'seeker' | 'employer' | 'admin';

export type WorkMode = 'remote' | 'onsite' | 'hybrid';

export type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'freelance' | 'internship' | 'apprenticeship';

export type VerificationStatus = 'not_submitted' | 'pending' | 'verified' | 'rejected' | 'needs_review';

export type ApplicationStatus = 'applied' | 'under_review' | 'shortlisted' | 'interview' | 'selected' | 'rejected';

export type JobStatus = 'active' | 'closed' | 'draft';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  email: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface DisabilityCategory {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export interface WorkerProfile {
  id: string;
  user_id: string;
  phone?: string;
  dob?: string;
  gender?: string;
  city?: string;
  state?: string;
  country?: string;
  current_location?: string;
  preferred_location?: string;
  work_mode_pref?: WorkMode;
  disability_category?: string;
  disability_subcategory?: string;
  disability_percentage?: number;
  is_benchmark_disability?: boolean;
  disability_public?: boolean;
  accessibility_needs?: string[];
  assistive_tech?: string[];
  skills?: string[];
  years_experience?: number;
  industries?: string[];
  preferred_roles?: string[];
  salary_min?: number;
  salary_max?: number;
  languages?: string[];
  education?: EducationEntry[];
  verification_status: VerificationStatus;
  profile_complete?: number;
  created_at: string;
  updated_at: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
}

export interface Company {
  id: string;
  name: string;
  logo_url?: string;
  website?: string;
  description?: string;
  industry?: string;
  size?: string;
  headquarters?: string;
  accessibility_statement?: string;
  verified?: boolean;
  created_at: string;
}

export interface EmployerProfile {
  id: string;
  user_id: string;
  company_id: string;
  designation?: string;
  company?: Company;
  created_at: string;
}

export interface Job {
  id: string;
  company_id: string;
  posted_by: string;
  title: string;
  description: string;
  location?: string;
  salary_min?: number;
  salary_max?: number;
  work_mode?: WorkMode;
  experience_min?: number;
  experience_max?: number;
  education_required?: string;
  employment_type?: EmploymentType;
  industry?: string;
  deadline?: string;
  openings?: number;
  status: JobStatus;
  disability_exclusive: boolean;
  accessibility_friendly: boolean;
  accommodations_provided?: string[];
  physical_accessibility?: string;
  comm_accessibility?: string;
  interview_support?: string;
  remote_suitability?: boolean;
  screen_reader_compatible?: boolean;
  skills_required?: string[];
  company?: Company;
  match_score?: number;
  match_reasons?: string[];
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  job_id: string;
  worker_id: string;
  cover_note?: string;
  resume_id?: string;
  status: ApplicationStatus;
  applied_at: string;
  updated_at: string;
  job?: Job;
}

export interface Resume {
  id: string;
  worker_id: string;
  title: string;
  summary?: string;
  is_public: boolean;
  public_slug?: string;
  sections?: ResumeSection[];
  created_at: string;
  updated_at: string;
}

export interface ResumeSection {
  id: string;
  resume_id: string;
  section_type: 'education' | 'experience' | 'project' | 'certification' | 'achievement';
  title: string;
  org?: string;
  start_date?: string;
  end_date?: string;
  description?: string;
  current?: boolean;
  order_index: number;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string;
  data?: Record<string, unknown>;
  read: boolean;
  created_at: string;
}

export interface DisabilityCertificate {
  id: string;
  worker_id: string;
  cert_type: string;
  file_url?: string;
  udid_url?: string;
  id_proof_url?: string;
  status: VerificationStatus;
  rejection_reason?: string;
  reviewed_by?: string;
  reviewed_at?: string;
  created_at: string;
  updated_at: string;
}
