"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * "Plant a seed" — a single, symbolic giving press for the Give page.
 *
 * One press plants a seed; it buds (a brief moment, Job 14:9 — "it will bud and
 * put forth shoots"), then the page carries the visitor on to the giving step.
 * No multi-step game and no second button: the press itself is the commitment.
 *
 * Deliberately private (CLAUDE.md / Matthew 6:3): no amounts, no donor wall.
 * Online payments are not wired yet, so "giving" is the giving options section
 * (#give-options) further down the page; when a processor is added, point the
 * continue step at checkout instead.
 *
 * CSP-safe: a <button> (pointer, touch, keyboard); pressing only toggles a
 * class on a spot positioned in CSS, then scrolls — no JS-set inline styles,
 * which the production CSP blocks. Reduced motion skips the animation and the
 * smooth scroll.
 */

const CONTINUE_DELAY = 950; // let the seed bud before moving on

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
  const [planted, setPlanted] = useState(false);
  const headingId = useId();

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
    );
  }

  function continueToGiving() {
    const target = document.getElementById("give-options");
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    (target as HTMLElement).focus?.({ preventScroll: true });
  }

  function handlePress() {
    if (planted) return;
    setPlanted(true);
    window.setTimeout(continueToGiving, prefersReducedMotion() ? 0 : CONTINUE_DELAY);
  }

  return (
    <div className="mx-auto max-w-xl text-center" aria-labelledby={headingId}>
      <p className="eyebrow text-gold-soft">A living gift</p>
      <h2
        id={headingId}
        className="mt-3 text-3xl font-semibold tracking-tight text-cream sm:text-4xl"
      >
        Plant a seed
      </h2>
      <p className="mx-auto mt-4 max-w-md text-cream/75">
        Giving here is like planting. Press to plant your seed, and go on to give.
      </p>

      <button
        type="button"
        onClick={handlePress}
        className="grove-scene mt-8"
        aria-label="Plant your seed and continue to give"
      >
        <span className="grove-soil" aria-hidden="true" />
        <span
          className={cn("seed-spot seed-spot-center", planted && "is-planted")}
          aria-hidden="true"
        >
          <span className="seed-mound" />
          <span className="seed-seed" />
          <span className="seed-plant">
            <Sprout />
          </span>
        </span>
        <span
          className={cn(
            "grove-hint seed-hint transition-opacity duration-300",
            planted && "opacity-0",
          )}
          aria-hidden="true"
        >
          Press to plant &amp; give →
        </span>
      </button>

      <a
        href="#give-options"
        className="mt-5 inline-block text-sm text-cream/60 underline underline-offset-4 hover:text-cream"
      >
        Prefer not to? Give here
      </a>

      <p className="sr-only" role="status" aria-live="polite">
        {planted ? "Seed planted. Taking you to the giving options." : ""}
      </p>
    </div>
  );
}
