import { ArrowUpRight, Github } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              number="06"
              label="Contact"
              title="Find me on GitHub"
              description="For project details or questions, visit my public GitHub profile."
            />
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="flex h-full min-h-48 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <div>
                <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  GitHub
                </p>
                <p className="mt-2 break-all font-mono text-sm text-[var(--text-secondary)]">
                  {siteConfig.github}
                </p>
              </div>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Open GitHub profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
