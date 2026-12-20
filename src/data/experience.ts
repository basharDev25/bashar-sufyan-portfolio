import type { CertificateItem, EducationItem, ExperienceItem } from '../types/portfolio';

/** No employment history has been provided for publication. */
export const experienceTimeline: ExperienceItem[] = [];

export const educationData: EducationItem[] = [
  {
    id: 'taiz-university-it',
    university: 'Taiz University',
    degree: 'Information Technology Student',
    field: 'Information Technology',
    year: 'In progress',
    notes: 'Currently studying Information Technology at Taiz University.',
  },
];

/** Titles were supplied by the owner; issuer, date, and credential URLs were not provided. */
export const certificatesData: CertificateItem[] = [
  {
    id: 'icdl',
    title: 'International Computer Driving License (ICDL)',
    provider: '',
    date: '',
    credentialUrl: '',
    focus: '',
  },
  {
    id: 'office-administration',
    title: 'Office Administration & Secretarial Studies',
    provider: '',
    date: '',
    credentialUrl: '',
    focus: '',
  },
  {
    id: 'networking-fundamentals',
    title: 'Networking Fundamentals',
    provider: '',
    date: '',
    credentialUrl: '',
    focus: '',
  },
];
