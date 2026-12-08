import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { ProfileVisual } from '../ui/ProjectVisual';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          number="01"
          label="About"
          title="About Me"
          description={siteConfig.aboutHeading}
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait / Architectural Placeholder Column */}
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:mx-0">
              <ProfileVisual
                src={siteConfig.profileImage}
                alt={`Portrait of ${siteConfig.fullName}`}
                fullName={siteConfig.fullName}
              />
            </div>
          </Reveal>

          {/* Narrative & Structured Metadata Column */}
          <Reveal delay={0.08} className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {siteConfig.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Full Name</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Core Discipline</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.roleLine}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Location</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Collaboration</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  Universities · Teams · Select Clients
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Full-Width Editable Statistics Row */}
        <Reveal delay={0.12} className="mt-14">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--border-subtle)] lg:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-7"
              >
                <p className="text-xs text-[var(--text-muted)]">{stat.label}</p>
                <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
