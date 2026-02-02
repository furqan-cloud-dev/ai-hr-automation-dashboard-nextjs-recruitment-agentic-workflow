// export interface JobData {
//   title: string;
//   company: string;
//   location: string;
//   type: string;
//   salary: string;
//   experience: string;
//   applicants: number;
//   postedDays: number;
//   about: string;
//   responsibilities: string[];
//   requirements: string[];
//   niceToHave: string[];
//   benefits: string[];
//   companyInfo: string;
// }


export interface JobApplication {
  title: string;
  description?: string;
  descriptionHTML: string;
}

export interface HRJobPost {
  id: string; 
  ulid: string;
  jobApplication: JobApplication;
  createdAt: string;
}

export interface CandidateSubmission {
  id: string;
  jobId: string;
  name: string;
  email: string;
  evaluationReportId: string;
  evaluationReportUlid: string;
  createdAt: string;
}

export interface CreateJobDataRequest {
  jobApplication: JobApplication;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface UserData {
  name: string;
  email: string;
  resume: File | null;
}

export interface TimeSlot {
  date: string;
  time: string;
  type: string;
}

export interface EvaluationResult {
  score: number;
  message?: string;
}

export type StepType = 'name' | 'email' | 'resume' | 'evaluating' | 'scheduling' | 'complete';


// Auth Types
export interface HRUser {
  id: string;
  email: string;
  name: string;
  company: string;
  role: string;
  phone?: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
  company: string;
  role: string;
  phone?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: HRUser;
  token?: string;
  message?: string;
}