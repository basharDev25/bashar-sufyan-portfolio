import type { SiteConfig } from '../types/portfolio';

/** Central public-site configuration. Only owner-provided facts and real links belong here. */
export const siteConfig: SiteConfig = {
  fullName: 'Bashar Sufyan',
  arabicName: 'بشار السفياني',
  visualName: 'BASHAR SUFYAN',
  brandMark: 'BASHAR',
  roleLine: 'Information Technology Student',
  eyebrow: 'Information Technology Student · Taiz University',
  heroHeadline: 'Learning to build useful software and web experiences.',
  heroTagline: 'Learning by building practical digital projects.',
  heroDescription:
    'I am an Information Technology student at Taiz University interested in software and web development, data analysis, and applied artificial intelligence.',
  aboutHeading: 'Software, web development, data, and technology.',
  aboutParagraphs: [
    'I am an Information Technology student at Taiz University with interests in software development, web applications, and data analysis.',
    'I also explore artificial intelligence, the Internet of Things (IoT), networking, and technical support. This portfolio currently features a public PDF study-assistant prototype.',
  ],
  profileImage: '',
  heroVisualImage: '/images/hero-architecture.jpg',
  location: '',
  availabilityNote: '',
  resumeUrl: '',
  email: '',
  github: 'https://github.com/basharDev25',
  linkedin: '',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/basharDev25',
      handle: '@basharDev25',
    },
  ],
  stats: [],
  seo: {
    title: 'Bashar Sufyan — Information Technology Student',
    description:
      'Portfolio of Bashar Sufyan, an Information Technology student at Taiz University interested in software and web development, data analysis, and AI.',
    canonicalUrl: '',
  },
};

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || trimmed.startsWith('YOUR_') || trimmed === '#';
}
