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
          {/* Identity Visual Column */}
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:mx-0">
              <ProfileVisual
                src={siteConfig.profileImage}
                alt={`Portrait of ${siteConfig.fullName}`}
                fullName={siteConfig.fullName}
                role={siteConfig.roleLine}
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
                <dt className="text-xs text-[var(--text-muted)]">Current Role</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.roleLine}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">University</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  Taiz University
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Areas of Interest</dt>
                <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  Software, web, data, AI, IoT, and networking
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
