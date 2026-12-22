import { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  FilePlus2,
  FileText,
  Info,
  Pencil,
  Printer,
} from 'lucide-react';
import { UNIVERSITY_CONFIG } from '../config/university';
import { ApplicationDraft, SubmittedApplication } from '../types/application';
import { formatBirthDate, formatDisplayDateTime } from '../utils/validation';

interface ApplicantDashboardProps {
  submitted: SubmittedApplication | null;
  draft: ApplicationDraft | null;
  storageNotice: string | null;
  onDismissStorageNotice: () => void;
  onStartNewApplication: () => void;
  onResumeDraft: () => void;
  onEditApplication: () => void;
  onPrintApplication: () => void;
  onConfirmClearAndNew: () => void;
  onBackToWebsite: () => void;
}

/**
 * Applicant Dashboard with:
 * - Graceful recovery notice if corrupted localStorage was cleared
 * - Polished empty state when no application or draft exists
 * - Draft-in-progress card with Resume & Discard confirmation
 * - Submitted application overview with Reference copy, Pending status,
 *   4-stage timeline, Edit, Print, and confirmed New Application reset
 */
export function ApplicantDashboard({
  submitted,
  draft,
  storageNotice,
  onDismissStorageNotice,
  onStartNewApplication,
  onResumeDraft,
  onEditApplication,
  onPrintApplication,
  onConfirmClearAndNew,
  onBackToWebsite,
}: ApplicantDashboardProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  // Close the reset confirmation dialog on Escape key
  useEffect(() => {
    if (!confirmResetOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmResetOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmResetOpen]);

  const handleConfirmReset = () => {
    setConfirmResetOpen(false);
    onConfirmClearAndNew();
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

  return (
    <div className="no-print min-h-[calc(100vh-68px)] bg-[#FAF7F2] py-10 sm:py-14">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
        {/* Return link */}
        <button
          type="button"
          onClick={onBackToWebsite}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#475569] transition-colors hover:text-[#0F1D36]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to {UNIVERSITY_CONFIG.name}</span>
        </button>

        {/* Dashboard heading & action bar */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD7C8] pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#87651D] uppercase">
              Applicant Portal
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F1D36] sm:text-4xl">
              Applicant Dashboard
            </h1>
          </div>

          {submitted && (
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Primary action */}
              <button
                type="button"
                onClick={onPrintApplication}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F1D36] px-4 py-2 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors hover:bg-[#1A3058]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print Application</span>
              </button>

              {/* Secondary action */}
              <button
                type="button"
                onClick={onEditApplication}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4C7B0] bg-white px-4 py-2 text-sm font-medium text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
              >
                <Pencil className="h-4 w-4 text-[#87651D]" aria-hidden="true" />
                <span>Edit Application</span>
              </button>

              {/* Destructive-intent reset action */}
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E5C5C5] bg-white px-4 py-2 text-sm font-medium text-[#991B1B] transition-colors hover:bg-[#FEF2F2]"
              >
                <FilePlus2 className="h-4 w-4" aria-hidden="true" />
                <span>New Application</span>
              </button>
            </div>
          )}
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

        {/* STATE 1: EMPTY STATE */}
        {!submitted && !draft && (
          <div className="animate-fade-up mt-10 rounded-lg border border-[#DFD7C8] bg-white px-6 py-14 text-center shadow-xs sm:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2EDE3] text-[#0F1D36]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#0F1D36]">
              No saved application in this browser
            </h2>
            <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#475569]">
              You have not started or submitted an undergraduate engineering
              application yet. Begin a new application to save a draft or receive a
              local application reference number.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onStartNewApplication}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0F1D36] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors hover:bg-[#1A3058]"
              >
                <span>Start New Application</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onBackToWebsite}
                className="inline-flex min-h-[46px] items-center rounded-md border border-[#D4C7B0] bg-white px-5 py-2.5 text-sm font-medium text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
              >
                Explore Programs
              </button>
            </div>
            <p className="mx-auto mt-6 max-w-lg text-xs text-[#64748B]">
              {UNIVERSITY_CONFIG.demoDisclaimer}
            </p>
          </div>
        )}

        {/* STATE 2: DRAFT IN PROGRESS */}
        {!submitted && draft && (
          <div className="animate-fade-up mt-8 rounded-lg border border-[#DFD7C8] bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE9DD] pb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-[#87651D]">
                  Saved Draft · Step {draft.currentStep} of 4
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F1D36]">
                  Application Draft in Progress
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Last saved locally on {formatDisplayDateTime(draft.savedAt)}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onResumeDraft}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F1D36] px-5 py-2 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors hover:bg-[#1A3058]"
                >
                  <span>Resume Draft</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#E5C5C5] px-4 py-2 text-sm font-medium text-[#991B1B] transition-colors hover:bg-[#FEF2F2]"
                >
                  <span>Start New Application</span>
                </button>
              </div>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Applicant Name</dt>
                <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                  {draft.data.personal.fullName || 'Not entered yet'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">
                  Preferred Branch
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                  {draft.data.academic.preferredBranch || 'Not selected yet'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748B]">Storage Mode</dt>
                <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                  Browser only (localStorage)
                </dd>
              </div>
            </dl>
          </div>
        )}

        {/* STATE 3: SUBMITTED APPLICATION */}
        {submitted && (
          <div className="animate-fade-up mt-8 space-y-8">
            {/* Browser-only storage notice */}
            <div className="flex items-start gap-3 rounded-md border border-[#DFD7C8] bg-[#F2EDE3] px-4 py-3 text-xs leading-relaxed text-[#334155]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#87651D]"
                aria-hidden="true"
              />
              <p>
                This application is saved strictly in this browser via{' '}
                <code className="font-mono text-[#0F1D36]">localStorage</code>. Status
                remains <strong className="text-[#0F1D36]">Pending</strong> because
                this frontend demonstration does not transmit applications to a real
                university.
              </p>
            </div>

            {/* Key Status & Reference Header Card */}
            <section
              aria-label="Application overview"
              className="rounded-lg bg-[#0F1D36] p-6 text-[#FAF7F2] shadow-sm sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-xs text-[#B5C4D8]">Application Reference</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <p className="whitespace-nowrap font-mono text-base font-semibold text-[#E6C981] tabular-nums">
                      {submitted.referenceId}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopyReference(submitted.referenceId)}
                      aria-label="Copy application reference number"
                      className="inline-flex min-h-[28px] items-center gap-1 rounded border border-[#FAF7F2]/25 px-2 py-0.5 text-[11px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
                    >
                      {copiedRef ? (
                        <>
                          <Check
                            className="h-3 w-3 text-[#E6C981]"
                            aria-hidden="true"
                          />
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
                  <p className="text-xs text-[#B5C4D8]">Application Status</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-base font-semibold text-[#FDFBF8]">
                    <Clock
                      className="h-4 w-4 text-[#E6C981]"
                      aria-hidden="true"
                    />
                    <span>{submitted.status}</span>
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#B5C4D8]">Applicant</p>
                  <p className="mt-1.5 text-base font-medium text-[#FDFBF8]">
                    {submitted.data.personal.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#B5C4D8]">Submitted On</p>
                  <p className="mt-1.5 text-sm font-medium text-[#E2E9F3]">
                    {formatDisplayDateTime(submitted.submittedAt)}
                  </p>
                  {submitted.updatedAt !== submitted.submittedAt && (
                    <p className="mt-0.5 text-xs text-[#B5C4D8]">
                      Updated {formatDisplayDateTime(submitted.updatedAt)}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Main 2-column grid: Timeline (left) + Full Record Details (right) */}
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Application Timeline */}
              <section
                aria-labelledby="timeline-heading"
                className="rounded-lg border border-[#DFD7C8] bg-white p-6 shadow-xs sm:p-7 lg:col-span-5"
              >
                <h2
                  id="timeline-heading"
                  className="font-serif text-xl font-semibold text-[#0F1D36]"
                >
                  Application Timeline
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  Current stage for intake {UNIVERSITY_CONFIG.academicYear}
                </p>

                <ol className="mt-6 space-y-6">
                  <li className="relative flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-[#E6C981]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-full w-px bg-[#D4C7B0]"
                      />
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-[#0F1D36]">
                        Application Completed
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                        Personal and academic details passed inline validation.
                      </p>
                    </div>
                  </li>

                  <li className="relative flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-[#E6C981]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-full w-px bg-[#D4C7B0]"
                      />
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-[#0F1D36]">
                        Reference Assigned
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-medium text-[#87651D] tabular-nums">
                        {submitted.referenceId}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {formatDisplayDateTime(submitted.submittedAt)}
                      </p>
                    </div>
                  </li>

                  <li className="relative flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#B68F3C] bg-[#FDF9EE] text-[#87651D]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-full w-px bg-[#E5DEC9]"
                      />
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-semibold text-[#0F1D36]">
                        Preliminary Review — Pending
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                        Current stage. In this browser demonstration, status stays
                        Pending rather than simulating an approval decision.
                      </p>
                    </div>
                  </li>

                  <li className="relative flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D4C7B0] bg-[#FAF7F2] font-mono text-[11px] font-medium text-[#64748B]">
                        4
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#64748B]">
                        Campus Verification &amp; Enrollment
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                        Next step: Print a clean copy of your application summary for
                        your records or update details using Edit Application.
                      </p>
                    </div>
                  </li>
                </ol>
              </section>

              {/* Submitted Application Record Details */}
              <section
                aria-labelledby="record-heading"
                className="rounded-lg border border-[#DFD7C8] bg-white p-6 shadow-xs sm:p-7 lg:col-span-7"
              >
                <div className="flex items-center justify-between border-b border-[#EFE9DD] pb-4">
                  <h2
                    id="record-heading"
                    className="font-serif text-xl font-semibold text-[#0F1D36]"
                  >
                    Submitted Application Details
                  </h2>
                  <button
                    type="button"
                    onClick={onEditApplication}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#87651D] hover:text-[#0F1D36]"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Details</span>
                  </button>
                </div>

                {/* Personal Details */}
                <div className="mt-5">
                  <h3 className="text-xs font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                    Personal Information
                  </h3>
                  <dl className="mt-3 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#64748B]">Full Name</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {submitted.data.personal.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Email Address</dt>
                      <dd className="mt-0.5 break-all text-sm font-medium text-[#0F1D36]">
                        {submitted.data.personal.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Phone Number</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#0F1D36] tabular-nums">
                        {submitted.data.personal.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Gender</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {submitted.data.personal.gender}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Date of Birth</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {formatBirthDate(submitted.data.personal.dateOfBirth)}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#64748B]">Residential Address</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap text-sm font-medium text-[#0F1D36]">
                        {submitted.data.personal.address}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Academic Details */}
                <div className="mt-7 border-t border-[#EFE9DD] pt-5">
                  <h3 className="text-xs font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                    Academic Background
                  </h3>
                  <dl className="mt-3 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#64748B]">
                        School / Junior College
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {submitted.data.academic.schoolName}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#64748B]">Qualifying Board</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F1D36]">
                        {submitted.data.academic.qualifyingBoard}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Passing Year</dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#0F1D36] tabular-nums">
                        {submitted.data.academic.passingYear}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">
                        Intermediate Percentage
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-medium text-[#0F1D36] tabular-nums">
                        {submitted.data.academic.intermediatePercentage}%
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#64748B]">Preferred Branch</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#0F1D36]">
                        {submitted.data.academic.preferredBranch}
                      </dd>
                    </div>
                  </dl>
                </div>
              </section>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Dialog before clearing existing data for a New Application */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          aria-describedby="reset-dialog-description"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1426]/70 p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setConfirmResetOpen(false);
            }
          }}
        >
          <div className="animate-fade-up w-full max-w-md rounded-lg border border-[#DFD7C8] bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF2F2] text-[#B91C1C]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="reset-dialog-title"
                  className="font-serif text-xl font-semibold text-[#0F1D36]"
                >
                  Start a New Application?
                </h3>
                <p
                  id="reset-dialog-description"
                  className="mt-2 text-sm leading-relaxed text-[#475569]"
                >
                  Starting a new application will permanently clear your existing
                  {submitted
                    ? ` submitted application (${submitted.referenceId})`
                    : ' saved draft'}{' '}
                  from this browser&apos;s localStorage. This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#EFE9DD] pt-4">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[44px] rounded-md border border-[#D4C7B0] bg-white px-4 py-2 text-sm font-medium text-[#0F1D36] transition-colors hover:bg-[#F2EDE3]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="min-h-[44px] rounded-md bg-[#991B1B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7F1D1D]"
              >
                Clear Data &amp; Start New
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
