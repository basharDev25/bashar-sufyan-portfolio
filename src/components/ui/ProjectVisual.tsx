import { useState } from 'react';
import { Code2, Cpu, Database, Layers, UserRound } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (project.visualType === 'svg-dsp') {
    return <DspFilterSvgVisual className={className} />;
  }

  if (project.visualType === 'svg-blueprint') {
    return <CoffeePosBlueprintVisual className={className} />;
  }

  if (!project.image || imageError) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--bg-surface-elevated)] p-6 ${className}`}
      >
        <div className="ambient-grid absolute inset-0 opacity-60" />
        <div className="relative z-10 flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="font-mono">{project.year}</span>
          <Cpu className="h-4 w-4 text-[var(--accent-primary)]" />
        </div>
        <div className="relative z-10">
          <p className="text-xs text-[var(--text-muted)]">{project.category}</p>
          <p className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
            {project.title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#0a0a0c] ${className}`}>
      <img
        src={project.image}
        alt={`${project.title} — ${project.subtitle}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
      />
    </div>
  );
}

function CoffeePosBlueprintVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09090b] p-5 text-zinc-300 ${className}`}
    >
      <div className="ambient-grid absolute inset-0 opacity-40" />
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <Database className="h-3.5 w-3.5 text-blue-400" />
          <span>Windows Forms · .NET RDBMS</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">C# Architecture</span>
      </div>

      {/* Clean minimalist POS schema schematic */}
      <svg
        viewBox="0 0 360 170"
        className="relative z-10 my-2 h-auto w-full"
        role="img"
        aria-label="Coffee Shop Management System architectural diagram"
      >
        {/* Left panel: Order Builder */}
        <rect
          x="8"
          y="10"
          width="156"
          height="148"
          rx="8"
          fill="#111114"
          stroke="rgba(255,255,255,0.12)"
        />
        <rect x="20" y="24" width="68" height="8" rx="2" fill="#3b82f6" fillOpacity="0.85" />
        <rect x="20" y="44" width="132" height="22" rx="4" fill="#18181c" stroke="rgba(255,255,255,0.08)" />
        <rect x="20" y="74" width="132" height="22" rx="4" fill="#18181c" stroke="rgba(255,255,255,0.08)" />
        <rect x="20" y="104" width="132" height="22" rx="4" fill="#18181c" stroke="rgba(255,255,255,0.08)" />
        <rect x="20" y="136" width="84" height="10" rx="2" fill="rgba(255,255,255,0.18)" />
        <rect x="116" y="134" width="36" height="14" rx="3" fill="#2563eb" />

        {/* Connection line */}
        <path
          d="M164 84 L196 84"
          stroke="#3b82f6"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <circle cx="180" cy="84" r="3" fill="#3b82f6" />

        {/* Right panel: Relational Tables */}
        <rect
          x="196"
          y="10"
          width="156"
          height="68"
          rx="8"
          fill="#111114"
          stroke="rgba(255,255,255,0.12)"
        />
        <text x="208" y="30" fill="#e4e4e7" fontSize="10" fontFamily="monospace">
          Orders_Table
        </text>
        <line x1="208" y1="38" x2="340" y2="38" stroke="rgba(255,255,255,0.08)" />
        <text x="208" y="54" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
          PK order_id · total · ts
        </text>
        <text x="208" y="68" fill="#71717a" fontSize="9" fontFamily="monospace">
          FK item_id · qty · status
        </text>

        <rect
          x="196"
          y="90"
          width="156"
          height="68"
          rx="8"
          fill="#111114"
          stroke="rgba(255,255,255,0.12)"
        />
        <text x="208" y="110" fill="#e4e4e7" fontSize="10" fontFamily="monospace">
          Inventory_Table
        </text>
        <line x1="208" y1="118" x2="340" y2="118" stroke="rgba(255,255,255,0.08)" />
        <text x="208" y="134" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
          PK item_id · sku · price
        </text>
        <text x="208" y="148" fill="#71717a" fontSize="9" fontFamily="monospace">
          stock_level · category
        </text>
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-500">
        <span>POS & Inventory Layer</span>
        <Layers className="h-3.5 w-3.5 text-zinc-400" />
      </div>
    </div>
  );
}

function DspFilterSvgVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#09090b] p-5 text-zinc-300 ${className}`}
    >
      <div className="ambient-grid absolute inset-0 opacity-40" />
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <Code2 className="h-3.5 w-3.5 text-blue-400" />
          <span>Magnitude Response |H(e^jω)|</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">FIR vs. IIR</span>
      </div>

      {/* Frequency response comparative plot */}
      <svg
        viewBox="0 0 360 170"
        className="relative z-10 my-2 h-auto w-full"
        role="img"
        aria-label="FIR and IIR digital filter frequency response comparison plot"
      >
        {/* Grid lines */}
        <line x1="36" y1="22" x2="344" y2="22" stroke="rgba(255,255,255,0.06)" />
        <line x1="36" y1="58" x2="344" y2="58" stroke="rgba(255,255,255,0.06)" />
        <line x1="36" y1="94" x2="344" y2="94" stroke="rgba(255,255,255,0.06)" />
        <line x1="36" y1="130" x2="344" y2="130" stroke="rgba(255,255,255,0.14)" />
        <line x1="36" y1="16" x2="36" y2="134" stroke="rgba(255,255,255,0.14)" />

        {/* Axis labels */}
        <text x="12" y="26" fill="#71717a" fontSize="9" fontFamily="monospace">
          0dB
        </text>
        <text x="8" y="97" fill="#71717a" fontSize="9" fontFamily="monospace">
          -40
        </text>
        <text x="8" y="133" fill="#71717a" fontSize="9" fontFamily="monospace">
          -80
        </text>
        <text x="166" y="152" fill="#71717a" fontSize="9" fontFamily="monospace">
          Normalized Frequency (ω/π)
        </text>

        {/* Cutoff reference */}
        <line
          x1="176"
          y1="16"
          x2="176"
          y2="130"
          stroke="rgba(255,255,255,0.16)"
          strokeDasharray="3 3"
        />

        {/* IIR Butterworth/Chebyshev curve (sharp rolloff) */}
        <path
          d="M 36 24 L 142 24 C 165 24 176 42 188 86 C 198 118 225 127 340 128"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* FIR Windowed curve (linear phase, gradual transition + ripple) */}
        <path
          d="M 36 25 C 72 24 110 26 138 25 C 158 26 174 44 196 76 C 216 104 234 114 252 108 C 268 102 282 117 302 112 C 318 108 330 118 340 115"
          fill="none"
          stroke="#a1a1aa"
          strokeWidth="1.75"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />

        {/* Legend */}
        <line x1="230" y1="26" x2="248" y2="26" stroke="#3b82f6" strokeWidth="2.2" />
        <text x="254" y="29" fill="#e4e4e7" fontSize="9" fontFamily="monospace">
          IIR Filter
        </text>
        <line
          x1="230"
          y1="42"
          x2="248"
          y2="42"
          stroke="#a1a1aa"
          strokeWidth="1.75"
          strokeDasharray="4 2"
        />
        <text x="254" y="45" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
          FIR Filter
        </text>
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-500">
        <span>NumPy · SciPy · Matplotlib</span>
        <span>Phase & Attenuation</span>
      </div>
    </div>
  );
}

interface ProfileVisualProps {
  src: string;
  alt: string;
  fullName: string;
}

export function ProfileVisual({ src, alt, fullName }: ProfileVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0a0a0c]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full origin-top-left scale-[1.14] object-cover object-[20%_10%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
        />
        <div className="absolute right-0 bottom-0 left-0 p-5">
          <p className="font-display text-sm font-semibold text-zinc-100">
            {fullName}
          </p>
          <p className="mt-0.5 text-xs text-zinc-400">
            Software Developer · Web Developer
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7">
      <div className="ambient-grid absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--accent-primary)]/12 blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-xs text-[var(--text-muted)]">Portrait Slot</span>
        <UserRound className="h-4 w-4 text-[var(--accent-primary)]" />
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          BS
        </div>
        <p className="mt-5 font-display text-lg font-semibold text-[var(--text-primary)]">
          {fullName}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Software Developer · Web Developer
        </p>
      </div>

      <div className="relative z-10 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
        Place <code className="font-mono text-[var(--text-secondary)]">profile.webp</code> in{' '}
        <code className="font-mono text-[var(--text-secondary)]">public/images/</code> to render
        your photo here.
      </div>
    </div>
  );
}
