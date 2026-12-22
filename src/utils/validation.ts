import { UNIVERSITY_CONFIG } from '../config/university';
import { ENGINEERING_BRANCHES } from '../data/programs';
import {
  AcademicDetails,
  ApplicationFormData,
  GenderOption,
  PersonalDetails,
  QualifyingBoard,
  ValidationErrors,
} from '../types/application';

export const GENDER_OPTIONS: GenderOption[] = [
  'Female',
  'Male',
  'Non-binary',
  'Prefer not to say',
];

export const QUALIFYING_BOARDS: QualifyingBoard[] = [
  'CBSE (Central Board of Secondary Education)',
  'ICSE / ISC (Council for the Indian School Certificate Examinations)',
  'State Intermediate / Higher Secondary Board',
  'IB Diploma Programme',
  'Cambridge A-Levels / Equivalent',
];

export const MIN_PASSING_YEAR = 2020;
export const MAX_PASSING_YEAR = 2026;
export const MIN_ELIGIBLE_PERCENTAGE = 55;

/**
 * Returns a fresh empty application form object.
 */
export function createEmptyApplicationForm(): ApplicationFormData {
  return {
    personal: {
      fullName: '',
      email: '',
      phone: '',
      gender: '',
      dateOfBirth: '',
      address: '',
    },
    academic: {
      schoolName: '',
      qualifyingBoard: '',
      passingYear: '',
      intermediatePercentage: '',
      preferredBranch: '',
    },
  };
}

/**
 * Validates Step 1: Personal Details.
 * Returns an object containing error messages keyed by field name.
 */
export function validatePersonalDetails(
  personal: PersonalDetails,
  referenceDate: Date = new Date()
): ValidationErrors<PersonalDetails> {
  const errors: ValidationErrors<PersonalDetails> = {};

  const trimmedName = personal.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name as it appears on academic records.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (!/^[A-Za-z\s.'-]+$/.test(trimmedName)) {
    errors.fullName = 'Name may only contain letters, spaces, periods, hyphens, or apostrophes.';
  }

  const trimmedEmail = personal.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (for example, name@example.com).';
  }

  const trimmedPhone = personal.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Please enter your 10-digit phone number.';
  } else if (!/^\d{10}$/.test(trimmedPhone)) {
    errors.phone = 'Phone number must be exactly 10 digits with numbers only.';
  }

  if (!personal.gender || !GENDER_OPTIONS.includes(personal.gender)) {
    errors.gender = 'Please select a gender option.';
  }

  if (!personal.dateOfBirth) {
    errors.dateOfBirth = 'Please select your date of birth.';
  } else {
    const dob = new Date(`${personal.dateOfBirth}T00:00:00`);
    if (Number.isNaN(dob.getTime())) {
      errors.dateOfBirth = 'Please enter a valid date of birth.';
    } else {
      const age = calculateAgeInYears(dob, referenceDate);
      if (dob > referenceDate) {
        errors.dateOfBirth = 'Date of birth cannot be in the future.';
      } else if (age < 15) {
        errors.dateOfBirth = 'Applicants must be at least 15 years old for undergraduate admission.';
      } else if (age > 45) {
        errors.dateOfBirth = 'Please verify your date of birth year.';
      }
    }
  }

  const trimmedAddress = personal.address.trim();
  if (!trimmedAddress) {
    errors.address = 'Please enter your residential address.';
  } else if (trimmedAddress.length < 10) {
    errors.address = 'Please include your street, city, and postal code (at least 10 characters).';
  }

  return errors;
}

/**
 * Validates Step 2: Academic Details.
 */
export function validateAcademicDetails(
  academic: AcademicDetails
): ValidationErrors<AcademicDetails> {
  const errors: ValidationErrors<AcademicDetails> = {};

  const trimmedSchool = academic.schoolName.trim();
  if (!trimmedSchool) {
    errors.schoolName = 'Please enter your school or junior college name.';
  } else if (trimmedSchool.length < 3) {
    errors.schoolName = 'School or college name must be at least 3 characters.';
  }

  if (!academic.qualifyingBoard || !QUALIFYING_BOARDS.includes(academic.qualifyingBoard)) {
    errors.qualifyingBoard = 'Please select your qualifying board.';
  }

  const trimmedYear = academic.passingYear.trim();
  if (!trimmedYear) {
    errors.passingYear = 'Please enter your qualifying passing year.';
  } else if (!/^\d{4}$/.test(trimmedYear)) {
    errors.passingYear = 'Enter a valid 4-digit year (for example, 2026).';
  } else {
    const yearNum = Number(trimmedYear);
    if (yearNum < MIN_PASSING_YEAR || yearNum > MAX_PASSING_YEAR) {
      errors.passingYear = `Passing year must be between ${MIN_PASSING_YEAR} and ${MAX_PASSING_YEAR}.`;
    }
  }

  const trimmedPct = academic.intermediatePercentage.trim();
  if (!trimmedPct) {
    errors.intermediatePercentage = 'Please enter your intermediate aggregate percentage.';
  } else if (!/^\d{1,3}(\.\d{1,2})?$/.test(trimmedPct)) {
    errors.intermediatePercentage = 'Enter a valid percentage (up to two decimal places, e.g., 86.5).';
  } else {
    const pctNum = Number(trimmedPct);
    if (pctNum > 100) {
      errors.intermediatePercentage = 'Percentage cannot exceed 100%.';
    } else if (pctNum < MIN_ELIGIBLE_PERCENTAGE) {
      errors.intermediatePercentage = `Minimum eligibility for undergraduate engineering is ${MIN_ELIGIBLE_PERCENTAGE}%.`;
    }
  }

  if (
    !academic.preferredBranch ||
    !ENGINEERING_BRANCHES.includes(academic.preferredBranch)
  ) {
    errors.preferredBranch = 'Please select your preferred engineering branch.';
  }

  return errors;
}

/**
 * Checks whether an errors object has zero errors.
 */
export function hasValidationErrors<T>(errors: ValidationErrors<T>): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * Calculates age in whole years given a birth date and reference date.
 */
export function calculateAgeInYears(birthDate: Date, referenceDate: Date): number {
  let age = referenceDate.getFullYear() - birthDate.getFullYear();
  const monthDiff = referenceDate.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && referenceDate.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }
  return age;
}

/**
 * Cleans whitespace around user-entered values before saving or submitting.
 */
export function sanitizeApplicationForm(form: ApplicationFormData): ApplicationFormData {
  return {
    personal: {
      fullName: form.personal.fullName.trim(),
      email: form.personal.email.trim(),
      phone: form.personal.phone.trim(),
      gender: form.personal.gender,
      dateOfBirth: form.personal.dateOfBirth.trim(),
      address: form.personal.address.trim(),
    },
    academic: {
      schoolName: form.academic.schoolName.trim(),
      qualifyingBoard: form.academic.qualifyingBoard,
      passingYear: form.academic.passingYear.trim(),
      intermediatePercentage: form.academic.intermediatePercentage.trim(),
      preferredBranch: form.academic.preferredBranch,
    },
  };
}

/**
 * Generates a readable, unique application reference code such as NBU-2026-K7M4P9.
 */
export function generateApplicationReference(randomFn: () => number = Math.random): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    const idx = Math.floor(randomFn() * alphabet.length);
    suffix += alphabet[idx];
  }
  return `${UNIVERSITY_CONFIG.referencePrefix}-${suffix}`;
}

/**
 * Formats an ISO timestamp into a readable institutional date & time string.
 */
export function formatDisplayDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

/**
 * Formats a YYYY-MM-DD date string into a readable date without timezone drift.
 */
export function formatBirthDate(dateStr: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return dateStr;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
}

/**
 * Checks if the applicant has typed anything into the form yet.
 */
export function hasAnyFormContent(form: ApplicationFormData): boolean {
  const personalValues = Object.values(form.personal);
  const academicValues = Object.values(form.academic);
  return [...personalValues, ...academicValues].some((val) => val.trim().length > 0);
}
