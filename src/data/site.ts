import type { SiteConfig } from '../types/portfolio';

/**
 * Central site configuration.
 * Update placeholder values (YOUR_EMAIL, YOUR_GITHUB_URL, YOUR_LINKEDIN_URL, YOUR_RESUME_URL)
 * with your verified personal links before deployment.
 */
export const siteConfig: SiteConfig = {
  fullName: 'Bashar Ahmed Mohammed Sufyan',
  arabicName: 'بشار أحمد محمد سفيان',
  visualName: 'BASHAR SUFYAN',
  brandMark: 'BASHAR',
  roleLine: 'Software Developer · Web Developer · IT Enthusiast',
  eyebrow: 'Software Developer / Web Developer',
  heroHeadline: 'I build digital experiences that turn ideas into reality.',
  heroTagline: 'Building digital experiences where technology meets design.',
  heroDescription:
    'Focused on building reliable web applications and practical software systems—combining clean engineering architecture, responsive performance, and intentional interface design.',
  aboutHeading: 'Engineering practical software with visual precision.',
  aboutParagraphs: [
    'I am Bashar Ahmed Mohammed Sufyan, a software and web developer focused on creating practical digital solutions and modern user experiences.',
    'My work spans full-stack web applications, AI-assisted study tools, IoT telemetry dashboards, and desktop or signal-processing software—bringing together code quality, visual clarity, and everyday usability.',
  ],
  profileImage: '/assets/aistudio/file_000000007ca4820bba89f1a56b961884_2_006f8e9b.jpg',
  heroVisualImage: '/src/assets/images/hero_architecture_1796739441031.jpg',
  location: 'YOUR_LOCATION',
  availabilityNote: 'Open to software engineering internships, collaborations, and select web projects.',
  resumeUrl: 'YOUR_RESUME_URL',
  email: 'YOUR_EMAIL',
  github: 'YOUR_GITHUB_URL',
  linkedin: 'YOUR_LINKEDIN_URL',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'YOUR_GITHUB_URL',
      handle: 'YOUR_GITHUB_URL',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'YOUR_LINKEDIN_URL',
      handle: 'YOUR_LINKEDIN_URL',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'YOUR_EMAIL',
      handle: 'YOUR_EMAIL',
    },
  ],
  // Easily editable statistics rendered in the About section
  stats: [
    {
      id: 'projects',
      label: 'Projects Built',
      value: '06+',
      detail: 'Web, IoT, Desktop & DSP systems',
    },
    {
      id: 'technologies',
      label: 'Technologies',
      value: '15+',
      detail: 'Frontend, Backend, DB & Tooling',
    },
    {
      id: 'learning',
      label: 'Years Learning',
      value: '03+',
      detail: 'Continuous software & IT study',
    },
    {
      id: 'focus',
      label: 'Primary Focus',
      value: 'Web & Software',
      detail: 'Architecture & interface craft',
    },
  ],
  seo: {
    title: 'Bashar Sufyan — Software Developer',
    description:
      'Personal portfolio of Bashar Sufyan, a software and web developer focused on building modern digital experiences.',
    canonicalUrl: 'https://YOUR_DOMAIN_URL/',
  },
};

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || trimmed.startsWith('YOUR_') || trimmed === '#';
}
