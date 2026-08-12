"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

/**
 * THE CURSOR. Two layers, two jobs — see `.cursor-glow` / `.cursor-core` in
 * globals.css for the paint and for why the two blend modes differ.
 *
 *   glow  a screen-blended blob of signal that squashes toward its travel
 *   core  a difference-blended white dot that opens into a ring, and holds the ↗
 *
 * The first cut was the glow alone: the gate's follow spot, moved onto the page.
 * It could not be seen on the bright half of the site, because screen over white
 * is white. The core is what makes a cursor a cursor; the glow is what makes it
 * this site's.
 *
 * Three modes, and the split is the one rule from DIRECTION.md that governs here:
 * the `↗` means "there is somewhere to go", so only links and buttons get the
 * glyph. Headings, decks and captions open the ring and bloom the glow — every
 * hover answers, and none of them claims to be clickable.
 *
 * This is the only window-level pointer listener in the repo. The four existing
 * pointer effects (the gate spot, the hero's magnet, the get-started swim) use
 * React `onPointerMove` because they track inside one element; a cursor cannot.
 * It is not a scroll listener, so the one-motion-system rule stands.
 *
 * Nothing renders per frame: the pointer writes to motion values, and the only
 * React state is the three-way mode, which changes on element boundaries.
 */

/** Snappier than the gate's spot — this IS the pointer, so the lag has to read
    as weight rather than as latency. */
const LAG = { stiffness: 240, damping: 26, mass: 0.5 } as const;
const SIZING = { stiffness: 320, damping: 26, mass: 0.4 } as const;

/** Of the 220px glow box: 121px at rest, 275px over a title, 187px over a link. */
const GLOW = { idle: 0.55, wide: 1.25, link: 0.85 } as const;

/** Of the 100px core box: a 14px dot, a 78px ring, a 52px ring around the glyph. */
const RING = { idle: 0.14, wide: 0.78, link: 0.52 } as const;

/** border-box, so 50 closes the circle into a solid dot and 2 leaves a ring. */
const BORDER = { idle: 50, wide: 2, link: 2 } as const;

/** Pointer speed that saturates the squash, px/s. A fast flick clears this. */
const SQUASH_MAX = 1800;

/** Below this the blob is effectively still, and atan2 on noise would spin it. */
const ANGLE_FLOOR = 60;

/** Tested first: links wrap headings (where-we-work's frame captions). */
const LINK = 'a[href], button, [role="button"]';

/** The display registers, plus an opt-in for anything a future scene adds. */
const WIDE =
  'h1, h2, h3, .scream, .scream-h2, .scream-stage, .display-index, .deck, [data-cursor="wide"]';

type Mode = keyof typeof GLOW;

export function Cursor() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("idle");

  // Parked off-screen, which is also the touch resting state: a touch pointer
  // never writes to these, so on a phone there is simply nothing to see.
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, LAG);
  const sy = useSpring(y, LAG);

  // Velocity of the SPRUNG value, not the raw one. The spring is the smoothing;
  // springing a spring only adds lag.
  const vx = useVelocity(sx);
  const vy = useVelocity(sy);

  const glow = useSpring(GLOW.idle, SIZING);
  const ring = useSpring(RING.idle, SIZING);
  useEffect(() => {
    glow.set(GLOW[mode]);
    ring.set(RING[mode]);
  }, [mode, glow, ring]);

  const speed = useTransform([vx, vy], ([a, b]: number[]) =>
    Math.min(Math.hypot(a, b) / SQUASH_MAX, 1),
  );

  // Held in a ref so a blob at rest keeps its last heading instead of chasing
  // the noise in a near-zero velocity.
  const heading = useRef(0);
  const angle = useTransform([vx, vy], ([a, b]: number[]) => {
    if (Math.hypot(a, b) > ANGLE_FLOOR) heading.current = (Math.atan2(b, a) * 180) / Math.PI;
    return heading.current;
  });

  // Stretch along the direction of travel, squeeze across it — volume roughly
  // held, which is what makes it read as a blob and not a growing ellipse. The
  // glow squashes and the core does not: one is the blob, the other is the
  // pointer, and a deforming ring reads as a rendering fault rather than as
  // weight.
  const scaleX = useTransform([glow, speed], ([g, s]: number[]) => g * (1 + s * 0.55));
  const scaleY = useTransform([glow, speed], ([g, s]: number[]) => g * (1 - s * 0.33));

  // Written out explicitly rather than handed to motion as separate style props:
  // scale must apply BEFORE rotate, or the ellipse stays locked to the X axis
  // and the squash points the wrong way at every heading but 0.
  const paint = useMotionTemplate`rotate(${angle}deg) scale(${scaleX}, ${scaleY})`;

  useEffect(() => {
    if (reduce) return;

    // Added here, not in the markup, so `cursor: none` only ever applies once
    // this component is alive to draw a replacement.
    const root = document.documentElement;
    root.classList.add("blob-cursor");

    let arrived = false;

    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      if (arrived) {
        x.set(e.clientX);
        y.set(e.clientY);
      } else {
        // First sighting: jump, don't spring. Otherwise the cursor flies in from
        // its off-screen park across the whole viewport.
        arrived = true;
        x.jump(e.clientX);
        y.jump(e.clientY);
      }
    }

    // `pointerover` bubbles where `pointerenter` does not, and it fires on every
    // element boundary — so it self-corrects and needs no matching `pointerout`.
    // Re-setting the same mode is a React bailout, so the churn is free.
    function over(e: PointerEvent) {
      const t = e.target;
      if (!(t instanceof Element)) return;
      setMode(t.closest(LINK) ? "link" : t.closest(WIDE) ? "wide" : "idle");
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });

    return () => {
      root.classList.remove("blob-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [reduce, x, y]);

  if (reduce) return null;

  return (
    <>
      <motion.div aria-hidden className="cursor-glow" style={{ x: sx, y: sy }}>
        <motion.span className="cursor-glow-paint" style={{ transform: paint }} />
      </motion.div>

      <motion.div aria-hidden className="cursor-core" style={{ x: sx, y: sy }}>
        <motion.span className="cursor-ring" style={{ scale: ring, borderWidth: BORDER[mode] }} />
        {/* The same 8px entry from the left as `.arrow-appear`, at the ring's own
            150ms — the glyph and the ring it sits in have to arrive together. */}
        <motion.span
          className="cursor-arrow"
          animate={mode === "link" ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
          transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
        >
          ↗
        </motion.span>
      </motion.div>
    </>
  );
}
