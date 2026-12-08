/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { getProjectBySlug } from './data/projects';
import { isPlaceholderValue, siteConfig } from './data/site';
import { DEFAULT_LOCALE, getDirection } from './lib/i18n';
import { About } from './components/sections/About';
import { Certificates } from './components/sections/Certificates';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { Navbar } from './components/sections/Navbar';
import { ProjectDetail } from './components/sections/ProjectDetail';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { BackgroundSystem } from './components/ui/BackgroundSystem';
import { CustomCursor } from './components/ui/CustomCursor';
import { CvModal } from './components/ui/CvModal';
import { ToastNotice } from './components/ui/ToastNotice';

function parseProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? parseProjectSlugFromPath(window.location.pathname)
      : null,
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;
  const direction = getDirection(DEFAULT_LOCALE);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setActiveSlug(parseProjectSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title for project detail pages
  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} — ${siteConfig.seo.title}`;
    } else {
      document.title = siteConfig.seo.title;
    }
  }, [selectedProject]);

  // Track active section in main view via IntersectionObserver
  useEffect(() => {
    if (selectedProject) return;

    const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedProject]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      const root = document.documentElement;
      if (next === 'dark') {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      try {
        localStorage.setItem('bashar-portfolio-theme', next);
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  }, []);

  const handleOpenProject = useCallback((slug: string) => {
    const targetPath = `/projects/${encodeURIComponent(slug)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ slug }, '', targetPath);
    }
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (activeSlug) {
        window.history.pushState({}, '', '/');
        setActiveSlug(null);
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        });
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    },
    [activeSlug],
  );

  const handleDownloadCv = useCallback(() => {
    if (!isPlaceholderValue(siteConfig.resumeUrl)) {
      window.open(siteConfig.resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setCvModalOpen(true);
  }, []);

  const handlePlaceholderLink = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={direction}
        className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <BackgroundSystem />
        <CustomCursor />

        <Navbar
          activeSection={activeSection}
          isDetailView={Boolean(selectedProject)}
          onNavigateSection={handleNavigateSection}
        />

        <main id="main-content">
          {selectedProject ? (
            <ProjectDetail
              project={selectedProject}
              onBack={() => handleNavigateSection('projects')}
              onOpenProject={handleOpenProject}
              onPlaceholderLink={(msg) => handlePlaceholderLink(msg)}
            />
          ) : (
            <>
              <Hero
                onViewProjects={() => handleNavigateSection('projects')}
                onDownloadCv={handleDownloadCv}
                onConnect={() => handleNavigateSection('contact')}
              />
              <About />
              <Skills />
              <Projects onOpenProject={handleOpenProject} />
              <Experience />
              <Certificates onPlaceholderLink={handlePlaceholderLink} />
              <Contact onPlaceholderLink={handlePlaceholderLink} />
            </>
          )}
        </main>

        <Footer
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigateSection={handleNavigateSection}
          onPlaceholderLink={handlePlaceholderLink}
        />

        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
        <ToastNotice
          message={toastMessage}
          onDismiss={() => setToastMessage(null)}
        />
      </div>
    </MotionConfig>
  );
}
