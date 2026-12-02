import type { ReactNode } from "react";

/** Decorative tiled dot-grid — a subtle brand texture behind the hero. */
function DotField() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-cream/[0.07]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="lms-hero-dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lms-hero-dots)" />
    </svg>
  );
}

/**
 * Warm, uplifting banner at the top of LMS pages: a dark band with a brand
 * dot-texture, layered gold/give glow and a refined scripture block. `children`
 * renders below the copy (e.g. quick actions or a stat row).
 */
export function LmsHero({
  eyebrow,
  title,
  subtitle,
  scripture,
  reference,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  scripture?: string;
  reference?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-night px-6 py-9 text-cream shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] sm:px-10 sm:py-11">
      {/* Depth: gradient wash + brand dot-field + colour glows. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_-10%,rgba(217,176,85,0.22),transparent_45%),radial-gradient(90%_90%_at_-10%_110%,rgba(194,145,47,0.18),transparent_50%)]"
      />
      <DotField />
      <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-20 h-60 w-60 rounded-full bg-gold/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-12 h-60 w-60 rounded-full bg-give/15 blur-3xl" />

      <div className="relative">
        {eyebrow && (
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-soft" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 text-balance font-display text-2xl font-semibold leading-tight text-cream sm:text-[2rem]">
          {title}
        </h1>
        {subtitle && <p className="mt-2 max-w-xl text-sm text-cream/80 sm:text-base">{subtitle}</p>}
        {scripture && (
          <figure className="mt-6 max-w-xl">
            <div className="relative rounded-[var(--radius)] border-l-2 border-gold/60 bg-white/[0.04] py-3 pl-5 pr-4">
              <span aria-hidden="true" className="absolute -left-1 -top-3 font-display text-4xl leading-none text-gold/40">
                &ldquo;
              </span>
              <blockquote className="text-sm italic text-cream/90">{scripture}</blockquote>
              {reference && (
                <figcaption className="mt-1 text-xs font-medium uppercase tracking-wide text-gold-soft">
                  {reference}
                </figcaption>
              )}
            </div>
          </figure>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </div>
  );
}
