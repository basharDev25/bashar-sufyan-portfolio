import { Moon, Sun } from 'lucide-react';
import { isPlaceholderValue, siteConfig } from '../../data/site';
import { Container } from '../ui/Container';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  onPlaceholderLink: (message: string) => void;
}

const footerNav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({
  theme,
  onToggleTheme,
  onNavigateSection,
  onPlaceholderLink,
}: FooterProps) {
  const handleSocialClick = (label: string, href: string, isEmail = false) => {
    if (isPlaceholderValue(href)) {
      onPlaceholderLink(
        `${label} URL is currently set to "${href}". Update it in src/data/site.ts.`,
      );
      return;
    }
    if (isEmail) {
      window.location.href = `mailto:${href}`;
      return;
    }
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] py-12 sm:py-14">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-bold tracking-[0.12em] text-[var(--text-primary)]">
              {siteConfig.visualName}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Software Developer · Web Developer
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                className="link-underline text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            {siteConfig.socials.map((social) => (
              <button
                key={social.id}
                type="button"
                onClick={() =>
                  handleSocialClick(
                    social.label,
                    social.href,
                    social.id === 'email',
                  )
                }
                className="link-underline text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              >
                {social.label}
              </button>
            ))}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              data-cursor="interactive"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© 2026 Bashar Sufyan. All rights reserved.</p>
          <p>{siteConfig.fullName}</p>
        </div>
      </Container>
    </footer>
  );
}
