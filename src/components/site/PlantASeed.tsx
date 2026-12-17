"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * "Plant a seed" — a dignified, symbolic giving gesture for the Give page.
 *
 * The visitor drags a seed across a track ("slide to plant"); completing the
 * gesture plants it and a sprout grows, tied to Job 14:9 and the foundation's
 * core message, "What you receive, you pass on." It then leads to the real
 * giving step.
 *
 * Deliberately private (CLAUDE.md / Matthew 6:3): no amounts, no donor wall,
 * no public recognition — this is emotional framing, not a payment widget.
 * Online payments are not wired yet, so completing the gesture leads to the
 * "ask about giving" contact step.
 *
 * CSP-safe: the drag is a native <input type="range"> (the browser moves the
 * thumb — no JS-set inline styles, which the production CSP blocks). All visual
 * styling and motion live in globals.css; reduced motion is respected globally.
 */

const PLANT_THRESHOLD = 90; // completing ~90% of the track plants the seed

export function PlantASeed() {
  const [progress, setProgress] = useState(0);
  const [planted, setPlanted] = useState(false);
  const rangeRef = useRef<HTMLInputElement>(null);
  const headingId = useId();

  function plant() {
    setPlanted(true);
    setProgress(100);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (planted) return;
    const value = Number(e.target.value);
    if (value >= PLANT_THRESHOLD) {
      plant();
    } else {
      setProgress(value);
    }
  }

  // If the visitor lets go before finishing, the seed slides back to the start,
  // so the gesture reads as "complete it to plant".
  function handleRelease() {
    if (!planted && progress < PLANT_THRESHOLD) setProgress(0);
  }

  return (
    <div className="mx-auto max-w-xl text-center" aria-labelledby={headingId}>
      {!planted ? (
        <>
          <p className="eyebrow text-gold-soft">A living gift</p>
          <h2
            id={headingId}
            className="mt-3 text-3xl font-semibold tracking-tight text-cream sm:text-4xl"
          >
            Plant a seed
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/75">
            Giving here is like planting. One seed, passed on, becomes shade and
            fruit for others. Slide to plant yours.
          </p>

          <div className="mt-8">
            <div className="relative">
              {/* Hint sits behind the track and fades once dragging starts. */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 flex items-center justify-center gap-2 pl-14 text-sm font-semibold uppercase tracking-widest text-cream/55 transition-opacity duration-300",
                  progress > 4 && "opacity-0",
                )}
              >
                <span className="seed-hint">Slide to plant</span>
                <span className="seed-hint" aria-hidden="true">
                  →
                </span>
              </div>
              <input
                ref={rangeRef}
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={handleChange}
                onPointerUp={handleRelease}
                onKeyUp={(e) => {
                  if (e.key === "End") plant();
                }}
                className="seed-range relative"
                aria-label="Slide to plant a seed and continue to give"
              />
            </div>
          </div>

          <Link
            href="/contact"
            className="mt-5 inline-block text-sm text-cream/60 underline underline-offset-4 hover:text-cream"
          >
            Prefer not to slide? Give here
          </Link>
        </>
      ) : (
        <div role="status">
          <svg
            viewBox="0 0 64 64"
            className="seed-sprout mx-auto h-20 w-20"
            fill="none"
            aria-hidden="true"
          >
            {/* mound */}
            <path
              d="M12 56 Q32 48 52 56"
              stroke="var(--color-give-dark)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* stem */}
            <path
              d="M32 56 V30"
              stroke="var(--color-give)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* left leaf */}
            <path
              d="M32 40 C 20 39 13 30 15 21 C 26 23 33 31 32 40 Z"
              fill="var(--color-gold-soft)"
            />
            {/* right leaf */}
            <path
              d="M32 35 C 44 34 51 25 49 16 C 38 18 31 26 32 35 Z"
              fill="var(--color-give)"
            />
          </svg>

          <div className="seed-reveal">
            <p className="mt-4 text-xl font-semibold text-cream">
              Your seed is planted.
            </p>
            <blockquote className="mx-auto mt-4 max-w-md font-display text-lg leading-relaxed text-cream/90">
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
        </div>
      )}
    </div>
  );
}
