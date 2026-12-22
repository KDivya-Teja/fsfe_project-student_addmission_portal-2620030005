import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UNIVERSITY_CONFIG } from '../config/university';
import { AppView } from '../types/application';

interface NavbarProps {
  activeView: AppView;
  hasDraft: boolean;
  hasSubmitted: boolean;
  onNavigateSection: (sectionId: string) => void;
  onNavigateView: (view: AppView) => void;
}

const SECTION_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'programs', label: 'Programs' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'campus-life', label: 'Campus Life' },
];

/**
 * Institutional three-zone top navigation bar.
 * Switches cleanly to a spacious drawer below 1024px (lg) so tablet (768px)
 * and mobile (360px) viewports never clip links or overflow horizontally.
 */
export function Navbar({
  activeView,
  hasDraft,
  hasSubmitted,
  onNavigateSection,
  onNavigateView,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close the mobile/tablet menu on Escape key
  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleSectionClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigateSection(sectionId);
  };

  const handleViewClick = (view: AppView) => {
    setDrawerOpen(false);
    onNavigateView(view);
  };

  const applyButtonLabel =
    hasDraft && !hasSubmitted ? 'Resume Draft' : 'Apply Now';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#DFD7C8] bg-[#FAF7F2]/96 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line institutional brand mark */}
        <button
          type="button"
          onClick={() => handleSectionClick('hero')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left text-[#0F1D36] transition-opacity hover:opacity-85"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0"
            fill="none"
          >
            <path
              d="M5 6.5C5 5.67 5.67 5 6.5 5h19c.83 0 1.5.67 1.5 1.5v10.2c0 5.75-4.36 9.88-11 11.8-6.64-1.92-11-6.05-11-11.8V6.5Z"
              fill="#0F1D36"
            />
            <path
              d="M9.5 11.5L16 8l6.5 3.5M11 12.5v7.5M16 12.5v7.5M21 12.5v7.5M9.5 20.5h13"
              stroke="#D8B663"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-serif text-lg font-semibold tracking-tight sm:text-xl">
            {UNIVERSITY_CONFIG.name}
          </span>
        </button>

        {/* Zone 2: Desktop navigation links (lg+ prevents crowding at 768px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleSectionClick(link.id)}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#2A3950] transition-colors hover:text-[#0F1D36]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#B68F3C] transition-transform duration-200 group-hover:scale-x-100"
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleViewClick('dashboard')}
            aria-current={activeView === 'dashboard' ? 'page' : undefined}
            className={`group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
              activeView === 'dashboard'
                ? 'font-semibold text-[#0F1D36]'
                : 'text-[#2A3950] hover:text-[#0F1D36]'
            }`}
          >
            Dashboard
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-[#B68F3C] transition-transform duration-200 ${
                activeView === 'dashboard'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </button>
        </nav>

        {/* Zone 3: Primary Apply CTA (visible sm+ cleanly) & Drawer toggle (< lg) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleViewClick('apply')}
            className="hidden min-h-[42px] shrink-0 items-center whitespace-nowrap rounded-md bg-[#0F1D36] px-5 py-2 text-sm font-semibold text-[#FAF7F2] shadow-xs transition-colors duration-150 hover:bg-[#1A3058] sm:inline-flex"
          >
            {applyButtonLabel}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D4C7B0] bg-[#FAF7F2] text-[#0F1D36] transition-colors hover:bg-[#EFE9DD] lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Backdrop overlay + Accessible Mobile/Tablet Navigation Drawer */}
      {drawerOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-x-0 top-[68px] bottom-0 z-30 bg-[#0A1426]/40 backdrop-blur-[1px] lg:hidden"
          />
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="animate-fade-up relative z-40 border-t border-[#DFD7C8] bg-[#FAF7F2] px-4 pt-3 pb-5 shadow-lg sm:px-6 lg:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col space-y-1">
              {SECTION_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSectionClick(link.id)}
                  className="flex min-h-[46px] items-center justify-between rounded-md px-3.5 text-left text-base font-medium text-[#172338] transition-colors hover:bg-[#EFE9DD]"
                >
                  <span>{link.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleViewClick('dashboard')}
                aria-current={activeView === 'dashboard' ? 'page' : undefined}
                className={`flex min-h-[46px] items-center justify-between rounded-md px-3.5 text-left text-base font-medium transition-colors ${
                  activeView === 'dashboard'
                    ? 'bg-[#EFE9DD] font-semibold text-[#0F1D36]'
                    : 'text-[#172338] hover:bg-[#EFE9DD]'
                }`}
              >
                <span>Applicant Dashboard</span>
                {activeView === 'dashboard' && (
                  <span className="text-xs font-medium text-[#87651D]">Current</span>
                )}
              </button>

              <div className="border-t border-[#DFD7C8] pt-3 sm:hidden">
                <button
                  type="button"
                  onClick={() => handleViewClick('apply')}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#0F1D36] px-4 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#1A3058]"
                >
                  {applyButtonLabel}
                </button>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
