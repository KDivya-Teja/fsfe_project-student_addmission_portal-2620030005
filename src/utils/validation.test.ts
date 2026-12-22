import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createEmptyApplicationForm,
  formatBirthDate,
  generateApplicationReference,
  hasAnyFormContent,
  hasValidationErrors,
  sanitizeApplicationForm,
  validateAcademicDetails,
  validatePersonalDetails,
} from './validation';
import {
  clearAllApplicationState,
  loadApplicationState,
  loadApplicationStateWithStatus,
  parseStoredState,
  saveDraftState,
  saveSubmittedState,
  StorageAdapter,
  STORAGE_KEY,
} from './storage';
import { AcademicDetails, PersonalDetails } from '../types/application';

function createMemoryStorage(): StorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

const VALID_PERSONAL: PersonalDetails = {
  fullName: 'Aarav Kulkarni',
  email: 'aarav.kulkarni@example.com',
  phone: '9876543210',
  gender: 'Male',
  dateOfBirth: '2008-05-14',
  address: '42 Maplewood Avenue, Brookhaven, NB 40218',
};

const VALID_ACADEMIC: AcademicDetails = {
  schoolName: 'Brookhaven Senior Secondary School',
  qualifyingBoard: 'CBSE (Central Board of Secondary Education)',
  passingYear: '2026',
  intermediatePercentage: '91.4',
  preferredBranch: 'Computer Science & Engineering (CSE)',
};

test('validatePersonalDetails accepts complete valid details', () => {
  const errors = validatePersonalDetails(VALID_PERSONAL, new Date('2026-12-21T00:00:00Z'));
  assert.equal(hasValidationErrors(errors), false);
});

test('validatePersonalDetails rejects empty fields, non-10-digit phone, and future DOB', () => {
  const emptyErrors = validatePersonalDetails(
    createEmptyApplicationForm().personal,
    new Date('2026-12-21T00:00:00Z')
  );
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.gender);
  assert.ok(emptyErrors.dateOfBirth);
  assert.ok(emptyErrors.address);

  const badPhone = validatePersonalDetails(
    { ...VALID_PERSONAL, phone: '98765-4321' },
    new Date('2026-12-21T00:00:00Z')
  );
  assert.ok(badPhone.phone);

  const futureDob = validatePersonalDetails(
    { ...VALID_PERSONAL, dateOfBirth: '2029-01-01' },
    new Date('2026-12-21T00:00:00Z')
  );
  assert.ok(futureDob.dateOfBirth);
});

test('validateAcademicDetails accepts valid academic details and rejects out-of-range percentage or year', () => {
  assert.equal(hasValidationErrors(validateAcademicDetails(VALID_ACADEMIC)), false);

  const lowPct = validateAcademicDetails({
    ...VALID_ACADEMIC,
    intermediatePercentage: '48',
  });
  assert.ok(lowPct.intermediatePercentage);

  const highPct = validateAcademicDetails({
    ...VALID_ACADEMIC,
    intermediatePercentage: '104.5',
  });
  assert.ok(highPct.intermediatePercentage);

  const invalidYear = validateAcademicDetails({
    ...VALID_ACADEMIC,
    passingYear: '2015',
  });
  assert.ok(invalidYear.passingYear);
});

test('generateApplicationReference produces NBU-2026 prefix with 6 alphanumeric characters', () => {
  const ref = generateApplicationReference(() => 0.5);
  assert.match(ref, /^NBU-2026-[A-Z2-9]{6}$/);
});

test('sanitizeApplicationForm trims whitespace and formatBirthDate formats without timezone drift', () => {
  const dirty = {
    personal: { ...VALID_PERSONAL, fullName: '  Aarav Kulkarni  ', email: ' aarav@example.com ' },
    academic: { ...VALID_ACADEMIC, schoolName: '  Brookhaven High  ' },
  };
  const clean = sanitizeApplicationForm(dirty);
  assert.equal(clean.personal.fullName, 'Aarav Kulkarni');
  assert.equal(clean.personal.email, 'aarav@example.com');
  assert.equal(clean.academic.schoolName, 'Brookhaven High');
  assert.equal(formatBirthDate('2008-05-14'), 'May 14, 2008');
  assert.equal(hasAnyFormContent(createEmptyApplicationForm()), false);
  assert.equal(hasAnyFormContent(clean), true);
});

test('storage helpers save drafts, submit applications with Pending status, handle corrupted JSON, and clear cleanly', () => {
  const storage = createMemoryStorage();

  // Corrupted JSON falls back cleanly
  assert.deepEqual(parseStoredState('{bad-json'), { draft: null, submitted: null });

  const initial = loadApplicationState(storage);
  assert.equal(initial.draft, null);
  assert.equal(initial.submitted, null);

  // Save draft and reload
  const withDraft = saveDraftState(
    initial,
    { personal: VALID_PERSONAL, academic: createEmptyApplicationForm().academic },
    2,
    storage
  );
  assert.equal(withDraft.draft?.currentStep, 2);

  const reloadedDraft = loadApplicationState(storage);
  assert.equal(reloadedDraft.draft?.data.personal.fullName, 'Aarav Kulkarni');
  assert.equal(reloadedDraft.draft?.currentStep, 2);

  // Submit clears draft and persists Pending application
  saveSubmittedState(
    {
      referenceId: 'NBU-2026-TEST99',
      status: 'Pending',
      submittedAt: '2026-12-21T10:00:00.000Z',
      updatedAt: '2026-12-21T10:00:00.000Z',
      data: { personal: VALID_PERSONAL, academic: VALID_ACADEMIC },
    },
    storage
  );

  const reloadedSubmitted = loadApplicationState(storage);
  assert.equal(reloadedSubmitted.draft, null);
  assert.equal(reloadedSubmitted.submitted?.referenceId, 'NBU-2026-TEST99');
  assert.equal(reloadedSubmitted.submitted?.status, 'Pending');

  // Clear resets everything
  clearAllApplicationState(storage);
  assert.deepEqual(loadApplicationState(storage), { draft: null, submitted: null });
});

test('loadApplicationStateWithStatus recovers cleanly from corrupted localStorage', () => {
  const storage = createMemoryStorage();
  storage.setItem(STORAGE_KEY, '{corrupted-json');

  const result = loadApplicationStateWithStatus(storage);
  assert.equal(result.recoveredFromCorruptedData, true);
  assert.equal(result.storageUnavailable, false);
  assert.deepEqual(result.state, { draft: null, submitted: null });
  assert.equal(storage.getItem(STORAGE_KEY), null);
});
