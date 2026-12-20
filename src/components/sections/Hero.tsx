import { useState } from 'react';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { isPlaceholderValue, siteConfig } from '../../data/site';
import { CINEMATIC_EASE, heroLine, heroStagger, scaleIn } from '../../lib/motion';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

interface HeroProps {
  onViewProjects: () => void;
  onDownloadCv: () => void;
  onConnect: () => void;
}

export function Hero({ onViewProjects, onDownloadCv, onConnect }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between pt-10 pb-10 sm:pt-14 lg:pt-16"
    >
      <Container className="my-auto">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            variants={shouldReduceMotion ? undefined : heroStagger}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            animate={shouldReduceMotion ? undefined : 'visible'}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <motion.p
              variants={shouldReduceMotion ? undefined : heroLine}
              className="text-xs font-medium tracking-[0.14em] text-[var(--accent-primary)] uppercase"
            >
              {siteConfig.eyebrow}
            </motion.p>

            <motion.h1
              variants={shouldReduceMotion ? undefined : heroLine}
              className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[var(--text-primary)]"
            >
              {siteConfig.heroHeadline}
            </motion.h1>

            <motion.p
              variants={shouldReduceMotion ? undefined : heroLine}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {siteConfig.heroDescription}
            </motion.p>

            <motion.div
              variants={shouldReduceMotion ? undefined : heroLine}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button variant="primary" onClick={onViewProjects}>
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              {!isPlaceholderValue(siteConfig.resumeUrl) ? (
                <Button variant="secondary" onClick={onDownloadCv}>
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </Button>
              ) : null}

              <Button variant="ghost" onClick={onConnect}>
                <span className="link-underline">Let&apos;s Connect</span>
              </Button>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : heroLine}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]"
            >
              <span className="font-medium text-[var(--text-primary)]">
                {siteConfig.visualName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.roleLine}</span>
            </motion.div>
          </motion.div>

          {/* Right Architectural Visual Column */}
          <motion.div
            variants={shouldReduceMotion ? undefined : scaleIn}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            animate={shouldReduceMotion ? undefined : 'visible'}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#08080a] sm:min-h-[380px] lg:min-h-[460px]">
              {!heroImgError ? (
                <img
                  src={siteConfig.heroVisualImage}
                  alt="Architectural geometric glass and aluminum sculpture representing structured software engineering"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="ambient-grid flex h-full w-full items-center justify-center bg-[#0a0a0c] p-8">
                  <span className="font-display text-4xl font-bold tracking-tight text-zinc-700">
                    BS
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              />

              <div className="absolute right-0 bottom-0 left-0 p-6">
                <p className="text-xs font-medium text-zinc-400">Philosophy</p>
                <p className="mt-1 font-display text-base font-medium leading-snug text-zinc-100">
                  {siteConfig.heroTagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Subtle Scroll Indicator */}
      <Container className="mt-10 flex items-center justify-between">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          data-cursor="interactive"
          className="group inline-flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--text-primary)]"
        >
          <span>Scroll</span>
          <span className="relative flex h-6 w-px overflow-hidden bg-[var(--border-strong)]">
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: ['-100%', '100%'] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: CINEMATIC_EASE,
              }}
              className="h-3 w-full bg-[var(--accent-primary)]"
            />
          </span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5" />
        </a>

        {!isPlaceholderValue(siteConfig.availabilityNote) ? (
          <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
            {siteConfig.availabilityNote}
          </span>
        ) : null}
      </Container>
    </section>
  );
}
