import { Reveal } from './Reveal';

interface SectionHeadingProps {
  number: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  number,
  label,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="mb-3 flex items-center gap-2.5 font-mono text-xs tracking-wide text-[var(--text-muted)] tabular-nums">
        <span className="text-[var(--accent-primary)]">{number}.</span>
        <span>{label}</span>
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
