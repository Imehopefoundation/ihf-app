"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * "Plant a seed" — a dignified, symbolic giving gesture for the Give page.
 *
 * The visitor taps the earth to plant seeds; each one sprouts, and a few taps
 * grow a small grove — "one seed, passed on, becomes many." Completing it
 * reveals Job 14:9 and the foundation's core message, then leads to the real
 * giving step. Inspired by Plant-for-the-Planet's "plant, then give" flow.
 *
 * Deliberately private (CLAUDE.md / Matthew 6:3): no amounts, no donor wall, no
 * public recognition — emotional framing, not a payment widget. Online payments
 * are not wired yet, so completing it leads to the "ask about giving" step.
 *
 * CSP-safe: the scene is a <button> (works for pointer, touch and keyboard) and
 * planting only toggles a class on a spot whose position is fixed in CSS — no
 * JS-set inline styles, which the production CSP blocks. Motion is respected
 * via the global reduced-motion rule.
 */

// x-fractions of each planting spot; must match .seed-spot-N in globals.css so a
// tap can be matched to its nearest open spot.
const SPOT_X = [0.14, 0.31, 0.5, 0.69, 0.86];
const TOTAL = SPOT_X.length;

function Sprout() {
  return (
    <svg viewBox="0 0 48 72" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M24 70 V34" stroke="var(--color-give)" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M24 44 C 13 43 6 34 8 25 C 19 27 25 35 24 44 Z"
        fill="var(--color-gold-soft)"
      />
      <path
        d="M24 39 C 35 38 42 29 40 20 C 29 22 23 30 24 39 Z"
        fill="var(--color-give)"
      />
    </svg>
  );
}

export function PlantASeed() {
  const [planted, setPlanted] = useState<boolean[]>(() => Array(TOTAL).fill(false));
  const [done, setDone] = useState(false);
  const groundRef = useRef<HTMLButtonElement>(null);
  const headingId = useId();

  const count = planted.filter(Boolean).length;

  function plantSpot(index: number) {
    setPlanted((prev) => {
      if (prev[index]) return prev;
      const next = [...prev];
      next[index] = true;
      if (next.every(Boolean)) {
        // let the last sprout settle, then reveal the giving step
        window.setTimeout(() => setDone(true), 900);
      }
      return next;
    });
  }

  function handlePlant(e: React.MouseEvent<HTMLButtonElement>) {
    if (done) return;
    const rect = groundRef.current?.getBoundingClientRect();
    // clientX is 0 for keyboard activation — then just plant the next open spot.
    const frac =
      rect && rect.width && e.clientX ? (e.clientX - rect.left) / rect.width : null;

    const open = SPOT_X.map((x, i) => ({ x, i })).filter(({ i }) => !planted[i]);
    if (open.length === 0) return;
    if (frac != null) {
      open.sort((a, b) => Math.abs(a.x - frac) - Math.abs(b.x - frac));
    }
    plantSpot(open[0].i);
  }

  return (
    <div className="mx-auto max-w-xl text-center" aria-labelledby={headingId}>
      <p className="eyebrow text-gold-soft">A living gift</p>
      <h2
        id={headingId}
        className="mt-3 text-3xl font-semibold tracking-tight text-cream sm:text-4xl"
      >
        {done ? "Your grove is planted." : "Plant a seed"}
      </h2>
      {!done && (
        <p className="mx-auto mt-4 max-w-md text-cream/75">
          Giving here is like planting. Tap the earth to plant — one seed, passed
          on, becomes many.
        </p>
      )}

      <button
        ref={groundRef}
        type="button"
        onClick={handlePlant}
        disabled={done}
        className="grove-scene mt-8"
        aria-label={
          done
            ? "Your grove is planted"
            : `Plant a seed. ${count} of ${TOTAL} planted. Press to plant another.`
        }
      >
        <span className="grove-soil" aria-hidden="true" />
        {planted.map((isPlanted, i) => (
          <span
            key={i}
            className={cn("seed-spot", `seed-spot-${i}`, isPlanted && "is-planted")}
            aria-hidden="true"
          >
            <span className="seed-mound" />
            <span className="seed-plant">
              <Sprout />
            </span>
          </span>
        ))}
        {!done && count === 0 && (
          <span className="grove-hint seed-hint" aria-hidden="true">
            Tap the soil to plant →
          </span>
        )}
      </button>

      {/* progress dots */}
      {!done && (
        <div
          className="mt-4 flex items-center justify-center gap-2"
          aria-hidden="true"
        >
          {planted.map((p, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                p ? "bg-give" : "bg-cream/25",
              )}
            />
          ))}
        </div>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {count} of {TOTAL} seeds planted
      </p>

      {!done ? (
        <Link
          href="/contact"
          className="mt-5 inline-block text-sm text-cream/60 underline underline-offset-4 hover:text-cream"
        >
          Prefer not to? Give here
        </Link>
      ) : (
        <div className="seed-reveal mt-7">
          <blockquote className="mx-auto max-w-md font-display text-lg leading-relaxed text-cream/90">
            “Yet at the scent of water it will bud and put forth shoots like a
            plant.”
          </blockquote>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-gold-soft">
            Job 14:9 (KJV)
          </p>
          <p className="mt-6 text-cream/80">What you receive, you pass on.</p>
          <Link href="/contact" className={cn(buttonClasses("give", "lg"), "mt-6")}>
            Ask about giving
          </Link>
        </div>
      )}
    </div>
  );
}
