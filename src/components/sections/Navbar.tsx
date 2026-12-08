import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../../data/site';
import { dictionaries } from '../../lib/i18n';
import { CINEMATIC_EASE } from '../../lib/motion';
import { Container } from '../ui/Container';

interface NavbarProps {
  activeSection: string;
  isDetailView: boolean;
  onNavigateSection: (sectionId: string) => void;
}

const navItems = [
  { id: 'home', label: dictionaries.en.nav.home },
  { id: 'about', label: dictionaries.en.nav.about },
  { id: 'skills', label: dictionaries.en.nav.skills },
  { id: 'projects', label: dictionaries.en.nav.projects },
  { id: 'experience', label: dictionaries.en.nav.experience },
  { id: 'contact', label: dictionaries.en.nav.contact },
];

export function Navbar({ activeSection, isDetailView, onNavigateSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-16 transition-[background-color,border-color,backdrop-filter] duration-200 ${
          scrolled || isDetailView
            ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/82 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <Container className="flex h-full items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            data-cursor="interactive"
            className="font-display text-base font-bold tracking-[0.14em] text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            {siteConfig.brandMark}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) => {
              const isActive = !isDetailView && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  data-cursor="interactive"
                  className={`link-underline text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              data-cursor="interactive"
              className="hidden h-9 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0 md:inline-flex cursor-pointer"
            >
              {dictionaries.en.nav.cta}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg-canvas)] px-6 py-5 md:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <span className="font-display text-base font-bold tracking-[0.14em] text-[var(--text-primary)]">
                {siteConfig.brandMark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto flex flex-col gap-5">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3, ease: CINEMATIC_EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="flex items-baseline gap-4 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
                >
                  <span className="font-mono text-sm text-[var(--accent-primary)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 text-sm font-medium text-white"
              >
                {dictionaries.en.nav.cta}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
