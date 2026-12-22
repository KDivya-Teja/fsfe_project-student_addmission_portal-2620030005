import { FaqItem, GalleryPhoto } from '../types/application';

/**
 * Hero and campus photography sourced from Pexels and Wikimedia Commons.
 * Each entry includes descriptive alt text and source attribution.
 */
export const HERO_PHOTO = {
  imageUrl:
    'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=1600',
  imageAlt: 'Classic red-brick university academic hall framed by campus lawns and trees under a clear sky',
  credit: 'Campus Architecture Photograph via Pexels',
};

export const ADMISSIONS_CRITERIA = [
  {
    title: 'Academic Qualification',
    detail:
      'Completion of 10+2 (Intermediate / Higher Secondary) or an equivalent pre-university examination from a recognized board.',
  },
  {
    title: 'Required Subject Group',
    detail:
      'Physics and Mathematics as core subjects, along with Chemistry, Computer Science, or Electronics as a third technical subject.',
  },
  {
    title: 'Minimum Aggregate Score',
    detail:
      'At least 55% aggregate marks in the qualifying intermediate examination to apply for undergraduate engineering admission.',
  },
  {
    title: 'Passing Year Window',
    detail:
      'Candidates who completed or are completing their qualifying board examination between 2020 and 2026 are eligible to submit an application.',
  },
];

export const REQUIRED_DOCUMENTS = [
  {
    name: '10th & 12th Grade Mark Sheets',
    note: 'Original certificates and two self-attested copies for in-person academic verification during campus counseling.',
  },
  {
    name: 'Transfer & Conduct Certificate',
    note: 'Issued by the school or junior college last attended by the applicant.',
  },
  {
    name: 'Government-Issued Photo Identity',
    note: 'Valid student ID, national ID, or passport for identity verification at registration.',
  },
  {
    name: 'Recent Passport-Size Photographs',
    note: 'Four recent color photographs required at the time of final on-campus enrollment.',
  },
  {
    name: 'Printed Application Summary',
    note: 'A printed copy of your submitted application reference generated directly from this portal.',
  },
];

export const ADMISSIONS_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Review Programs & Eligibility',
    description:
      'Compare curriculum focus across CSE, ECE, EEE, and Mechanical Engineering and verify your intermediate subject eligibility.',
  },
  {
    step: '02',
    title: 'Complete the Online Form',
    description:
      'Enter your personal and academic records in the multi-step portal. Save a draft anytime and resume later from this browser.',
  },
  {
    step: '03',
    title: 'Review & Generate Reference',
    description:
      'Check every entered detail carefully on the review step, then submit to generate your unique application reference number.',
  },
  {
    step: '04',
    title: 'Track Status & Print Summary',
    description:
      'Use the Applicant Dashboard to monitor your Pending status, update details if needed, and print a clean summary for records.',
  },
];

export const CAMPUS_GALLERY: GalleryPhoto[] = [
  {
    id: 'quad-walkways',
    title: 'North Quadrangle & Academic Walkways',
    caption:
      'Tree-lined stone pathways connecting the engineering blocks, seminar halls, and student commons across the main quadrangle.',
    location: 'Central Campus',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/e/ed/Tree_and_pathways_and_academic_buildings_at_Cornell_University.jpg',
    imageAlt: 'Tree-lined campus pathways and brick academic buildings on a sunny day',
    credit: 'Wikimedia Commons',
    featured: true,
  },
  {
    id: 'central-library',
    title: 'Founders Reading Room & Library',
    caption:
      'Quiet individual study carrels, engineering reference collections, and open reading tables designed for focused research.',
    location: 'Library Wing',
    imageUrl:
      'https://images.pexels.com/photos/3747511/pexels-photo-3747511.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'University library reading room lined with tall bookshelves and warm study lighting',
    credit: 'Pexels',
  },
  {
    id: 'student-community',
    title: 'Peer Study & Campus Community',
    caption:
      'Undergraduates gathering between classes for group problem-solving sessions, club planning, and interdisciplinary projects.',
    location: 'Student Lawn',
    imageUrl:
      'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'College students walking and conversing together outdoors on a bright university campus',
    credit: 'Pexels',
  },
  {
    id: 'academic-hall',
    title: 'East Academic Hall & Courtyard',
    caption:
      'Sunlit brick academic wing housing undergraduate seminar rooms, faculty offices, and open courtyard study benches.',
    location: 'East Wing',
    imageUrl:
      'https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Sunlit university academic building facade and landscaped campus grounds',
    credit: 'Pexels',
  },
  {
    id: 'collaborative-study',
    title: 'Project Commons & Library Study',
    caption:
      'Collaborative tables where first-year and senior engineering cohorts prepare lab reports, code reviews, and presentations.',
    location: 'Learning Commons',
    imageUrl:
      'https://images.pexels.com/photos/159775/library-la-trobe-study-students-159775.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Students studying together with notebooks and laptops inside a bright university library',
    credit: 'Pexels',
  },
  {
    id: 'robotics-workshop',
    title: 'Applied Design & Prototyping Lab',
    caption:
      'Shared maker benches supporting student robotics builds, circuit prototyping, and mechanical assembly projects.',
    location: 'Engineering Workshop',
    imageUrl:
      'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Students and engineers working together with technical equipment inside a modern engineering lab',
    credit: 'Pexels',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-storage',
    question: 'Where is my application data saved when I submit or save a draft?',
    answer:
      'This website is a frontend academic demonstration. Your draft and submitted application details are saved locally in your current web browser using localStorage. No personal information is transmitted to an external server or university admissions database.',
  },
  {
    id: 'faq-documents',
    question: 'Do I need to upload scanned documents or pay an application fee here?',
    answer:
      'No. This portal does not collect payments or require online document uploads. The admissions section lists the original documents typically checked during in-person campus verification so applicants know how to prepare.',
  },
  {
    id: 'faq-resume',
    question: 'Can I save a partial application and finish it after refreshing the page?',
    answer:
      'Yes. Click "Save Draft" on any step of the application form. Your progress and current step are saved in localStorage, allowing you to refresh or revisit the page in the same browser and continue where you left off.',
  },
  {
    id: 'faq-edit',
    question: 'What if I notice a mistake after submitting my application?',
    answer:
      'Open the Applicant Dashboard and select "Edit Application." You can update any personal or academic field and save your revised submission while preserving your assigned application reference number and Pending status.',
  },
  {
    id: 'faq-status',
    question: 'Why does my submitted application status stay as Pending?',
    answer:
      'Because this is a browser-only frontend demonstration without a backend admissions committee, all submitted applications remain honestly marked as Pending rather than simulating an automated approval or admission offer.',
  },
  {
    id: 'faq-print',
    question: 'How do I save or print a clean copy of my submitted application?',
    answer:
      'From either the Confirmation screen or the Applicant Dashboard, click "Print Application." A dedicated print stylesheet hides navigation menus and buttons to produce a clean, structured application summary suitable for printing or saving as a PDF.',
  },
];
