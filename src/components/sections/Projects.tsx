import { useState } from 'react';
import { projectsData } from '../../data/projects';
import type { ProjectCategory } from '../../types/portfolio';
import { Container } from '../ui/Container';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectsProps {
  onOpenProject: (slug: string) => void;
}

const filterOptions: ProjectCategory[] = [
  'All',
  'Web & AI',
  'IoT & Systems',
  'Desktop & Engineering',
];

export function Projects({ onOpenProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.filterGroup === activeFilter);

  const featuredProject =
    activeFilter === 'All'
      ? filteredProjects.find((p) => p.featured)
      : undefined;

  const remainingProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            number="03"
            label="Work"
            title="Selected Projects"
            description="Hardware-connected dashboards, AI study tools, academic web platforms, and engineering software."
          />

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  aria-pressed={isSelected}
                  data-cursor="interactive"
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {featuredProject ? (
            <ProjectCard
              project={featuredProject}
              onOpenProject={onOpenProject}
              featuredLayout
            />
          ) : null}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {remainingProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
