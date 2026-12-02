import type { ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "./icons";

/**
 * A warm, characterful empty state — an icon medallion, a line of encouragement
 * and an optional action. Used across the LMS so "nothing here yet" still feels
 * considered rather than blank.
 */
export function EmptyState({
  icon = "spark",
  title,
  children,
  action,
}: {
  icon?: IconName;
  title: string;
  children?: ReactNode;
  action?: { href: string; label: string };
}) {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-dashed border-cream-200 bg-cream-100/50 px-6 py-12 text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-40 w-40 rounded-full bg-give-tint/40 blur-3xl"
      />
      <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-give-tint text-give-dark ring-8 ring-cream-100/70">
        <Icon name={icon} className="h-7 w-7" />
      </div>
      <p className="relative mt-4 font-display text-base font-semibold text-ink">{title}</p>
      {children && <p className="relative mx-auto mt-1.5 max-w-sm text-sm text-ink-soft">{children}</p>}
      {action && (
        <Link
          href={action.href}
          className="relative mt-5 inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {action.label}
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
