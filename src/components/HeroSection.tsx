import { ArrowRight } from 'lucide-react';
import { UNIVERSITY_CONFIG } from '../config/university';
import { HERO_PHOTO } from '../data/campusContent';
import { UniversityImage } from './UniversityImage';

interface HeroSectionProps {
  hasDraft: boolean;
  hasSubmitted: boolean;
  onStartApplication: () => void;
  onExplorePrograms: () => void;
  onOpenDashboard: () => void;
}

/**
 * Editorial full-bleed homepage hero featuring real campus photography,
 * a measured dark navy contrast scrim, crisp Playfair Display typography,
 * and a clear Apply Now primary action.
 */
export function HeroSection({
  hasDraft,
  hasSubmitted,
  onStartApplication,
  onExplorePrograms,
  onOpenDashboard,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0F1D36] text-[#FAF7F2]"
    >
      {/* Background campus photography with multi-stop contrast scrim */}
      <div className="absolute inset-0">
        <UniversityImage
          src={HERO_PHOTO.imageUrl}
          alt={HERO_PHOTO.imageAlt}
          fallbackTitle={UNIVERSITY_CONFIG.name}
          priority
          className="h-full w-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081122]/95 via-[#0F1D36]/86 to-[#0F1D36]/60 lg:via-[#0F1D36]/78 lg:to-[#0F1D36]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081122]/85 via-transparent to-[#081122]/35"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-18 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D8B663]"
            />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#E6C981] uppercase sm:text-sm">
              {UNIVERSITY_CONFIG.schoolName}
            </p>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[#FDFBF8] sm:text-5xl lg:text-[3.75rem]">
            Where foundational science becomes engineering craft.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E9F3] sm:text-lg">
            Apply to {UNIVERSITY_CONFIG.name} for four-year Bachelor of Technology
            programs in Computer Science, Electronics, Electrical, and Mechanical
            Engineering.
          </p>

          {/* Distinct Primary vs Secondary Action Hierarchy */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onStartApplication}
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-md bg-[#C59E47] px-6 py-3 text-sm font-semibold text-[#0A1426] shadow-sm transition-colors duration-150 hover:bg-[#D5B15E]"
            >
              <span>
                {hasDraft && !hasSubmitted ? 'Resume Draft Application' : 'Apply Now'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExplorePrograms}
              className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-md border border-[#FAF7F2]/45 bg-[#0A1426]/40 px-5 py-3 text-sm font-medium text-[#FAF7F2] transition-colors duration-150 hover:border-[#FAF7F2]/85 hover:bg-[#0A1426]/65"
            >
              Explore Programs
            </button>

            {hasSubmitted && (
              <button
                type="button"
                onClick={onOpenDashboard}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap px-2 py-2 text-sm font-medium text-[#E6C981] underline decoration-[#E6C981]/55 underline-offset-4 transition-colors hover:text-[#FAF7F2]"
              >
                View Submitted Application
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Institutional operational strip — clean unboxed metadata */}
      <div className="relative z-10 border-t border-[#FAF7F2]/15 bg-[#081122]/80">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-4 text-xs text-[#D5DFEC] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[#FAF7F2]">
              {UNIVERSITY_CONFIG.admissionsCycle}
            </span>
            <span aria-hidden="true" className="hidden text-[#D8B663] sm:inline">
              ·
            </span>
            <span>4 Core B.Tech Engineering Branches</span>
            <span aria-hidden="true" className="hidden text-[#D8B663] sm:inline">
              ·
            </span>
            <span>Draft Resume in Browser</span>
          </div>
          <span className="text-[#B5C4D8]">
            Frontend Admissions Demonstration · Local Browser Storage Only
          </span>
        </div>
      </div>
    </section>
  );
}
