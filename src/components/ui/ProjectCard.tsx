import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { CINEMATIC_EASE, fadeUp } from '../../lib/motion';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenProject: (slug: string) => void;
  featuredLayout?: boolean;
}

export function ProjectCard({
  project,
  onOpenProject,
  featuredLayout = false,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  if (featuredLayout) {
    return (
      <motion.article
        variants={shouldReduceMotion ? undefined : fadeUp}
        initial={shouldReduceMotion ? undefined : 'hidden'}
        whileInView={shouldReduceMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.12 }}
        className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
            <ProjectVisual project={project} className="h-full w-full" />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-mono text-[var(--accent-primary)]">Featured Project</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {project.technologies.join(' · ')}
              </p>

              <button
                type="button"
                onClick={() => onOpenProject(project.slug)}
                data-cursor="interactive"
                className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] cursor-pointer"
              >
                <span className="link-underline">View Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={shouldReduceMotion ? undefined : fadeUp}
      initial={shouldReduceMotion ? undefined : 'hidden'}
      whileInView={shouldReduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
    >
      <button
        type="button"
        onClick={() => onOpenProject(project.slug)}
        data-cursor="interactive"
        aria-label={`View ${project.title} project details`}
        className="aspect-[16/10] w-full overflow-hidden text-left cursor-pointer"
      >
        <ProjectVisual project={project} className="h-full w-full" />
      </button>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span>{project.category}</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            <button
              type="button"
              onClick={() => onOpenProject(project.slug)}
              className="text-left transition-colors hover:text-[var(--accent-primary)] cursor-pointer"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{project.subtitle}</p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {project.technologies.join(' · ')}
          </p>

          <button
            type="button"
            onClick={() => onOpenProject(project.slug)}
            data-cursor="interactive"
            className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] cursor-pointer"
          >
            <span className="link-underline">View Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
