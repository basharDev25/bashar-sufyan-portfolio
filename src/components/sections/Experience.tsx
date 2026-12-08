import { GraduationCap } from 'lucide-react';
import { educationData, experienceTimeline } from '../../data/experience';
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
          label="Journey"
          title="Experience & Education"
          description="Applied engineering milestones, independent project execution, and academic foundations."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Timeline Column */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-[var(--border-subtle)]">
              {experienceTimeline.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <li className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-0 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                    </span>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="font-mono text-[var(--accent-primary)]">
                        {item.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.type}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {item.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Structured Education Column */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Academic Background</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                    Education
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-6 space-y-6">
                {educationData.map((edu) => (
                  <dl key={edu.id} className="space-y-4">
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">University</dt>
                      <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                        {edu.university}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Degree</dt>
                      <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                        {edu.degree}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Field</dt>
                      <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                        {edu.field}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Year</dt>
                      <dd className="mt-1 font-mono text-sm text-[var(--text-primary)] tabular-nums">
                        {edu.year}
                      </dd>
                    </div>
                    <div className="border-t border-[var(--border-subtle)] pt-4">
                      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                        {edu.notes}
                      </p>
                    </div>
                  </dl>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
