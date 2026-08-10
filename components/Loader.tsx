"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { hero } from "@/lib/content";

/**
 * The load-in. Runs on EVERY visit — no sessionStorage, no "seen it" flag.
 *
 * Two stacked panels lift away in sequence: black first, then the signal-blue
 * one behind it. A curtain going up before a show, which is both the literal
 * thing this company does and the reason the reveal runs bottom-to-top — a
 * rising curtain uncovers the floor first.
 *
 * THE COUNTER IS NOT PURE THEATRE. It eases 0 → 100 over 1.5s for the look, but
 * the exit is additionally gated on the window `load` event, so a slow
 * connection genuinely waits and a warm cache does not stall. A hard 4s ceiling
 * caps both.
 *
 * BACKGROUND-TAB SAFETY. requestAnimationFrame does not run in a hidden tab, so
 * a purely rAF-driven loader left in a background tab would still be covering
 * the page when the visitor switched to it — permanently. The setTimeout
 * failsafe is what makes that impossible: timers still fire (throttled) when
 * hidden, so the curtain always lifts. Do not remove it.
 */
const HOLD_AFTER_COUNT = 260;
const COUNT_MS = 1500;
const CEILING_MS = 4000;

export function Loader() {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  const [lifting, setLifting] = useState(false);
  const [gone, setGone] = useState(false);

  /**
   * Unmount failsafe. `onAnimationComplete` never fires in a hidden tab — the
   * exit is rAF-driven — so without this the panels linger in the DOM (and the
   * progressbar role in the a11y tree) indefinitely for anyone who opened the
   * page in a background tab. Comfortably longer than the 0.95s + 0.14s exit.
   */
  useEffect(() => {
    if (!lifting) return;
    const id = setTimeout(() => setGone(true), 2000);
    return () => clearTimeout(id);
  }, [lifting]);

  useEffect(() => {
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout>;

    const finish = () => {
      cancelAnimationFrame(raf);
      setPct(100);
      setLifting(true);
      // Announce as the curtain STARTS to lift, so the hero rises into the gap
      // rather than popping in after it has cleared.
      document.documentElement.dataset.avnLoaded = "1";
      window.dispatchEvent(new Event("avn:loaded"));
      // Whatever the visitor did behind the curtain, the reveal starts at the top.
      window.scrollTo(0, 0);
    };

    // The failsafe. Fires regardless of tab visibility or rAF.
    const ceiling = setTimeout(finish, CEILING_MS);

    // Motion off: no count animation at all. `pct` stays 0 and the rendered
    // value is derived below — setting it here would be a synchronous setState
    // in an effect body for a value that was never going to change.
    if (reduce) {
      holdTimer = setTimeout(finish, 400);
      return () => {
        clearTimeout(ceiling);
        clearTimeout(holdTimer);
      };
    }

    let pageLoaded = document.readyState === "complete";
    const onLoad = () => {
      pageLoaded = true;
    };
    window.addEventListener("load", onLoad);

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t >= 1 && pageLoaded) {
        holdTimer = setTimeout(finish, HOLD_AFTER_COUNT);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(ceiling);
      clearTimeout(holdTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [reduce]);

  if (gone) return null;

  const shown = reduce ? 100 : pct;
  const slide = { duration: 0.95, ease: [0.76, 0, 0.24, 1] as const };

  return (
    <div
      role="progressbar"
      aria-label="Loading Audio Visual Nation"
      aria-valuenow={shown}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed inset-0 z-100"
      /* Once it starts lifting it must stop swallowing clicks, or the first
         second of the hero is dead to the pointer. */
      style={{ pointerEvents: lifting ? "none" : "auto" }}
    >
      {/* Panel behind — the blue one. Leaves fractionally later, so the two
          reads as one curtain with weight rather than two divs moving. */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-signal-deep"
        initial={reduce ? false : { y: 0 }}
        animate={reduce ? { opacity: lifting ? 0 : 1 } : { y: lifting ? "-100%" : "0%" }}
        transition={reduce ? { duration: 0.3 } : { ...slide, delay: lifting ? 0.14 : 0 }}
        onAnimationComplete={() => lifting && setGone(true)}
      />

      {/* Front panel — black, and everything you read sits on it. */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-between bg-ground px-6 py-6 md:px-10 md:py-10"
        initial={reduce ? false : { y: 0 }}
        animate={reduce ? { opacity: lifting ? 0 : 1 } : { y: lifting ? "-100%" : "0%" }}
        transition={reduce ? { duration: 0.3 } : slide}
      >
        <div className="flex items-start justify-between gap-6">
          <p className="mono text-ink">Audio Visual Nation</p>
          <p className="mono text-right text-ink-muted">AV Staffing · Nationwide</p>
        </div>

        {/* The count. Anton, absurd, bottom-right — the one loud thing here. */}
        <div className="flex items-end justify-between gap-6">
          <CyclingWord active={!lifting} />
          <p className="scream-figure leading-none text-ink tabular-nums">
            {String(shown).padStart(3, "0")}
          </p>
        </div>

        {/* The rule fills with the count. Same instrument as SceneProgress
            further down the page, so the loader is part of the same system
            rather than a splash screen bolted on the front. */}
        <div aria-hidden className="mt-6 h-px w-full bg-rule">
          <motion.div
            className="h-px w-full origin-left bg-signal"
            style={{ scaleX: shown / 100 }}
          />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Service names ticking over behind the counter. Uses the same list the hero
 * ribbons run, so the loader is already speaking the page's vocabulary before
 * the page arrives.
 */
const WORDS = hero.ribbon
  .split("·")
  .map((w) => w.trim())
  .filter(Boolean);

function CyclingWord({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!active || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 190);
    return () => clearInterval(id);
  }, [active, reduce]);

  return (
    <p aria-hidden className="mono text-signal-hot">
      {WORDS[i]}
    </p>
  );
}

/**
 * True once the curtain has begun to lift.
 *
 * The DOM attribute is the store and the event is the subscription, so this is
 * exactly what useSyncExternalStore is for — and unlike an effect that seeds
 * state, it reads the current value on every render. That matters: a component
 * mounting after the curtain has already gone still gets `true` immediately
 * instead of flashing its pre-entrance state for a frame.
 *
 * The third argument is the server snapshot. It must be `false` or hydration
 * mismatches.
 */
const subscribe = (cb: () => void) => {
  window.addEventListener("avn:loaded", cb);
  return () => window.removeEventListener("avn:loaded", cb);
};

export function useLoaded() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.avnLoaded === "1",
    () => false,
  );
}
