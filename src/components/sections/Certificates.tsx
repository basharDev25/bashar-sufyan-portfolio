import { Award } from 'lucide-react';
import { certificatesData } from '../../data/experience';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Certificates() {
  return (
    <section
      id="certificates"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          number="05"
          label="Training"
          title="Certificates & Training"
          description="Selected training and certifications in digital skills, office administration, and networking."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificatesData.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.05}>
              <article className="flex h-full min-h-40 items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-150 hover:border-[var(--border-strong)]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="pt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
