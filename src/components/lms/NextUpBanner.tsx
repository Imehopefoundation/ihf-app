import Link from "next/link";
import { Icon } from "./icons";

/**
 * A prominent "pick up where you're headed" banner — the next scheduled thing,
 * with a clear way in. Warm gold band so it reads as the day's focus.
 */
export function NextUpBanner({
  eyebrow = "Up next",
  title,
  when,
  countdown,
  href,
  cta = "View calendar",
}: {
  eyebrow?: string;
  title: string;
  when?: string;
  countdown?: string;
  href: string;
  cta?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex items-center gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-give/30 bg-gradient-to-r from-give-tint via-white to-white p-5 transition-all duration-200 hover:border-give hover:shadow-[0_14px_36px_-16px_rgba(166,121,31,0.5)] motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-give-dark sm:p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-give-tint/50 blur-2xl"
      />
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius)] bg-give text-cream shadow-sm">
        <Icon name="calendar" className="h-6 w-6" />
      </span>
      <div className="relative min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-give-dark">{eyebrow}</p>
          {countdown && (
            <span className="rounded-full bg-forest px-2 py-0.5 text-[11px] font-semibold text-gold-soft">
              {countdown}
            </span>
          )}
        </div>
        <p className="mt-1 truncate font-display text-lg font-semibold text-ink">{title}</p>
        {when && <p className="mt-0.5 truncate text-sm text-ink-soft">{when}</p>}
      </div>
      <span className="relative hidden shrink-0 items-center gap-1 text-sm font-semibold text-give-dark sm:inline-flex">
        {cta}
        <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-0.5">→</span>
      </span>
    </Link>
  );
}
