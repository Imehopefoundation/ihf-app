import type { ReactNode } from "react";
import Link from "next/link";

/** Consistent inner-page header across the LMS: back link, eyebrow, display
 *  title, optional subtitle and a right-aligned action slot. */
export function PageHeader({
  back,
  eyebrow,
  title,
  subtitle,
  action,
}: {
  back?: { href: string; label: string };
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-b border-cream-200 pb-5">
      {back && (
        <Link
          href={back.href}
          className="inline-flex items-center gap-1 text-sm text-ink-soft transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span> {back.label}
        </Link>
      )}
      <div className="mt-3 flex items-end justify-between gap-4">
        <div className="min-w-0">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
          )}
          <h1 className="mt-1 font-display text-2xl font-semibold leading-tight text-ink sm:text-[1.75rem]">
            {title}
          </h1>
          {subtitle && <p className="mt-1.5 max-w-xl text-sm text-ink-soft">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
