export type Locale = 'en' | 'ar';
export type TextDirection = 'ltr' | 'rtl';

export interface StatItem {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  handle: string;
}

export interface SiteConfig {
  fullName: string;
  arabicName: string;
  visualName: string;
  brandMark: string;
  roleLine: string;
  eyebrow: string;
  heroHeadline: string;
  heroTagline: string;
  heroDescription: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  profileImage: string;
  heroVisualImage: string;
  location: string;
  availabilityNote: string;
  resumeUrl: string;
  email: string;
  github: string;
  linkedin: string;
  socials: SocialLinkItem[];
  stats: StatItem[];
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
  };
}

export type ProjectCategory =
  | 'All'
  | 'Web & AI'
  | 'IoT & Systems'
  | 'Desktop & Engineering';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: Exclude<ProjectCategory, 'All'>;
  year: string;
  featured?: boolean;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string;
  outcome: string;
  technologies: string[];
  image?: string;
  visualType: 'image' | 'svg-blueprint' | 'svg-dsp';
  github: string;
  demo: string;
}

export type SkillIconName =
  | 'layout'
  | 'server'
  | 'database'
  | 'terminal'
  | 'wrench'
  | 'cpu';

export interface SkillItem {
  name: string;
  description: string;
  focus: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillIconName;
  span?: 'wide' | 'normal';
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  type: 'Projects' | 'Education' | 'Workshops' | 'Development';
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  university: string;
  degree: string;
  field: string;
  year: string;
  notes: string;
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  provider: string;
  date: string;
  credentialUrl: string;
  focus: string;
  isPlaceholder?: boolean;
}
