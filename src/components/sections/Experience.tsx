import { GraduationCap } from 'lucide-react';
import { educationData } from '../../data/experience';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          number="04"
          label="Education"
          title="Education"
          description="Current studies in Information Technology at Taiz University."
        />

        <div className="mt-12 max-w-2xl">
          {educationData.map((edu) => (
            <Reveal key={edu.id}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">University</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {edu.university}
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Program</dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      {edu.field}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">Status</dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      {edu.year}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
