import { UNIVERSITY_CONFIG } from '../config/university';
import { SubmittedApplication } from '../types/application';
import { formatBirthDate, formatDisplayDateTime } from '../utils/validation';

interface PrintApplicationSummaryProps {
  application: SubmittedApplication | null;
}

/**
 * Clean, print-only institutional application summary document.
 * Hidden during normal browsing and formatted cleanly when window.print() is triggered.
 */
export function PrintApplicationSummary({
  application,
}: PrintApplicationSummaryProps) {
  if (!application) {
    return null;
  }

  const { personal, academic } = application.data;

  return (
    <article
      aria-label="Printable Application Summary"
      className="print-only hidden bg-white px-6 py-4 text-[#0F1D36]"
    >
      {/* Institutional Letterhead */}
      <header className="border-b-2 border-[#0F1D36] pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#0F1D36]">
              {UNIVERSITY_CONFIG.name}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#475569]">
              {UNIVERSITY_CONFIG.schoolName} · {UNIVERSITY_CONFIG.admissionsCycle}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
              Application Reference
            </p>
            <p className="font-mono text-base font-bold text-[#0F1D36] tabular-nums">
              {application.referenceId}
            </p>
          </div>
        </div>
      </header>

      {/* Summary Meta Strip */}
      <section className="mt-5 grid grid-cols-3 gap-4 border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 text-xs">
        <div>
          <p className="text-[#64748B]">Application Status</p>
          <p className="mt-0.5 font-semibold text-[#0F1D36]">
            {application.status} (Local Demo Copy)
          </p>
        </div>
        <div>
          <p className="text-[#64748B]">Submitted On</p>
          <p className="mt-0.5 font-medium text-[#0F1D36]">
            {formatDisplayDateTime(application.submittedAt)}
          </p>
        </div>
        <div>
          <p className="text-[#64748B]">Preferred Branch</p>
          <p className="mt-0.5 font-semibold text-[#0F1D36]">
            {academic.preferredBranch}
          </p>
        </div>
      </section>

      {/* Personal Details Table */}
      <section className="mt-6">
        <h2 className="border-b border-[#CBD5E1] pb-1.5 font-serif text-base font-semibold text-[#0F1D36]">
          1. Personal Details
        </h2>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-xs">
          <div>
            <dt className="text-[#64748B]">Full Name</dt>
            <dd className="mt-0.5 font-medium text-[#0F1D36]">{personal.fullName}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Email Address</dt>
            <dd className="mt-0.5 font-medium text-[#0F1D36]">{personal.email}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Phone Number</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#0F1D36] tabular-nums">
              {personal.phone}
            </dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Gender</dt>
            <dd className="mt-0.5 font-medium text-[#0F1D36]">{personal.gender}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Date of Birth</dt>
            <dd className="mt-0.5 font-medium text-[#0F1D36]">
              {formatBirthDate(personal.dateOfBirth)}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[#64748B]">Residential Address</dt>
            <dd className="mt-0.5 whitespace-pre-wrap font-medium text-[#0F1D36]">
              {personal.address}
            </dd>
          </div>
        </dl>
      </section>

      {/* Academic Details Table */}
      <section className="mt-6">
        <h2 className="border-b border-[#CBD5E1] pb-1.5 font-serif text-base font-semibold text-[#0F1D36]">
          2. Academic Details
        </h2>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-xs">
          <div className="col-span-2">
            <dt className="text-[#64748B]">School / Junior College Name</dt>
            <dd className="mt-0.5 font-medium text-[#0F1D36]">{academic.schoolName}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[#64748B]">Qualifying Board</dt>
            <dd className="mt-0.5 font-medium text-[#0F1D36]">
              {academic.qualifyingBoard}
            </dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Passing Year</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#0F1D36] tabular-nums">
              {academic.passingYear}
            </dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Intermediate Percentage</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#0F1D36] tabular-nums">
              {academic.intermediatePercentage}%
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[#64748B]">Preferred Engineering Branch</dt>
            <dd className="mt-0.5 font-semibold text-[#0F1D36]">
              {academic.preferredBranch}
            </dd>
          </div>
        </dl>
      </section>

      {/* Applicant Declaration */}
      <section className="mt-8 border-t border-[#CBD5E1] pt-4 text-xs text-[#334155]">
        <h2 className="font-serif text-sm font-semibold text-[#0F1D36]">
          Applicant Declaration
        </h2>
        <p className="mt-1.5 leading-relaxed">
          I confirm that the personal and academic details listed in this summary are
          accurate to the best of my knowledge and are subject to in-person document
          verification during admissions counseling.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-12 pt-4">
          <div className="border-t border-[#94A3B8] pt-1.5">
            <p className="text-[11px] text-[#64748B]">Applicant Signature</p>
          </div>
          <div className="border-t border-[#94A3B8] pt-1.5">
            <p className="text-[11px] text-[#64748B]">Date</p>
          </div>
        </div>
      </section>

      {/* Print Footer */}
      <footer className="mt-8 border-t border-[#E2E8F0] pt-3 text-[10px] text-[#64748B]">
        <p>
          {UNIVERSITY_CONFIG.name} · {UNIVERSITY_CONFIG.contact.addressLine1},{' '}
          {UNIVERSITY_CONFIG.contact.addressLine2}
        </p>
        <p className="mt-0.5">{UNIVERSITY_CONFIG.demoDisclaimer}</p>
      </footer>
    </article>
  );
}
