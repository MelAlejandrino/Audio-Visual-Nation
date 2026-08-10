"use client";

import { motion, useReducedMotion, useTransform } from "motion/react";
import { useSceneProgress } from "@/components/motion";

/**
 * The spectacle layer — bloom, haze, vignette, marquee.
 *
 * Everything the previous direction banned outright (PLAN.md §25), built as a
 * proper lighting rig rather than sprinkled effects. The rules it still keeps:
 *
 *   - Every element here is aria-hidden and pointer-events-none. None of it
 *     carries meaning, none of it can be tabbed to, none of it can be clicked.
 *   - JS drives transform and opacity only. The gradients themselves are static
 *     paint declared in globals.css.
 *   - The paint survives reduced motion; the movement does not. A visitor with
 *     motion off still gets a lit stage, just a still one.
 *
 * There is deliberately nothing here that flashes. A scroll-driven strobe was
 * built and then cut with the scenes it punctuated; if one ever comes back it
 * needs the WCAG 2.3.1 luminance budget worked out before it ships, not after.
 */

/* -------------------------------------------------------------------------- */
/* Bloom / Haze / Vignette — static paint                                      */
/* -------------------------------------------------------------------------- */

/**
 * Light blooming out from a point. Scrubs its scale against scene progress so
 * the stage brightens as a scene resolves and dims as it leaves.
 */
export function Bloom({
  className = "",
  range = [0, 1],
  scale = [0.85, 1.15],
  opacity = [0.6, 1],
}: {
  className?: string;
  range?: [number, number];
  scale?: [number, number];
  opacity?: [number, number];
}) {
  const progress = useSceneProgress();
  const reduce = useReducedMotion();
  const p = useTransform(progress, range, [0, 1], { clamp: true });
  const s = useTransform(p, [0, 1], scale);
  const o = useTransform(p, [0, 1], opacity);

  return (
    <motion.span
      aria-hidden
      className={`bloom ${className}`}
      style={reduce ? { opacity: opacity[1] } : { scale: s, opacity: o }}
    />
  );
}

/** Atmosphere. A soft wash off the top of a stage. */
export function Haze({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`haze ${className}`} />;
}

/** Darkens the stage edges so a full-bleed plate does not end in a hard line. */
export function Vignette({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`vignette ${className}`} />;
}

/* -------------------------------------------------------------------------- */
/* Marquee                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Ghost type running the floor of the stage at a constant rate.
 *
 * HERO ONLY. It was on four scenes and became wallpaper — a watermark you stop
 * seeing is just noise behind the type that matters.
 *
 * ponytail: no scroll-velocity boost. It had one, and velocity is a noisy signal
 * — every pixel of boost is also a pixel of jitter, which is what got this cut
 * the first time. A plain linear loop is the whole component now. If a lean into
 * the scroll is ever wanted again, transform scroll *position*, not velocity.
 *
 * The children are duplicated because the loop travels exactly -50%; the second
 * copy is what occupies the space the first vacates. Both are aria-hidden at
 * the wrapper.
 */
export function Marquee({
  children,
  className = "",
  duration = 34,
  reverse = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Seconds for one full pass. Higher is slower. */
  duration?: number;
  reverse?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className={`ghost absolute ${className}`}>
      {reduce ? (
        children
      ) : (
        <motion.div
          className="flex w-max"
          animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
          transition={{ duration, ease: "linear", repeat: Infinity }}
        >
          <span className="shrink-0 pr-[0.3em]">{children}</span>
          <span className="shrink-0 pr-[0.3em]">{children}</span>
        </motion.div>
      )}
    </div>
  );
}

