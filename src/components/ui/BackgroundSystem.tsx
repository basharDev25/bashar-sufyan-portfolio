export function BackgroundSystem() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="ambient-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_60%,transparent_100%)]" />

      {/* Controlled upper cobalt ambient illumination */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-[0.12] blur-3xl dark:opacity-[0.14]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(37, 99, 235, 0.55) 0%, rgba(37, 99, 235, 0.12) 45%, transparent 72%)',
        }}
      />

      {/* Subtle fine grain via inline SVG filter */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.025] dark:opacity-[0.035]">
        <filter id="portfolio-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#portfolio-noise)" />
      </svg>
    </div>
  );
}
