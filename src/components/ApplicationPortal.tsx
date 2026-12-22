import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  Clock,
  Copy,
  Info,
  Pencil,
  Printer,
  Save,
} from 'lucide-react';
import { UNIVERSITY_CONFIG } from '../config/university';
import { ENGINEERING_BRANCHES } from '../data/programs';
import {
  AcademicDetails,
  ApplicationFormData,
  PersonalDetails,
  SubmittedApplication,
  ValidationErrors,
} from '../types/application';
import {
  formatBirthDate,
  formatDisplayDateTime,
  GENDER_OPTIONS,
  hasValidationErrors,
  MAX_PASSING_YEAR,
  MIN_ELIGIBLE_PERCENTAGE,
  MIN_PASSING_YEAR,
  QUALIFYING_BOARDS,
  sanitizeApplicationForm,
  validateAcademicDetails,
  validatePersonalDetails,
} from '../utils/validation';

interface ApplicationPortalProps {
  initialData: ApplicationFormData;
  initialStep: 1 | 2 | 3;
  isEditingSubmitted: boolean;
  existingSubmitted: SubmittedApplication | null;
  draftSavedAt: string | null;
  storageNotice: string | null;
  onDismissStorageNotice: () => void;
  onSaveDraft: (data: ApplicationFormData, step: 1 | 2 | 3) => boolean;
  onSubmitApplication: (data: ApplicationFormData) => SubmittedApplication;
  onOpenDashboard: () => void;
  onBackToWebsite: () => void;
  onPrintApplication: () => void;
  onEditSubmitted: () => void;
}

const STEPS = [
  { number: 1, title: 'Personal Details', short: 'Personal' },
  { number: 2, title: 'Academic Details', short: 'Academic' },
  { number: 3, title: 'Review & Submit', short: 'Review' },
  { number: 4, title: 'Confirmation', short: 'Confirmed' },
] as const;

// Explicit DOM field order so validation always focuses the first invalid control
const PERSONAL_FIELD_ORDER: (keyof PersonalDetails)[] = [
  'fullName',
  'email',
  'phone',
  'gender',
  'dateOfBirth',
  'address',
];

const ACADEMIC_FIELD_ORDER: (keyof AcademicDetails)[] = [
  'schoolName',
  'qualifyingBoard',
  'passingYear',
  'intermediatePercentage',
  'preferredBranch',
];

/**
 * Scrolls to and focuses the first invalid form field for immediate keyboard recovery.
 */
function focusFirstInvalidField<T extends string>(
  fieldOrder: T[],
  errors: Partial<Record<T, string>>
) {
  const firstInvalidKey = fieldOrder.find((key) => Boolean(errors[key]));
  if (!firstInvalidKey) return;

  requestAnimationFrame(() => {
    const element = document.getElementById(firstInvalidKey);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.focus({ preventScroll: true });
    }
  });
}

/**
 * Multi-step undergraduate admissions application portal:
 * 1. Personal Details
 * 2. Academic Details
 * 3. Review & Submit
 * 4. Confirmation with unique reference, Pending status, and clear next steps
 */
export function ApplicationPortal({
  initialData,
  initialStep,
  isEditingSubmitted,
  existingSubmitted,
  draftSavedAt,
  storageNotice,
  onDismissStorageNotice,
  onSaveDraft,
  onSubmitApplication,
  onOpenDashboard,
  onBackToWebsite,
  onPrintApplication,
  onEditSubmitted,
}: ApplicationPortalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(initialStep);
  const [formData, setFormData] = useState<ApplicationFormData>(initialData);
  const [personalErrors, setPersonalErrors] = useState<
    ValidationErrors<PersonalDetails>
  >({});
  const [academicErrors, setAcademicErrors] = useState<
    ValidationErrors<AcademicDetails>
  >({});
  const [draftNotice, setDraftNotice] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(
    draftSavedAt && !isEditingSubmitted
      ? {
          type: 'success',
          message: `Resumed your saved draft from ${formatDisplayDateTime(draftSavedAt)}.`,
        }
      : null
  );
  const [confirmedApplication, setConfirmedApplication] =
    useState<SubmittedApplication | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const updatePersonalField = <K extends keyof PersonalDetails>(
    field: K,
    value: PersonalDetails[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value,
      },
    }));
    if (personalErrors[field]) {
      setPersonalErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const updateAcademicField = <K extends keyof AcademicDetails>(
    field: K,
    value: AcademicDetails[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        [field]: value,
      },
    }));
    if (academicErrors[field]) {
      setAcademicErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Validate current step; if invalid, focus the first invalid field immediately
  const handleNext = () => {
    setDraftNotice(null);

    if (step === 1) {
      const errors = validatePersonalDetails(formData.personal);
      setPersonalErrors(errors);
      if (hasValidationErrors(errors)) {
        focusFirstInvalidField(PERSONAL_FIELD_ORDER, errors);
        return;
      }
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (step === 2) {
      const errors = validateAcademicDetails(formData.academic);
      setAcademicErrors(errors);
      if (hasValidationErrors(errors)) {
        focusFirstInvalidField(ACADEMIC_FIELD_ORDER, errors);
        return;
      }
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setDraftNotice(null);
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveDraftClick = () => {
    const activeStep: 1 | 2 | 3 = step === 4 ? 3 : step;
    const ok = onSaveDraft(formData, activeStep);
    if (ok) {
      setDraftNotice({
        type: 'success',
        message: `Draft saved in this browser at ${formatDisplayDateTime(new Date().toISOString())}. You can refresh or return later to continue.`,
      });
    } else {
      setDraftNotice({
        type: 'error',
        message:
          'Unable to save draft because browser storage (localStorage) is blocked or full.',
      });
    }
  };

  const handleFinalSubmit = () => {
    const pErrors = validatePersonalDetails(formData.personal);
    const aErrors = validateAcademicDetails(formData.academic);
    setPersonalErrors(pErrors);
    setAcademicErrors(aErrors);

    if (hasValidationErrors(pErrors)) {
      setStep(1);
      focusFirstInvalidField(PERSONAL_FIELD_ORDER, pErrors);
      return;
    }
    if (hasValidationErrors(aErrors)) {
      setStep(2);
      focusFirstInvalidField(ACADEMIC_FIELD_ORDER, aErrors);
      return;
    }

    const cleaned = sanitizeApplicationForm(formData);
    setFormData(cleaned);
    const saved = onSubmitApplication(cleaned);
    setConfirmedApplication(saved);
    setDraftNotice(null);
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyReference = async (referenceId: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(referenceId);
      }
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `mt-1.5 block min-h-[44px] w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0F1D36] placeholder:text-[#94A3B8] transition-colors ${
      hasError
        ? 'border-[#B91C1C] bg-[#FEF2F2]/40'
        : 'border-[#D4C7B0] hover:border-[#8D99AE]'
    }`;

  const currentStepMeta = STEPS[step - 1];
  const progressPercent = step * 25;

  return (
    <div className="no-print min-h-[calc(100vh-68px)] bg-[#FAF7F2] py-10 sm:py-14">
      <div className="mx-auto max-w-[880px] px-4 sm:px-6 lg:px-8">
        {/* Top return links */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F1D36]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {UNIVERSITY_CONFIG.name}</span>
          </button>

          {existingSubmitted && step !== 4 && (
            <button
              type="button"
              onClick={onOpenDashboard}
              className="inline-flex min-h-[40px] items-center text-sm font-medium text-[#87651D] underline decoration-[#87651D]/45 underline-offset-4 hover:text-[#0F1D36]"
            >
              Return to Applicant Dashboard
            </button>
          )}
        </div>

        {/* Page title */}
        <div className="mt-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#87651D] uppercase">
            {UNIVERSITY_CONFIG.admissionsCycle}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F1D36] sm:text-4xl">
            {isEditingSubmitted && existingSubmitted
              ? `Edit Application (${existingSubmitted.referenceId})`
              : 'Undergraduate Engineering Application'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Complete each step below. All details are stored strictly in this browser
            using <code className="font-mono text-xs text-[#0F1D36]">localStorage</code>{' '}
            and are never sent to a remote university server.
          </p>
        </div>

        {/* Storage Recovery Warning if corrupted browser storage was cleaned */}
        {storageNotice && (
          <div
            role="alert"
            className="mt-6 flex items-start justify-between gap-4 rounded-md border border-[#F5D0A9] bg-[#FFFBEB] px-4 py-3 text-sm text-[#78350F]"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <p>{storageNotice}</p>
            </div>
            <button
              type="button"
              onClick={onDismissStorageNotice}
              className="shrink-0 text-xs font-semibold underline underline-offset-2 hover:text-[#451A03]"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Clear 4-Step Progress Indicator with Step Feedback */}
        <nav aria-label="Application progress" className="mt-8">
          <div className="flex items-center justify-between text-xs font-medium text-[#475569]">
            <span className="font-mono font-semibold text-[#0F1D36] tabular-nums">
              Step {step} of 4 · {currentStepMeta.title}
            </span>
            <span className="font-mono text-[#64748B] tabular-nums">
              {progressPercent}%
            </span>
          </div>

          <ol className="mt-3 grid grid-cols-4 gap-2 sm:gap-4">
            {STEPS.map((item) => {
              const isCompleted = step > item.number;
              const isCurrent = step === item.number;

              return (
                <li
                  key={item.number}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="flex flex-col"
                >
                  <div
                    className={`h-1.5 w-full rounded-sm transition-colors ${
                      isCompleted
                        ? 'bg-[#B68F3C]'
                        : isCurrent
                        ? 'bg-[#0F1D36]'
                        : 'bg-[#DFD7C8]'
                    }`}
                  />
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold tabular-nums ${
                        isCompleted
                          ? 'bg-[#B68F3C] text-[#0A1426]'
                          : isCurrent
                          ? 'bg-[#0F1D36] text-[#FAF7F2]'
                          : 'bg-[#E8E1D3] text-[#64748B]'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        item.number
                      )}
                    </span>
                    <span
                      className={`truncate text-xs ${
                        isCurrent
                          ? 'font-semibold text-[#0F1D36]'
                          : isCompleted
                          ? 'font-medium text-[#0F1D36]'
                          : 'text-[#64748B]'
                      }`}
                    >
                      <span className="hidden sm:inline">{item.title}</span>
                      <span className="sm:hidden">{item.short}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Draft Save / Resume Status Banner */}
        {draftNotice && step !== 4 && (
          <div
            role={draftNotice.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={`animate-fade-up mt-6 flex items-start gap-3 rounded-md border px-4 py-3 text-sm ${
              draftNotice.type === 'error'
                ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                : 'border-[#C59E47]/55 bg-[#FDF9EE] text-[#4A380F]'
            }`}
          >
            {draftNotice.type === 'error' ? (
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]"
                aria-hidden="true"
              />
            ) : (
              <BookmarkCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#87651D]"
                aria-hidden="true"
              />
            )}
            <p>{draftNotice.message}</p>
          </div>
        )}

        {/* Main Application Card */}
        <div className="mt-7 rounded-lg border border-[#DFD7C8] bg-white p-6 shadow-xs sm:p-9">
          {/* STEP 1: PERSONAL DETAILS */}
          {step === 1 && (
            <div className="animate-fade-up">
              <div className="border-b border-[#EFE9DD] pb-5">
                <h2 className="font-serif text-2xl font-semibold text-[#0F1D36]">
                  Personal Details
                </h2>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Enter your legal name and contact information exactly as printed on
                  your qualifying school records. Fields marked with{' '}
                  <span className="font-semibold text-[#B91C1C]">*</span> are required.
                </p>
              </div>

              {hasValidationErrors(personalErrors) && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p>
                    Please correct the {Object.keys(personalErrors).length}{' '}
                    highlighted{' '}
                    {Object.keys(personalErrors).length === 1 ? 'field' : 'fields'}{' '}
                    below to proceed to Academic Details.
                  </p>
                </div>
              )}

              <div className="mt-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Full Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.personal.fullName}
                    onChange={(e) =>
                      updatePersonalField('fullName', e.target.value)
                    }
                    placeholder="e.g., Ananya Sharma"
                    aria-invalid={Boolean(personalErrors.fullName)}
                    aria-describedby={
                      personalErrors.fullName ? 'fullName-error' : 'fullName-hint'
                    }
                    className={inputBaseClass(Boolean(personalErrors.fullName))}
                  />
                  {personalErrors.fullName ? (
                    <p
                      id="fullName-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {personalErrors.fullName}
                    </p>
                  ) : (
                    <p id="fullName-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Use your full legal name matching your 10th and 12th grade mark
                      sheets.
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Email Address <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.personal.email}
                    onChange={(e) => updatePersonalField('email', e.target.value)}
                    placeholder="applicant@example.com"
                    aria-invalid={Boolean(personalErrors.email)}
                    aria-describedby={
                      personalErrors.email ? 'email-error' : 'email-hint'
                    }
                    className={inputBaseClass(Boolean(personalErrors.email))}
                  />
                  {personalErrors.email ? (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {personalErrors.email}
                    </p>
                  ) : (
                    <p id="email-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Used on your printable application summary.
                    </p>
                  )}
                </div>

                {/* 10-digit Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Phone Number (10 digits){' '}
                    <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    autoComplete="tel-national"
                    value={formData.personal.phone}
                    onChange={(e) =>
                      updatePersonalField(
                        'phone',
                        e.target.value.replace(/[^\d]/g, '').slice(0, 10)
                      )
                    }
                    placeholder="9876543210"
                    aria-invalid={Boolean(personalErrors.phone)}
                    aria-describedby={
                      personalErrors.phone ? 'phone-error' : 'phone-hint'
                    }
                    className={`${inputBaseClass(Boolean(personalErrors.phone))} font-mono tabular-nums`}
                  />
                  {personalErrors.phone ? (
                    <p
                      id="phone-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {personalErrors.phone}
                    </p>
                  ) : (
                    <p id="phone-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Enter 10 digits without spaces, dashes, or country code.
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label
                    htmlFor="gender"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Gender <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.personal.gender}
                    onChange={(e) =>
                      updatePersonalField(
                        'gender',
                        e.target.value as PersonalDetails['gender']
                      )
                    }
                    aria-invalid={Boolean(personalErrors.gender)}
                    aria-describedby={
                      personalErrors.gender ? 'gender-error' : undefined
                    }
                    className={inputBaseClass(Boolean(personalErrors.gender))}
                  >
                    <option value="">Select gender</option>
                    {GENDER_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {personalErrors.gender && (
                    <p
                      id="gender-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {personalErrors.gender}
                    </p>
                  )}
                </div>

                {/* Date of Birth */}
                <div>
                  <label
                    htmlFor="dateOfBirth"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Date of Birth <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    max="2011-12-31"
                    min="1980-01-01"
                    value={formData.personal.dateOfBirth}
                    onChange={(e) =>
                      updatePersonalField('dateOfBirth', e.target.value)
                    }
                    aria-invalid={Boolean(personalErrors.dateOfBirth)}
                    aria-describedby={
                      personalErrors.dateOfBirth ? 'dob-error' : 'dob-hint'
                    }
                    className={inputBaseClass(Boolean(personalErrors.dateOfBirth))}
                  />
                  {personalErrors.dateOfBirth ? (
                    <p
                      id="dob-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {personalErrors.dateOfBirth}
                    </p>
                  ) : (
                    <p id="dob-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Undergraduate applicants must be at least 15 years old.
                    </p>
                  )}
                </div>

                {/* Residential Address */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Residential Address <span className="text-[#B91C1C]">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    value={formData.personal.address}
                    onChange={(e) =>
                      updatePersonalField('address', e.target.value)
                    }
                    placeholder="House/Street address, City, State, Postal Code"
                    aria-invalid={Boolean(personalErrors.address)}
                    aria-describedby={
                      personalErrors.address ? 'address-error' : 'address-hint'
                    }
                    className={inputBaseClass(Boolean(personalErrors.address))}
                  />
                  {personalErrors.address ? (
                    <p
                      id="address-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {personalErrors.address}
                    </p>
                  ) : (
                    <p id="address-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Include street address, city, and postal code (at least 10
                      characters).
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ACADEMIC DETAILS */}
          {step === 2 && (
            <div className="animate-fade-up">
              <div className="border-b border-[#EFE9DD] pb-5">
                <h2 className="font-serif text-2xl font-semibold text-[#0F1D36]">
                  Academic Details
                </h2>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Enter your 10+2 (Intermediate) school details and choose your
                  preferred undergraduate engineering branch.
                </p>
              </div>

              {hasValidationErrors(academicErrors) && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-2.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p>
                    Please correct the {Object.keys(academicErrors).length}{' '}
                    highlighted{' '}
                    {Object.keys(academicErrors).length === 1 ? 'field' : 'fields'}{' '}
                    below before reviewing your application.
                  </p>
                </div>
              )}

              <div className="mt-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
                {/* School / Junior College Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="schoolName"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    School / Junior College Name{' '}
                    <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="schoolName"
                    name="schoolName"
                    type="text"
                    value={formData.academic.schoolName}
                    onChange={(e) =>
                      updateAcademicField('schoolName', e.target.value)
                    }
                    placeholder="e.g., Brookhaven Senior Secondary School"
                    aria-invalid={Boolean(academicErrors.schoolName)}
                    aria-describedby={
                      academicErrors.schoolName
                        ? 'schoolName-error'
                        : 'schoolName-hint'
                    }
                    className={inputBaseClass(Boolean(academicErrors.schoolName))}
                  />
                  {academicErrors.schoolName ? (
                    <p
                      id="schoolName-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {academicErrors.schoolName}
                    </p>
                  ) : (
                    <p id="schoolName-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Name of the institution where you completed or are completing
                      10+2.
                    </p>
                  )}
                </div>

                {/* Qualifying Board */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="qualifyingBoard"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Qualifying Board <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="qualifyingBoard"
                    name="qualifyingBoard"
                    value={formData.academic.qualifyingBoard}
                    onChange={(e) =>
                      updateAcademicField(
                        'qualifyingBoard',
                        e.target.value as AcademicDetails['qualifyingBoard']
                      )
                    }
                    aria-invalid={Boolean(academicErrors.qualifyingBoard)}
                    aria-describedby={
                      academicErrors.qualifyingBoard
                        ? 'qualifyingBoard-error'
                        : undefined
                    }
                    className={inputBaseClass(
                      Boolean(academicErrors.qualifyingBoard)
                    )}
                  >
                    <option value="">Select qualifying board</option>
                    {QUALIFYING_BOARDS.map((board) => (
                      <option key={board} value={board}>
                        {board}
                      </option>
                    ))}
                  </select>
                  {academicErrors.qualifyingBoard && (
                    <p
                      id="qualifyingBoard-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {academicErrors.qualifyingBoard}
                    </p>
                  )}
                </div>

                {/* Passing Year */}
                <div>
                  <label
                    htmlFor="passingYear"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Passing Year <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="passingYear"
                    name="passingYear"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={formData.academic.passingYear}
                    onChange={(e) =>
                      updateAcademicField(
                        'passingYear',
                        e.target.value.replace(/[^\d]/g, '').slice(0, 4)
                      )
                    }
                    placeholder={`${MAX_PASSING_YEAR}`}
                    aria-invalid={Boolean(academicErrors.passingYear)}
                    aria-describedby={
                      academicErrors.passingYear
                        ? 'passingYear-error'
                        : 'passingYear-hint'
                    }
                    className={`${inputBaseClass(Boolean(academicErrors.passingYear))} font-mono tabular-nums`}
                  />
                  {academicErrors.passingYear ? (
                    <p
                      id="passingYear-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {academicErrors.passingYear}
                    </p>
                  ) : (
                    <p id="passingYear-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Eligible window: {MIN_PASSING_YEAR}–{MAX_PASSING_YEAR}.
                    </p>
                  )}
                </div>

                {/* Intermediate Percentage */}
                <div>
                  <label
                    htmlFor="intermediatePercentage"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Intermediate Percentage (%){' '}
                    <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="intermediatePercentage"
                    name="intermediatePercentage"
                    type="text"
                    inputMode="decimal"
                    value={formData.academic.intermediatePercentage}
                    onChange={(e) =>
                      updateAcademicField('intermediatePercentage', e.target.value)
                    }
                    placeholder="e.g., 88.5"
                    aria-invalid={Boolean(academicErrors.intermediatePercentage)}
                    aria-describedby={
                      academicErrors.intermediatePercentage
                        ? 'percentage-error'
                        : 'percentage-hint'
                    }
                    className={`${inputBaseClass(Boolean(academicErrors.intermediatePercentage))} font-mono tabular-nums`}
                  />
                  {academicErrors.intermediatePercentage ? (
                    <p
                      id="percentage-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {academicErrors.intermediatePercentage}
                    </p>
                  ) : (
                    <p id="percentage-hint" className="mt-1.5 text-xs text-[#64748B]">
                      Minimum eligibility aggregate: {MIN_ELIGIBLE_PERCENTAGE}% (up to
                      2 decimals).
                    </p>
                  )}
                </div>

                {/* Preferred Engineering Branch */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="preferredBranch"
                    className="block text-sm font-medium text-[#0F1D36]"
                  >
                    Preferred Engineering Branch{' '}
                    <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="preferredBranch"
                    name="preferredBranch"
                    value={formData.academic.preferredBranch}
                    onChange={(e) =>
                      updateAcademicField(
                        'preferredBranch',
                        e.target.value as AcademicDetails['preferredBranch']
                      )
                    }
                    aria-invalid={Boolean(academicErrors.preferredBranch)}
                    aria-describedby={
                      academicErrors.preferredBranch
                        ? 'preferredBranch-error'
                        : 'preferredBranch-hint'
                    }
                    className={inputBaseClass(
                      Boolean(academicErrors.preferredBranch)
                    )}
                  >
                    <option value="">Select B.Tech engineering branch</option>
                    {ENGINEERING_BRANCHES.map((branch) => (
                      <option key={branch} value={branch}>
                        {branch}
                      </option>
                    ))}
                  </select>
                  {academicErrors.preferredBranch ? (
                    <p
                      id="preferredBranch-error"
                      className="mt-1.5 text-xs font-medium text-[#B91C1C]"
                    >
                      {academicErrors.preferredBranch}
                    </p>
                  ) : (
                    <p
                      id="preferredBranch-hint"
                      className="mt-1.5 text-xs text-[#64748B]"
                    >
                      You can change your preferred branch anytime before or after
                      submitting in this demo.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: REVIEW & SUBMIT */}
          {step === 3 && (
            <div className="animate-fade-up">
              <div className="border-b border-[#EFE9DD] pb-5">
                <h2 className="font-serif text-2xl font-semibold text-[#0F1D36]">
                  Review Your Application
                </h2>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Check every detail below. Use the Edit button on either section to
                  make corrections before submitting.
                </p>
              </div>

              {/* Scannable Review Sections */}
              <div className="mt-6 space-y-6">
                {/* Personal Details Block */}
                <section
                  aria-labelledby="review-personal-heading"
                  className="rounded-md border border-[#E5DEC9] bg-[#FDFBF8] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DD] pb-3">
                    <h3
                      id="review-personal-heading"
                      className="font-serif text-lg font-semibold text-[#0F1D36]"
                    >
                      1. Personal Details
                    </h3>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D4C7B0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
                    >
                      <Pencil className="h-3.5 w-3.5 text-[#87651D]" aria-hidden="true" />
                      <span>Edit Personal Details</span>
                    </button>
                  </div>

                  <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">Full Name</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#0F1D36]">
                        {formData.personal.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Email Address
                      </dt>
                      <dd className="mt-0.5 break-all text-sm font-medium text-[#0F1D36]">
                        {formData.personal.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Phone Number
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#0F1D36] tabular-nums">
                        {formData.personal.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">Gender</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {formData.personal.gender}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Date of Birth
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {formatBirthDate(formData.personal.dateOfBirth)}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#64748B]">
                        Residential Address
                      </dt>
                      <dd className="mt-0.5 whitespace-pre-wrap text-sm font-medium text-[#0F1D36]">
                        {formData.personal.address}
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* Academic Details Block */}
                <section
                  aria-labelledby="review-academic-heading"
                  className="rounded-md border border-[#E5DEC9] bg-[#FDFBF8] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DD] pb-3">
                    <h3
                      id="review-academic-heading"
                      className="font-serif text-lg font-semibold text-[#0F1D36]"
                    >
                      2. Academic Details
                    </h3>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#D4C7B0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
                    >
                      <Pencil className="h-3.5 w-3.5 text-[#87651D]" aria-hidden="true" />
                      <span>Edit Academic Details</span>
                    </button>
                  </div>

                  <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#64748B]">
                        School / Junior College
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#0F1D36]">
                        {formData.academic.schoolName}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#64748B]">
                        Qualifying Board
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {formData.academic.qualifyingBoard}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Passing Year
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#0F1D36] tabular-nums">
                        {formData.academic.passingYear}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#64748B]">
                        Intermediate Percentage
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#0F1D36] tabular-nums">
                        {formData.academic.intermediatePercentage}%
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#64748B]">
                        Preferred Engineering Branch
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#0F1D36]">
                        {formData.academic.preferredBranch}
                      </dd>
                    </div>
                  </dl>
                </section>
              </div>

              {/* Honest localStorage disclosure */}
              <div className="mt-6 flex items-start gap-3 rounded-md border border-[#DFD7C8] bg-[#FAF7F2] p-4 text-xs leading-relaxed text-[#475569]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#87651D]"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-semibold text-[#0F1D36]">
                    Browser-Only Storage:
                  </strong>{' '}
                  Submitting saves your application strictly in this browser&apos;s{' '}
                  <code className="font-mono text-[#0F1D36]">localStorage</code> with
                  status set to <strong className="text-[#0F1D36]">Pending</strong>. No
                  data is sent to a real university or external server.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: CONFIRMATION */}
          {step === 4 && confirmedApplication && (
            <div className="animate-fade-up py-1">
              <div className="flex flex-col items-start">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0F1D36] text-[#D8B663]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>

                <p className="mt-5 font-mono text-xs font-semibold text-[#87651D]">
                  Application Recorded Locally
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#0F1D36]">
                  Thank you, {confirmedApplication.data.personal.fullName}.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#475569]">
                  {isEditingSubmitted
                    ? `Your updated engineering application for ${UNIVERSITY_CONFIG.name} has been saved in this browser.`
                    : `Your engineering application for ${UNIVERSITY_CONFIG.name} has been saved in this browser with status set to Pending.`}
                </p>
              </div>

              {/* High-Contrast Reference & Status Highlight Band */}
              <div className="mt-7 rounded-lg bg-[#0F1D36] p-5 text-[#FAF7F2] sm:p-6">
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-[#B5C4D8]">Application Reference</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <p className="whitespace-nowrap font-mono text-base font-semibold text-[#E6C981] tabular-nums">
                        {confirmedApplication.referenceId}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyReference(confirmedApplication.referenceId)
                        }
                        aria-label="Copy application reference number"
                        className="inline-flex min-h-[30px] items-center gap-1 rounded border border-[#FAF7F2]/25 px-2 py-1 text-[11px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3 w-3 text-[#E6C981]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[#B5C4D8]">Current Status</p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-base font-semibold text-[#FDFBF8]">
                      <Clock
                        className="h-4 w-4 text-[#E6C981]"
                        aria-hidden="true"
                      />
                      <span>{confirmedApplication.status}</span>
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#B5C4D8]">Preferred Branch</p>
                    <p className="mt-1.5 text-sm font-semibold text-[#FDFBF8]">
                      {confirmedApplication.data.academic.preferredBranch}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clear Next Steps Block */}
              <div className="mt-6 rounded-md border border-[#DFD7C8] bg-[#FAF7F2] p-5">
                <h3 className="text-sm font-semibold text-[#0F1D36]">
                  Next Steps &amp; Local Storage Note
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#475569]">
                  <li>
                    <strong className="text-[#0F1D36]">1. Track on Dashboard:</strong>{' '}
                    View your full application summary and status timeline anytime from
                    the Applicant Dashboard.
                  </li>
                  <li>
                    <strong className="text-[#0F1D36]">2. Print for Records:</strong>{' '}
                    Use &ldquo;Print Application&rdquo; to save a clean PDF or paper
                    summary for campus verification practice.
                  </li>
                  <li>
                    <strong className="text-[#0F1D36]">
                      3. Browser-Only Demonstration:
                    </strong>{' '}
                    Your application is saved only in this browser&apos;s localStorage
                    and will stay in <strong className="text-[#0F1D36]">Pending</strong>{' '}
                    status (nothing was sent to a real university).
                  </li>
                </ul>
              </div>

              {/* Confirmation Actions: Distinct Primary vs Secondary */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#EFE9DD] pt-6">
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F1D36] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors hover:bg-[#1A3058]"
                >
                  <span>Go to Applicant Dashboard</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onPrintApplication}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4C7B0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
                >
                  <Printer className="h-4 w-4 text-[#87651D]" aria-hidden="true" />
                  <span>Print Application</span>
                </button>

                <button
                  type="button"
                  onClick={onEditSubmitted}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F1D36]"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Details</span>
                </button>
              </div>
            </div>
          )}

          {/* Footer Navigation Controls for Steps 1–3 */}
          {step !== 4 && (
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE9DD] pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4C7B0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                )}

                {!isEditingSubmitted && (
                  <button
                    type="button"
                    onClick={handleSaveDraftClick}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4C7B0] bg-[#FAF7F2] px-4 py-2.5 text-sm font-medium text-[#0F1D36] transition-colors hover:bg-[#EFE9DD]"
                  >
                    <Save className="h-4 w-4 text-[#87651D]" aria-hidden="true" />
                    <span>Save Draft</span>
                  </button>
                )}
              </div>

              <div>
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F1D36] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors hover:bg-[#1A3058]"
                  >
                    <span>
                      {step === 1
                        ? 'Next: Academic Details'
                        : 'Next: Review Application'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C59E47] px-6 py-2.5 text-sm font-semibold text-[#0A1426] shadow-xs transition-colors hover:bg-[#D5B15E]"
                  >
                    <span>
                      {isEditingSubmitted
                        ? 'Save Updated Application'
                        : 'Submit Application'}
                    </span>
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
