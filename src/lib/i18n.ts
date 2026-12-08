import type { Locale, TextDirection } from '../types/portfolio';

export const DEFAULT_LOCALE: Locale = 'en';

export function getDirection(locale: Locale): TextDirection {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    cta: string;
  };
  sections: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    education: string;
    certificates: string;
    contact: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      cta: "Let's Talk",
    },
    sections: {
      about: 'About Me',
      skills: 'Skills & Technologies',
      projects: 'Selected Projects',
      experience: 'Experience & Journey',
      education: 'Education',
      certificates: 'Certificates & Learning',
      contact: "Let's Build Something Great",
    },
  },
  // Ready for future Arabic localization & RTL support without restructuring components
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'نبذة عني',
      skills: 'المهارات',
      projects: 'المشاريع',
      experience: 'الخبرات',
      contact: 'تواصل معي',
      cta: 'لنتحدث',
    },
    sections: {
      about: 'نبذة عني',
      skills: 'المهارات والتقنيات',
      projects: 'مشاريع مختارة',
      experience: 'المسيرة والخبرات',
      education: 'التعليم',
      certificates: 'الشهادات والتعلم',
      contact: 'لنبنِ شيئًا مميزًا',
    },
  },
};
