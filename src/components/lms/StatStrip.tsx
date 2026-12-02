import { Icon, type IconName } from "./icons";

export interface Stat {
  icon: IconName;
  value: string;
  label: string;
  sub?: string;
}

/** A row of live stats — gives the dashboard momentum. Values are real data. */
export function StatStrip({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-cream-200 bg-white p-4 transition-colors hover:border-give/50"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-give-tint/70 transition-transform duration-300 group-hover:scale-125"
          />
          <div className="relative flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-give-tint text-give-dark">
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs font-medium uppercase leading-tight tracking-wide text-ink-soft">{s.label}</dt>
              <dd className="mt-0.5 font-display text-xl font-semibold leading-tight text-ink">{s.value}</dd>
            </div>
          </div>
          {s.sub && <p className="relative mt-2 truncate text-xs text-ink-soft">{s.sub}</p>}
        </div>
      ))}
    </dl>
  );
}
