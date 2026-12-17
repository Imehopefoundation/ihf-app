"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import Image from "next/image";
import { buttonClasses } from "@/components/ui/Button";

/**
 * "Open the way" — swipe-to-give for the Give page.
 *
 * Inspired by MISEREOR's "The Social Swipe", where the donor's own swipe
 * performs the act of giving. Here the visitor swipes two doors apart to open
 * the way for a young person — their real, consented portrait is revealed —
 * and is then carried on to give. The gesture is the moment; dignity, not pity.
 *
 * CSP-safe: swiping only sets a bucketed `data-open` (0..10) and `data-done`
 * attribute; every door position is defined in globals.css (served from 'self').
 * No JS-set inline styles, which the strict production CSP blocks.
 *
 * Accessible: the scene is an ARIA slider operable by pointer OR keyboard
 * (arrows / Home / End / Enter), with a plain "Give here" fallback link that
 * works without JavaScript. Motion is gated by prefers-reduced-motion in CSS.
 *
 * Payments are not wired yet, so completing the swipe reveals the giving
 * options section (#give-options); point it at checkout when a processor exists.
 */

const STEPS = 10;

export function SwipeToGive({ giveHref }: { giveHref: string }) {
  const isExternal = /^https?:/i.test(giveHref);
  const sceneRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const draggingRef = useRef(false);
  const [open, setOpen] = useState(0);
  const [done, setDone] = useState(false);
  const labelId = useId();

  function finish() {
    setOpen(STEPS);
    setDone(true);
    window.setTimeout(() => ctaRef.current?.focus(), 60);
  }

  function updateFromClientX(clientX: number) {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const bucket = Math.round(ratio * STEPS);
    if (bucket >= STEPS) finish();
    else setOpen(bucket);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (done) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current || done) return;
    updateFromClientX(e.clientX);
  }

  function onPointerUp() {
    if (done || !draggingRef.current) return;
    draggingRef.current = false;
    setOpen(0); // snap closed if the swipe wasn't completed — invites a full swipe
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (done) return;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp": {
        e.preventDefault();
        const next = Math.min(STEPS, open + 1);
        if (next >= STEPS) finish();
        else setOpen(next);
        break;
      }
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        setOpen(Math.max(0, open - 1));
        break;
      case "Home":
        e.preventDefault();
        setOpen(0);
        break;
      case "End":
      case "Enter":
      case " ":
        e.preventDefault();
        finish();
        break;
    }
  }

  return (
    <div className="mt-8">
      <div
        ref={sceneRef}
        className="sway-scene"
        role="slider"
        tabIndex={0}
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={STEPS}
        aria-valuenow={open}
        aria-valuetext={done ? "The way is open" : "Swipe right to open the way and give"}
        data-open={open}
        data-done={done}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        {/* The reward behind the doors — a consented portrait (CLAUDE.md).
            Decorative here: the meaning is given in text, so it's aria-hidden. */}
        <Image
          src="/photos/hero-hope.webp"
          alt=""
          aria-hidden="true"
          width={1200}
          height={655}
          sizes="(max-width: 1024px) 100vw, 576px"
          priority
          className="sway-photo"
        />
        <span className="sway-glow" aria-hidden="true" />
        <span className="sway-veil" aria-hidden="true" />
        <span className="sway-door sway-door-l" aria-hidden="true" />
        <span className="sway-door sway-door-r" aria-hidden="true" />
        <span className="sway-seam" aria-hidden="true" />
        <span className="sway-handle" aria-hidden="true">
          <span className="sway-handle-icon">&rarr;</span>
          <span className="sway-handle-text">Swipe slowly to open the way</span>
        </span>
        <span className="sway-rays" aria-hidden="true" />
        <span className="sway-thanks" aria-hidden="true">Thank you!</span>
        {/* The boy, isolated onto his own layer, so "Thank you" sits BEHIND him
            (he overlaps it). Aligned exactly over the background photo. */}
        <Image
          src="/photos/hero-hope-cutout.webp"
          alt=""
          aria-hidden="true"
          width={1200}
          height={655}
          sizes="(max-width: 1024px) 100vw, 576px"
          className="sway-fg"
        />
        <span className="sway-caption" aria-hidden="true">
          <span className="sway-caption-title">You opened the way.</span>
          <span className="sway-caption-sub">
            I step forward because you gave.
          </span>
        </span>
      </div>

      <p id={labelId} className="sr-only">
        Swipe to open the way, then give
      </p>

      <p className="mt-5 min-h-6 text-sm text-cream/80" role="status" aria-live="polite">
        {done ? (
          <>
            The way is open.{" "}
            <span className="text-gold-soft">What you receive, you pass on.</span>
          </>
        ) : null}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
        {done ? (
          <a
            ref={ctaRef}
            href={giveHref}
            {...(isExternal ? { rel: "noopener noreferrer" } : {})}
            className={buttonClasses("give", "lg")}
          >
            {isExternal ? "Give now" : "Continue to give"} &rarr;
          </a>
        ) : (
          <a
            href={giveHref}
            {...(isExternal ? { rel: "noopener noreferrer" } : {})}
            className="text-sm text-cream/60 underline underline-offset-4 hover:text-cream"
          >
            {isExternal ? "Prefer to just give? Give now" : "Prefer to just give? Give here"}
          </a>
        )}
        <span className="text-xs text-cream/50">
          Every gift is kept private. We never publish names or amounts.
        </span>
      </div>
    </div>
  );
}
