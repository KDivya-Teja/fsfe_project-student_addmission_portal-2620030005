import { UNIVERSITY_CONFIG } from '../config/university';
import { AppView } from '../types/application';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateView: (view: AppView) => void;
}

/**
 * Institutional footer with working navigation links, clearly fictional
 * contact information, and browser-only storage disclosure.
 */
export function Footer({ onNavigateSection, onNavigateView }: FooterProps) {
  return (
    <footer className="no-print bg-[#0F1D36] text-[#DCE4F0]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* University identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-[#FAF7F2]">
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="h-7 w-7 shrink-0"
                fill="none"
              >
                <path
                  d="M5 6.5C5 5.67 5.67 5 6.5 5h19c.83 0 1.5.67 1.5 1.5v10.2c0 5.75-4.36 9.88-11 11.8-6.64-1.92-11-6.05-11-11.8V6.5Z"
                  fill="#172A4D"
                  stroke="#D2AE5A"
                  strokeWidth="1.2"
                />
                <path
                  d="M9.5 11.5L16 8l6.5 3.5M11 12.5v7.5M16 12.5v7.5M21 12.5v7.5M9.5 20.5h13"
                  stroke="#D2AE5A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-serif text-xl font-semibold tracking-tight">
                {UNIVERSITY_CONFIG.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B6C5DA]">
              {UNIVERSITY_CONFIG.schoolName}. Undergraduate Bachelor of Technology
              admissions portal created as a frontend college project demonstration.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#92A5C0]">
              {UNIVERSITY_CONFIG.demoDisclaimer}
            </p>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#DFC178] uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('hero')}
                  className="text-[#DCE4F0] transition-colors hover:text-[#DFC178]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('programs')}
                  className="text-[#DCE4F0] transition-colors hover:text-[#DFC178]"
                >
                  Engineering Programs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('admissions')}
                  className="text-[#DCE4F0] transition-colors hover:text-[#DFC178]"
                >
                  Admissions & Eligibility
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('campus-life')}
                  className="text-[#DCE4F0] transition-colors hover:text-[#DFC178]"
                >
                  Campus Life
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('faq')}
                  className="text-[#DCE4F0] transition-colors hover:text-[#DFC178]"
                >
                  Admissions FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Applicant actions & fictional contact */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#DFC178] uppercase">
              Admissions Office (Fictional)
            </h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-[#CBD5E1]">
              <p>{UNIVERSITY_CONFIG.contact.addressLine1}</p>
              <p>{UNIVERSITY_CONFIG.contact.addressLine2}</p>
              <p className="pt-1 font-mono text-xs text-[#DFC178]">
                {UNIVERSITY_CONFIG.contact.admissionsEmail}
              </p>
              <p className="font-mono text-xs text-[#CBD5E1]">
                {UNIVERSITY_CONFIG.contact.phone}
              </p>
              <p className="text-xs text-[#92A5C0]">
                {UNIVERSITY_CONFIG.contact.officeHours}
              </p>
            </address>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigateView('apply')}
                className="inline-flex min-h-[42px] items-center rounded-md bg-[#C59E47] px-4 py-2 text-xs font-semibold text-[#0A1426] transition-colors hover:bg-[#D5B15E]"
              >
                Apply Now
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('dashboard')}
                className="inline-flex min-h-[42px] items-center rounded-md border border-[#FAF7F2]/30 px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
              >
                Applicant Dashboard
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#92A5C0]">
          <p>
            © {UNIVERSITY_CONFIG.academicYear} {UNIVERSITY_CONFIG.name} (Fictional
            University Project).
          </p>
          <p>Photography sourced from Pexels and Wikimedia Commons.</p>
        </div>
      </div>
    </footer>
  );
}
