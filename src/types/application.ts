/**
 * Core TypeScript types for Northbridge University Admissions
 */

export type AppView = 'home' | 'apply' | 'dashboard';

export type EngineeringBranch =
  | 'Computer Science & Engineering (CSE)'
  | 'Electronics & Communication Engineering (ECE)'
  | 'Electrical & Electronics Engineering (EEE)'
  | 'Mechanical Engineering (ME)';

export type GenderOption = 'Female' | 'Male' | 'Non-binary' | 'Prefer not to say';

export type QualifyingBoard =
  | 'CBSE (Central Board of Secondary Education)'
  | 'ICSE / ISC (Council for the Indian School Certificate Examinations)'
  | 'State Intermediate / Higher Secondary Board'
  | 'IB Diploma Programme'
  | 'Cambridge A-Levels / Equivalent';

export interface PersonalDetails {
  fullName: string;
  email: string;
  phone: string;
  gender: GenderOption | '';
  dateOfBirth: string;
  address: string;
}

export interface AcademicDetails {
  schoolName: string;
  qualifyingBoard: QualifyingBoard | '';
  passingYear: string;
  intermediatePercentage: string;
  preferredBranch: EngineeringBranch | '';
}

export interface ApplicationFormData {
  personal: PersonalDetails;
  academic: AcademicDetails;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export interface SubmittedApplication {
  referenceId: string;
  status: 'Pending';
  submittedAt: string;
  updatedAt: string;
  data: ApplicationFormData;
}

export interface ApplicationDraft {
  savedAt: string;
  currentStep: 1 | 2 | 3;
  data: ApplicationFormData;
}

export interface StoredApplicationState {
  draft: ApplicationDraft | null;
  submitted: SubmittedApplication | null;
}

export interface ProgramInfo {
  id: 'cse' | 'ece' | 'eee' | 'me';
  code: string;
  name: EngineeringBranch;
  shortTitle: string;
  degree: string;
  duration: string;
  summary: string;
  overview: string;
  imageUrl: string;
  imageAlt: string;
  imageCredit: string;
  coreSubjects: string[];
  laboratories: string[];
  eligibilityNote: string;
  focusAreas: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  location: string;
  imageUrl: string;
  imageAlt: string;
  credit: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
