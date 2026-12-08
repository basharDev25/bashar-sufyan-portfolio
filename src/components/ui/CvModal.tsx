import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../../data/site';
import { projectsData } from '../../data/projects';
import { skillGroups } from '../../data/skills';
import { educationData } from '../../data/experience';
import { CINEMATIC_EASE } from '../../lib/motion';
import { Button } from './Button';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const handleDownloadSummary = () => {
    const lines = [
      `${siteConfig.fullName} (${siteConfig.arabicName})`,
      siteConfig.roleLine,
      `Email: ${siteConfig.email}`,
      `GitHub: ${siteConfig.github}`,
      `LinkedIn: ${siteConfig.linkedin}`,
      '',
      'SUMMARY',
      ...siteConfig.aboutParagraphs,
      '',
      'SELECTED PROJECTS',
      ...projectsData.map(
        (p) => `- ${p.title} (${p.subtitle}): ${p.description} [${p.technologies.join(', ')}]`,
      ),
      '',
      'SKILLS',
      ...skillGroups.map(
        (g) => `- ${g.title}: ${g.items.map((item) => item.name).join(', ')}`,
      ),
      '',
      'EDUCATION',
      ...educationData.map(
        (e) => `- ${e.degree} in ${e.field} — ${e.university} (${e.year})`,
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Bashar-Sufyan-CV-Summary.txt';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <p className="font-mono text-xs text-[var(--accent-primary)]">
                  Curriculum Vitae Preview
                </p>
                <h2
                  id="cv-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]"
                >
                  {siteConfig.fullName}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {siteConfig.roleLine}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-[var(--text-secondary)]">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 text-xs leading-relaxed">
                <span className="font-medium text-[var(--text-primary)]">Configuration note: </span>
                Update <code className="font-mono text-[var(--accent-primary)]">resumeUrl</code> in{' '}
                <code className="font-mono">src/data/site.ts</code> with a hosted PDF link (or{' '}
                <code className="font-mono">/cv/bashar-sufyan-cv.pdf</code>) to trigger direct PDF
                download. Meanwhile, you can print this summary or download it as a structured file.
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  Profile
                </h3>
                <p className="mt-2 leading-relaxed">{siteConfig.aboutParagraphs[0]}</p>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  Key Projects
                </h3>
                <ul className="mt-2 space-y-2">
                  {projectsData.slice(0, 4).map((project) => (
                    <li key={project.id} className="flex flex-col gap-0.5">
                      <span className="font-medium text-[var(--text-primary)]">
                        {project.title} · {project.subtitle}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {project.technologies.join(' · ')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              <Button variant="secondary" onClick={() => window.print()}>
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </Button>
              <Button variant="primary" onClick={handleDownloadSummary}>
                <Download className="h-4 w-4" />
                Download Summary (.txt)
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
