import { ArrowUpRight, Award } from 'lucide-react';
import { certificatesData } from '../../data/experience';
import { isPlaceholderValue } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

interface CertificatesProps {
  onPlaceholderLink: (message: string) => void;
}

export function Certificates({ onPlaceholderLink }: CertificatesProps) {
  const handleCredentialClick = (title: string, url: string) => {
    if (isPlaceholderValue(url)) {
      onPlaceholderLink(
        `Credential URL for "${title}" is a placeholder. Update credentialUrl in src/data/experience.ts.`,
      );
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="certificates"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          number="05"
          label="Credentials"
          title="Certificates & Learning"
          description="Structured coursework and verified credentials. Placeholder entries below are ready to update from src/data/experience.ts."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificatesData.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {cert.date}
                    </span>
                    <Award
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {cert.provider}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cert.focus}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleCredentialClick(cert.title, cert.credentialUrl)
                    }
                    data-cursor="interactive"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] cursor-pointer"
                  >
                    <span className="link-underline">View Credential</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
