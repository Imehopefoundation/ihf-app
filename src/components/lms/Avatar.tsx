/** Initials avatar — a dignified, consent-free stand-in for a photo. */
function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "•";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Avatar({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-9 w-9 shrink-0 select-none items-center justify-center rounded-full bg-forest text-xs font-semibold tracking-wide text-cream ring-2 ring-gold/30 ${className}`}
    >
      {initials(name)}
    </span>
  );
}
