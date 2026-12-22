import {
  ApplicationDraft,
  ApplicationFormData,
  StoredApplicationState,
  SubmittedApplication,
} from '../types/application';
import { createEmptyApplicationForm } from './validation';

export const STORAGE_KEY = 'northbridge_admissions_state_v1';

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function getBrowserStorage(): StorageAdapter | null {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  return window.localStorage;
}

/**
 * Parses raw JSON from localStorage defensively so corrupted data never crashes the UI.
 */
export function parseStoredState(raw: string | null): StoredApplicationState {
  if (!raw) {
    return { draft: null, submitted: null };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<StoredApplicationState>;
    const empty = createEmptyApplicationForm();

    const draft: ApplicationDraft | null =
      parsed.draft && parsed.draft.data && typeof parsed.draft.savedAt === 'string'
        ? {
            savedAt: parsed.draft.savedAt,
            currentStep:
              parsed.draft.currentStep === 2 || parsed.draft.currentStep === 3
                ? parsed.draft.currentStep
                : 1,
            data: {
              personal: { ...empty.personal, ...(parsed.draft.data.personal || {}) },
              academic: { ...empty.academic, ...(parsed.draft.data.academic || {}) },
            },
          }
        : null;

    const submitted: SubmittedApplication | null =
      parsed.submitted &&
      parsed.submitted.data &&
      typeof parsed.submitted.referenceId === 'string'
        ? {
            referenceId: parsed.submitted.referenceId,
            status: 'Pending',
            submittedAt: parsed.submitted.submittedAt || new Date().toISOString(),
            updatedAt:
              parsed.submitted.updatedAt ||
              parsed.submitted.submittedAt ||
              new Date().toISOString(),
            data: {
              personal: { ...empty.personal, ...(parsed.submitted.data.personal || {}) },
              academic: { ...empty.academic, ...(parsed.submitted.data.academic || {}) },
            },
          }
        : null;

    return { draft, submitted };
  } catch {
    return { draft: null, submitted: null };
  }
}

export interface LoadStorageResult {
  state: StoredApplicationState;
  recoveredFromCorruptedData: boolean;
  storageUnavailable: boolean;
}

/**
 * Loads both draft and submitted application records from localStorage,
 * also reporting whether corrupted browser data had to be reset.
 */
export function loadApplicationStateWithStatus(
  storage: StorageAdapter | null = getBrowserStorage()
): LoadStorageResult {
  if (!storage) {
    return {
      state: { draft: null, submitted: null },
      recoveredFromCorruptedData: false,
      storageUnavailable: true,
    };
  }
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        state: { draft: null, submitted: null },
        recoveredFromCorruptedData: false,
        storageUnavailable: false,
      };
    }

    // Verify JSON parses into a valid object before hydrating
    const parsedCheck = JSON.parse(raw);
    if (!parsedCheck || typeof parsedCheck !== 'object') {
      storage.removeItem(STORAGE_KEY);
      return {
        state: { draft: null, submitted: null },
        recoveredFromCorruptedData: true,
        storageUnavailable: false,
      };
    }

    return {
      state: parseStoredState(raw),
      recoveredFromCorruptedData: false,
      storageUnavailable: false,
    };
  } catch {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore cleanup errors in restricted browser modes
    }
    return {
      state: { draft: null, submitted: null },
      recoveredFromCorruptedData: true,
      storageUnavailable: false,
    };
  }
}

/**
 * Loads both draft and submitted application records from localStorage.
 */
export function loadApplicationState(
  storage: StorageAdapter | null = getBrowserStorage()
): StoredApplicationState {
  return loadApplicationStateWithStatus(storage).state;
}

/**
 * Persists the entire StoredApplicationState safely to localStorage.
 */
export function persistApplicationState(
  state: StoredApplicationState,
  storage: StorageAdapter | null = getBrowserStorage()
): boolean {
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/**
 * Saves an in-progress draft while preserving any already-submitted application.
 */
export function saveDraftState(
  current: StoredApplicationState,
  data: ApplicationFormData,
  currentStep: 1 | 2 | 3,
  storage: StorageAdapter | null = getBrowserStorage()
): StoredApplicationState {
  const nextState: StoredApplicationState = {
    ...current,
    draft: {
      savedAt: new Date().toISOString(),
      currentStep,
      data,
    },
  };
  persistApplicationState(nextState, storage);
  return nextState;
}

/**
 * Saves a submitted (or edited) application and clears the temporary draft.
 */
export function saveSubmittedState(
  submitted: SubmittedApplication,
  storage: StorageAdapter | null = getBrowserStorage()
): StoredApplicationState {
  const nextState: StoredApplicationState = {
    draft: null,
    submitted: {
      ...submitted,
      status: 'Pending',
    },
  };
  persistApplicationState(nextState, storage);
  return nextState;
}

/**
 * Clears all stored draft and submitted application data for a fresh New Application.
 */
export function clearAllApplicationState(
  storage: StorageAdapter | null = getBrowserStorage()
): StoredApplicationState {
  if (storage) {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
  return { draft: null, submitted: null };
}
