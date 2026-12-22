import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, FlaskConical, X } from 'lucide-react';
import { PROGRAMS } from '../data/programs';
import { EngineeringBranch, ProgramInfo } from '../types/application';
import { UniversityImage } from './UniversityImage';

interface ProgramsSectionProps {
  onApplyForBranch: (branch: EngineeringBranch) => void;
}

/**
 * Showcases the four B.Tech engineering programs (CSE, ECE, EEE, Mechanical Engineering)
 * with an interactive Program Details modal for deeper curriculum inspection.
 */
export function ProgramsSection({ onApplyForBranch }: ProgramsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramInfo | null>(null);

  // Close the modal cleanly when pressing Escape
  useEffect(() => {
    if (!selectedProgram) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProgram(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProgram]);

  return (
    <section
      id="programs"
      className="scroll-mt-20 border-b border-[#E5DEC9] bg-[#FAF7F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8D6B22] uppercase">
              Undergraduate Programs
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0F1D36] sm:text-4xl">
              Four engineering disciplines rooted in laboratory practice.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#475569] lg:col-span-5">
            Each four-year Bachelor of Technology track pairs mathematical fundamentals
            with dedicated studio laboratories. Select any program to review its core
            subjects, labs, and eligibility notes.
          </p>
        </div>

        {/* 2x2 editorial program grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#DFD7C8] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9BEA9] hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <UniversityImage
                  src={program.imageUrl}
                  alt={program.imageAlt}
                  fallbackTitle={program.shortTitle}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                {/* Clean unboxed metadata line */}
                <div className="flex items-center gap-2 text-xs font-medium text-[#526075]">
                  <span className="font-mono font-semibold text-[#87651D]">
                    {program.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{program.duration}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#0F1D36]">
                  {program.shortTitle}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {program.summary}
                </p>

                {/* Preview of core coursework */}
                <div className="mt-5 flex-1 border-t border-[#EFE9DD] pt-4">
                  <p className="text-xs font-semibold text-[#0F1D36]">
                    Key Study Areas
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {program.coreSubjects.slice(0, 3).join(' · ')}
                  </p>
                </div>

                {/* Clear Primary vs Secondary Action Row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4EFE6] pt-5">
                  <button
                    type="button"
                    onClick={() => onApplyForBranch(program.name)}
                    className="inline-flex min-h-[42px] items-center whitespace-nowrap rounded-md bg-[#0F1D36] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1A3058]"
                  >
                    Apply for {program.id.toUpperCase()}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-[#0F1D36] transition-colors hover:text-[#87651D]"
                  >
                    <span>View Program Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Program Detail Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1426]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProgram(null);
            }
          }}
        >
          <div className="animate-fade-up relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#E2DACB] bg-[#FAF7F2] shadow-2xl">
            {/* Modal header image */}
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#0F1D36]">
              <UniversityImage
                src={selectedProgram.imageUrl}
                alt={selectedProgram.imageAlt}
                fallbackTitle={selectedProgram.shortTitle}
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A1426]/85 via-[#0A1426]/30 to-transparent"
              />
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Close program details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#0A1426]/80 text-[#FAF7F2] transition-colors hover:bg-[#0A1426]"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-[#FAF7F2]">
                <p className="font-mono text-xs text-[#DFC178]">
                  {selectedProgram.code} · {selectedProgram.degree} ·{' '}
                  {selectedProgram.duration}
                </p>
                <h3
                  id="program-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold sm:text-3xl"
                >
                  {selectedProgram.shortTitle}
                </h3>
              </div>
            </div>

            {/* Modal body */}
            <div className="p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                {selectedProgram.overview}
              </p>

              <div className="mt-7 grid gap-6 border-t border-[#E2DACB] pt-6 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1D36]">
                    <BookOpen className="h-4 w-4 text-[#8D6B22]" aria-hidden="true" />
                    <h4>Core Curriculum Subjects</h4>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-[#334155]">
                    {selectedProgram.coreSubjects.map((subject) => (
                      <li key={subject} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B68F3C]"
                        />
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1D36]">
                      <FlaskConical
                        className="h-4 w-4 text-[#8D6B22]"
                        aria-hidden="true"
                      />
                      <h4>Dedicated Department Labs</h4>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm text-[#334155]">
                      {selectedProgram.laboratories.map((lab) => (
                        <li key={lab} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F1D36]"
                          />
                          <span>{lab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-[#0F1D36]">
                      Specialization Tracks
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#475569]">
                      {selectedProgram.focusAreas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Eligibility note */}
              <div className="mt-6 rounded-md border border-[#E2DACB] bg-[#F3EEE4] p-4">
                <p className="text-xs font-semibold text-[#0F1D36]">
                  Eligibility Requirement
                </p>
                <p className="mt-1 text-sm text-[#334155]">
                  {selectedProgram.eligibilityNote}
                </p>
              </div>

              {/* Modal footer actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DACB] pt-5">
                <span className="text-xs text-[#64748B]">
                  {selectedProgram.imageCredit}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    className="min-h-[42px] rounded-md border border-[#D4C7B0] px-4 py-2 text-sm font-medium text-[#172338] transition-colors hover:bg-[#EFE9DD]"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const branch = selectedProgram.name;
                      setSelectedProgram(null);
                      onApplyForBranch(branch);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0F1D36] px-5 py-2 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1A3058]"
                  >
                    <span>Apply for {selectedProgram.id.toUpperCase()}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
