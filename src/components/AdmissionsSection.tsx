import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import {
  ADMISSIONS_CRITERIA,
  ADMISSIONS_PROCESS_STEPS,
  REQUIRED_DOCUMENTS,
} from '../data/campusContent';

interface AdmissionsSectionProps {
  onStartApplication: () => void;
}

/**
 * Purposefully composed admissions guide combining an open typographic
 * eligibility ledger with a deep-navy campus-verification document checklist
 * and a four-step application roadmap.
 */
export function AdmissionsSection({ onStartApplication }: AdmissionsSectionProps) {
  return (
    <section
      id="admissions"
      className="scroll-mt-20 border-b border-[#DFD7C8] bg-[#F2EDE3] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#87651D] uppercase">
            Admissions Guide
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0F1D36] sm:text-4xl">
            Clear eligibility standards and a straightforward application process.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            Review the academic prerequisites and campus verification checklist before
            starting your online application form.
          </p>
        </div>

        {/* Asymmetric editorial layout: Open Eligibility Ledger (left) + Navy Document Checklist (right) */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 7 columns: Open typographic Eligibility Criteria */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 border-b border-[#D4C7B0] pb-4">
              <CheckCircle2
                className="h-5 w-5 text-[#87651D]"
                aria-hidden="true"
              />
              <h3 className="font-serif text-2xl font-semibold text-[#0F1D36]">
                Eligibility Criteria
              </h3>
            </div>

            <dl className="mt-2 divide-y divide-[#DDD4C2]">
              {ADMISSIONS_CRITERIA.map((item, idx) => (
                <div
                  key={item.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="flex items-baseline gap-2.5 text-sm font-semibold text-[#0F1D36] sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#87651D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item.title}</span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#334155] sm:col-span-7">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right 5 columns: Deep Navy Required Documents Panel */}
          <div className="rounded-lg bg-[#0F1D36] p-7 text-[#FAF7F2] shadow-sm sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 border-b border-[#FAF7F2]/15 pb-4">
              <FileText className="h-5 w-5 text-[#D8B663]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#FDFBF8]">
                Required Documents
              </h3>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#B9C7DC]">
              Prepared for in-person academic verification. Online file uploads are not
              collected in this frontend demonstration.
            </p>

            <ul className="mt-5 divide-y divide-[#FAF7F2]/12">
              {REQUIRED_DOCUMENTS.map((doc) => (
                <li key={doc.name} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-[#FDFBF8]">{doc.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                    {doc.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Step Application Process Strip */}
        <div className="mt-16 border-t border-[#D4C7B0] pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F1D36] sm:text-3xl">
                How the Application Process Works
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                Complete the form at your own pace with browser draft saving.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartApplication}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-[#0F1D36] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors hover:bg-[#1A3058]"
            >
              <span>Begin Application</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSIONS_PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col border-t-2 border-[#0F1D36]/20 pt-5"
              >
                <span className="font-mono text-sm font-semibold text-[#87651D] tabular-nums">
                  {item.step}
                </span>
                <h4 className="mt-2 font-serif text-lg font-semibold text-[#0F1D36]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
