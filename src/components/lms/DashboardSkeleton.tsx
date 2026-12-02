/** Loading placeholder that mirrors the dashboard layout, so navigation feels
 *  instant and intentional rather than flashing blank. */
function Shimmer({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-[var(--radius)] bg-cream-200/70 ${className}`} />;
}

export function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-4xl" aria-hidden="true">
      <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-night px-6 py-9 sm:px-10 sm:py-11">
        <div className="h-5 w-32 animate-pulse rounded-full bg-white/10" />
        <div className="mt-4 h-8 w-64 animate-pulse rounded bg-white/10" />
        <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-white/10" />
        <div className="mt-6 h-16 w-full max-w-md animate-pulse rounded bg-white/5" />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-[var(--radius-lg)] border border-cream-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <Shimmer className="h-10 w-10" />
              <div className="flex-1 space-y-2">
                <Shimmer className="h-3 w-16" />
                <Shimmer className="h-5 w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <Shimmer className="mt-4 h-24 w-full" />
      <div className="mt-9 grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <Shimmer key={i} className="h-24 w-full" />
        ))}
      </div>
    </div>
  );
}
