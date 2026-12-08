import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { projectsData } from '../../data/projects';
import { isPlaceholderValue } from '../../data/site';
import type { ProjectItem } from '../../types/portfolio';
import { CINEMATIC_EASE, fadeUp } from '../../lib/motion';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ProjectVisual } from '../ui/ProjectVisual';

interface ProjectDetailProps {
  project: ProjectItem;
  onBack: () => void;
  onOpenProject: (slug: string) => void;
  onPlaceholderLink: (label: string, configLocation: string) => void;
}

export function ProjectDetail({
  project,
  onBack,
  onOpenProject,
  onPlaceholderLink,
}: ProjectDetailProps) {
  const shouldReduceMotion = useReducedMotion();
  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : undefined;

  const handleExternalClick = (
    url: string,
    label: string,
    field: string,
  ) => {
    if (isPlaceholderValue(url)) {
      onPlaceholderLink(
        `${label} URL is currently set to "${url}". Update "${field}" for "${project.title}" in src/data/projects.ts.`,
        'src/data/projects.ts',
      );
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.article
      variants={shouldReduceMotion ? undefined : fadeUp}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      animate={shouldReduceMotion ? undefined : 'visible'}
      transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
      className="py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <button
          type="button"
          onClick={onBack}
          data-cursor="interactive"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </button>

        {/* Project Header */}
        <header className="mt-8 border-b border-[var(--border-subtle)] pb-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)]">
            <span className="font-mono text-[var(--accent-primary)]">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-[var(--text-secondary)]">
            {project.subtitle}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.overview}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button
              variant="primary"
              onClick={() =>
                handleExternalClick(project.github, 'GitHub Repository', 'github')
              }
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                handleExternalClick(project.demo, 'Live Demo', 'demo')
              }
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </Button>
          </div>
        </header>

        {/* Primary Visual Container */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="aspect-[16/9] w-full max-h-[520px]">
            <ProjectVisual project={project} className="h-full w-full" />
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section aria-labelledby="problem-heading">
              <h2
                id="problem-heading"
                className="font-display text-xl font-semibold text-[var(--text-primary)]"
              >
                Problem Context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.problem}
              </p>
            </section>

            <section aria-labelledby="solution-heading">
              <h2
                id="solution-heading"
                className="font-display text-xl font-semibold text-[var(--text-primary)]"
              >
                Engineering Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.solution}
              </p>
            </section>

            <section aria-labelledby="features-heading">
              <h2
                id="features-heading"
                className="font-display text-xl font-semibold text-[var(--text-primary)]"
              >
                Key Capabilities
              </h2>
              <ul className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {project.features.map((feature, index) => (
                  <li
                    key={feature}
                    className="flex items-baseline gap-4 py-3.5 text-sm text-[var(--text-secondary)] sm:text-base"
                  >
                    <span className="font-mono text-xs text-[var(--accent-primary)] tabular-nums">
                      0{index + 1}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <section aria-labelledby="challenges-heading">
                <h2
                  id="challenges-heading"
                  className="font-display text-lg font-semibold text-[var(--text-primary)]"
                >
                  Technical Challenges
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.challenges}
                </p>
              </section>

              <section aria-labelledby="outcome-heading">
                <h2
                  id="outcome-heading"
                  className="font-display text-lg font-semibold text-[var(--text-primary)]"
                >
                  Outcome
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.outcome}
                </p>
              </section>
            </div>
          </div>

          {/* Sidebar Metadata */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Technical Stack
              </h2>
              <ul className="mt-4 divide-y divide-[var(--border-subtle)]">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="py-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
                Screenshot &amp; gallery assets can be expanded inside{' '}
                <code className="font-mono text-[var(--text-secondary)]">
                  src/data/projects.ts
                </code>
                .
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / Next Project Switcher */}
        <nav
          aria-label="Adjacent projects"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <button
              type="button"
              onClick={() => onOpenProject(prevProject.slug)}
              data-cursor="interactive"
              className="flex flex-col items-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-left transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous Project
              </span>
              <span className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                {prevProject.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextProject ? (
            <button
              type="button"
              onClick={() => onOpenProject(nextProject.slug)}
              data-cursor="interactive"
              className="flex flex-col items-end rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-right transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                {nextProject.title}
              </span>
            </button>
          ) : null}
        </nav>
      </Container>
    </motion.article>
  );
}
