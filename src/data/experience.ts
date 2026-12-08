import type { CertificateItem, EducationItem, ExperienceItem } from '../types/portfolio';

/**
 * Experience, Education, and Certificates data.
 * Items marked with placeholders can be updated directly in this file
 * without modifying any UI components.
 */
export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'independent-engineering',
    period: 'Ongoing',
    type: 'Projects',
    title: 'Full-Stack Web & Software Project Building',
    organization: 'Independent Portfolio & Applied Engineering',
    summary:
      'Designing and implementing web platforms, desktop management tools, and IoT monitoring dashboards from architecture through interface delivery.',
    highlights: [
      'Built HYDRO SMART with ESP32 telemetry and web dashboard monitoring',
      'Engineered SlideMind combining PDF processing with Gemini API workflows',
      'Developed C# Windows Forms applications backed by relational databases',
    ],
  },
  {
    id: 'academic-foundation',
    period: 'Academic Track',
    type: 'Education',
    title: 'Software, Engineering & Signal Processing Coursework',
    organization: 'YOUR_UNIVERSITY_NAME',
    summary:
      'Applying core computer science, networking, database modeling, and digital signal processing concepts to practical engineering deliverables.',
    highlights: [
      'Comparative FIR & IIR digital filter analysis using Python, NumPy, and SciPy',
      'Relational database design with MySQL and SQL Server',
      'Collaborative academic platform concepts (SAHIM & EngiConnect)',
    ],
    isPlaceholder: true,
  },
  {
    id: 'workshops-development',
    period: 'Continuous',
    type: 'Workshops',
    title: 'Technical Workshops & Self-Directed Development',
    organization: 'Community & Online Engineering Programs',
    summary:
      'Continuous exploration of modern TypeScript architectures, UI/UX craft, version control discipline, and applied AI tooling.',
    highlights: [
      'Modern React, Next.js, and Tailwind CSS design systems',
      'API integration, authentication flows, and clean Git workflows',
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'primary-degree',
    university: 'YOUR_UNIVERSITY_NAME',
    degree: 'YOUR_DEGREE_TITLE (e.g., Bachelor of Science)',
    field: 'YOUR_FIELD_OF_STUDY (e.g., Software Engineering / IT)',
    year: 'YOUR_STUDY_YEARS (e.g., 2022 – 2026)',
    notes:
      'Update this entry in src/data/experience.ts with your exact university name, degree title, specialization, and graduation year.',
    isPlaceholder: true,
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-web-dev',
    title: 'YOUR_CERTIFICATE_NAME_01',
    provider: 'YOUR_PROVIDER_NAME (e.g., Coursera / Udemy / University)',
    date: 'YOUR_COMPLETION_DATE',
    credentialUrl: 'YOUR_CREDENTIAL_URL',
    focus: 'Modern Web Development & Frontend Architecture',
    isPlaceholder: true,
  },
  {
    id: 'cert-backend-db',
    title: 'YOUR_CERTIFICATE_NAME_02',
    provider: 'YOUR_PROVIDER_NAME',
    date: 'YOUR_COMPLETION_DATE',
    credentialUrl: 'YOUR_CREDENTIAL_URL',
    focus: 'Backend APIs, Databases & Authentication',
    isPlaceholder: true,
  },
  {
    id: 'cert-ai-python',
    title: 'YOUR_CERTIFICATE_NAME_03',
    provider: 'YOUR_PROVIDER_NAME',
    date: 'YOUR_COMPLETION_DATE',
    credentialUrl: 'YOUR_CREDENTIAL_URL',
    focus: 'Python, Signal Processing & Applied AI',
    isPlaceholder: true,
  },
];
