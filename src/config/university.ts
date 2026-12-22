/**
 * Central University Configuration
 * Change UNIVERSITY_NAME or contact details here to rebrand the entire site.
 */
export const UNIVERSITY_CONFIG = {
  name: 'Northbridge University',
  shortCode: 'NBU',
  schoolName: 'School of Engineering & Applied Sciences',
  admissionsCycle: '2026–2027 Undergraduate Intake',
  academicYear: '2026',
  referencePrefix: 'NBU-2026',
  // Clearly fictional contact information for demonstration purposes
  contact: {
    admissionsEmail: 'admissions@northbridge-demo.example',
    phone: '+1 (555) 014-8920',
    officeHours: 'Monday to Friday, 9:00 AM – 5:00 PM',
    addressLine1: '1400 Northbridge Crescent, Academic Hall',
    addressLine2: 'Brookhaven, NB 40218 (Fictional Campus Address)',
  },
  demoDisclaimer:
    'Frontend academic project demonstration. Application data is stored only in this browser using localStorage and is never transmitted to a server.',
} as const;
