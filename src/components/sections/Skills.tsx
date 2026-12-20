import { Cpu, Database, Layout, Server, Terminal, Wrench } from 'lucide-react';
import { skillGroups } from '../../data/skills';
import type { SkillIconName } from '../../types/portfolio';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const iconMap: Record<SkillIconName, typeof Layout> = {
  layout: Layout,
  server: Server,
  database: Database,
  terminal: Terminal,
  wrench: Wrench,
  cpu: Cpu,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          number="02"
          label="Capabilities"
          title="Skills & Technologies"
          description="Technologies and areas the owner listed or that appear in the public project code; categories do not imply proficiency levels."
        />

        {/* Balanced Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.icon];
            const colSpan =
              group.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <Reveal key={group.id} delay={idx * 0.04} className={colSpan}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 transition-colors duration-150 hover:border-[var(--border-strong)]">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                          {group.subtitle}
                        </p>
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    <ul className="mt-6 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="text-sm font-medium text-[var(--text-primary)]">
                              {skill.name}
                            </span>
                            <span className="text-xs text-[var(--text-muted)]">
                              · {skill.focus}
                            </span>
                          </div>
                          <span className="text-xs text-[var(--text-secondary)] sm:text-right">
                            {skill.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
