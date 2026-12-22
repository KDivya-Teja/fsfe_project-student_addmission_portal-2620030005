/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ApplicantDashboard } from './components/ApplicantDashboard';
import { ApplicationPortal } from './components/ApplicationPortal';
import { CampusGallerySection } from './components/CampusGallerySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrintApplicationSummary } from './components/PrintApplicationSummary';
import { ProgramsSection } from './components/ProgramsSection';
import {
  ApplicationFormData,
  AppView,
  EngineeringBranch,
  StoredApplicationState,
  SubmittedApplication,
} from './types/application';
import {
  clearAllApplicationState,
  loadApplicationStateWithStatus,
  saveDraftState,
  saveSubmittedState,
} from './utils/storage';
import {
  createEmptyApplicationForm,
  generateApplicationReference,
} from './utils/validation';

/**
 * Root application component coordinating the public university website,
 * multi-step application portal, applicant dashboard, and localStorage state.
 */
export default function App() {
  const [initialLoad] = useState(() => loadApplicationStateWithStatus());
  const [activeView, setActiveView] = useState<AppView>('home');
  const [storedState, setStoredState] = useState<StoredApplicationState>(
    initialLoad.state
  );
  const [storageNotice, setStorageNotice] = useState<string | null>(() => {
    if (initialLoad.recoveredFromCorruptedData) {
      return 'Previous saved browser data appeared corrupted and was safely reset so you can start cleanly.';
    }
    if (initialLoad.storageUnavailable) {
      return 'Browser storage (localStorage) is currently unavailable. Entered details will remain only during this tab session.';
    }
    return null;
  });

  // Controls how the ApplicationPortal initializes when opened
  const [portalSessionKey, setPortalSessionKey] = useState(0);
  const [portalInitialData, setPortalInitialData] =
    useState<ApplicationFormData>(() => createEmptyApplicationForm());
  const [portalInitialStep, setPortalInitialStep] = useState<1 | 2 | 3>(1);
  const [isEditingSubmitted, setIsEditingSubmitted] = useState(false);

  // Smoothly scroll to a homepage section from any view
  const handleNavigateSection = (sectionId: string) => {
    if (activeView !== 'home') {
      setActiveView('home');
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
      return;
    }

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Opens the Application Portal (resuming a saved draft or editing an existing submission if appropriate)
  const openApplicationPortal = (options?: {
    branchPreselect?: EngineeringBranch;
    forceEditSubmitted?: boolean;
    forceFresh?: boolean;
  }) => {
    const empty = createEmptyApplicationForm();

    if (options?.forceFresh) {
      setPortalInitialData(empty);
      setPortalInitialStep(1);
      setIsEditingSubmitted(false);
    } else if (options?.forceEditSubmitted && storedState.submitted) {
      setPortalInitialData(storedState.submitted.data);
      setPortalInitialStep(1);
      setIsEditingSubmitted(true);
    } else if (storedState.draft) {
      const merged: ApplicationFormData = {
        personal: { ...storedState.draft.data.personal },
        academic: {
          ...storedState.draft.data.academic,
          preferredBranch:
            options?.branchPreselect ||
            storedState.draft.data.academic.preferredBranch,
        },
      };
      setPortalInitialData(merged);
      setPortalInitialStep(options?.branchPreselect ? 1 : storedState.draft.currentStep);
      setIsEditingSubmitted(false);
    } else if (storedState.submitted && !options?.branchPreselect) {
      setActiveView('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    } else {
      const baseData = storedState.submitted
        ? storedState.submitted.data
        : empty;
      const merged: ApplicationFormData = {
        personal: { ...baseData.personal },
        academic: {
          ...baseData.academic,
          preferredBranch:
            options?.branchPreselect || baseData.academic.preferredBranch,
        },
      };
      setPortalInitialData(merged);
      setPortalInitialStep(1);
      setIsEditingSubmitted(Boolean(storedState.submitted));
    }

    setPortalSessionKey((prev) => prev + 1);
    setActiveView('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateView = (view: AppView) => {
    if (view === 'apply') {
      openApplicationPortal();
      return;
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveDraft = (data: ApplicationFormData, step: 1 | 2 | 3): boolean => {
    const updated = saveDraftState(storedState, data, step);
    setStoredState(updated);
    return !initialLoad.storageUnavailable;
  };

  const handleSubmitApplication = (
    data: ApplicationFormData
  ): SubmittedApplication => {
    const now = new Date().toISOString();
    const record: SubmittedApplication =
      isEditingSubmitted && storedState.submitted
        ? {
            ...storedState.submitted,
            status: 'Pending',
            updatedAt: now,
            data,
          }
        : {
            referenceId: generateApplicationReference(),
            status: 'Pending',
            submittedAt: now,
            updatedAt: now,
            data,
          };

    const updated = saveSubmittedState(record);
    setStoredState(updated);
    return record;
  };

  const handleConfirmClearAndNew = () => {
    const cleared = clearAllApplicationState();
    setStoredState(cleared);
    openApplicationPortal({ forceFresh: true });
  };

  const handlePrintApplication = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#172338]">
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0F1D36] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
      >
        Skip to main content
      </a>

      <Navbar
        activeView={activeView}
        hasDraft={Boolean(storedState.draft)}
        hasSubmitted={Boolean(storedState.submitted)}
        onNavigateSection={handleNavigateSection}
        onNavigateView={handleNavigateView}
      />

      <main id="main-content" className="no-print">
        {activeView === 'home' && (
          <>
            <HeroSection
              hasDraft={Boolean(storedState.draft)}
              hasSubmitted={Boolean(storedState.submitted)}
              onStartApplication={() => openApplicationPortal()}
              onExplorePrograms={() => handleNavigateSection('programs')}
              onOpenDashboard={() => handleNavigateView('dashboard')}
            />
            <ProgramsSection
              onApplyForBranch={(branch) =>
                openApplicationPortal({ branchPreselect: branch })
              }
            />
            <AdmissionsSection
              onStartApplication={() => openApplicationPortal()}
            />
            <CampusGallerySection />
            <FaqSection />
          </>
        )}

        {activeView === 'apply' && (
          <ApplicationPortal
            key={portalSessionKey}
            initialData={portalInitialData}
            initialStep={portalInitialStep}
            isEditingSubmitted={isEditingSubmitted}
            existingSubmitted={storedState.submitted}
            draftSavedAt={storedState.draft?.savedAt ?? null}
            storageNotice={storageNotice}
            onDismissStorageNotice={() => setStorageNotice(null)}
            onSaveDraft={handleSaveDraft}
            onSubmitApplication={handleSubmitApplication}
            onOpenDashboard={() => handleNavigateView('dashboard')}
            onBackToWebsite={() => handleNavigateSection('hero')}
            onPrintApplication={handlePrintApplication}
            onEditSubmitted={() =>
              openApplicationPortal({ forceEditSubmitted: true })
            }
          />
        )}

        {activeView === 'dashboard' && (
          <ApplicantDashboard
            submitted={storedState.submitted}
            draft={storedState.draft}
            storageNotice={storageNotice}
            onDismissStorageNotice={() => setStorageNotice(null)}
            onStartNewApplication={() =>
              openApplicationPortal({ forceFresh: true })
            }
            onResumeDraft={() => openApplicationPortal()}
            onEditApplication={() =>
              openApplicationPortal({ forceEditSubmitted: true })
            }
            onPrintApplication={handlePrintApplication}
            onConfirmClearAndNew={handleConfirmClearAndNew}
            onBackToWebsite={() => handleNavigateSection('hero')}
          />
        )}
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onNavigateView={handleNavigateView}
      />

      {/* Dedicated clean print view rendered when printing */}
      <PrintApplicationSummary application={storedState.submitted} />
    </div>
  );
}
