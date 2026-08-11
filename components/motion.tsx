"use client";

import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { createContext, useCallback, useContext, useRef } from "react";
import type { Media } from "@/lib/content";

/**
 * The motion system. One authoritative engine — Framer Motion for every
 * transform, Lenis for scroll smoothing (components/SmoothScroll.tsx).
 * Nothing here uses raw scroll listeners, CSS scroll timelines, or a second
 * animation library. PLAN.md §33.
 *
 * Every scrubbed value passes through a spring, so motion trails the scroll
 * position instead of being welded to it (§23). Every component checks
 * useReducedMotion() and renders the settled state when motion is off.
 */

/**
 * Snappier and slightly under-damped compared to the editorial build: things
 * arrive fast and overshoot a hair before settling. That overshoot is the whole
 * difference between "a page animating" and "a page reacting".
 */
const SPRING = { stiffness: 260, damping: 30, mass: 0.35, restDelta: 0.0005 } as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Heavily damped, because raw scroll velocity is not a smooth signal — it is a
 * noisy derivative, and under Lenis it oscillates as the smoothing settles.
 * Bound anything visible to it too tightly and the result reads as jitter
 * rather than momentum. This is deliberately slower than it "needs" to be:
 * the eye reads a marquee's speed change over ~200ms, not per frame.
 */
const VELOCITY_SPRING = { stiffness: 34, damping: 44, mass: 1.1, restDelta: 0.01 } as const;

/** Progress of the enclosing pinned scene, 0 → 1 across its pinned window. */
const SceneProgressCtx = createContext<MotionValue<number> | null>(null);

/**
 * A pinned scene: a tall track that owns the timeline, with a sticky viewport
 * inside it. Children read the track's progress from context, so a scene's
 * internal composition can change while the viewport stays put.
 *
 * Height comes from the caller's className (e.g. `h-[240svh]`); the scene stays
 * pinned for that height minus one viewport.
 *
 * This used to reserve the tail of its track as runway for a Curtain wiping the
 * next section over the top of it. A four-beat page has no join that needs one,
 * so the curtain, the reservation and the ResizeObserver that measured it are
 * all gone — progress is now just the track's own scroll, sprung.
 */
export function SceneTrack({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, SPRING);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <SceneProgressCtx.Provider value={smooth}>{children}</SceneProgressCtx.Provider>
    </div>
  );
}

export function ScenePin({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`sticky top-0 h-[100svh] overflow-clip ${className}`}>{children}</div>
  );
}

/** Falls back to a dead motion value outside a SceneTrack. */
export function useSceneProgress() {
  const fallback = useMotionValue(0);
  return useContext(SceneProgressCtx) ?? fallback;
}

/**
 * Smoothed scroll velocity, normalised to roughly -1 → 1 and clamped.
 *
 * This is what makes the page feel driven rather than played back: the marquee
 * runs faster when you scroll faster, the hero type splits chromatically under
 * acceleration, plates shear slightly into the direction of travel. Nothing
 * here is required to read the page — it is all amplitude on top of a settled
 * state, which is why every consumer drops it under reduced motion.
 *
 * ponytail: one global velocity value, not per-scene. A scene that wanted its
 * own (a shelf reacting to horizontal travel, say) would need its own
 * useVelocity on the relevant progress value — cheap to add, nothing needs it.
 */
export function useScrollVelocity() {
  const { scrollY } = useScroll();
  const raw = useVelocity(scrollY);
  const smooth = useSpring(raw, VELOCITY_SPRING);
  // 2500 px/s is about as fast as a trackpad fling gets; past that it saturates.
  return useTransform(smooth, [-2500, 0, 2500], [-1, 0, 1], { clamp: true });
}

/**
 * Scroll-scrubbed layer transform — the primitive for content inside pinned
 * scenes. Maps a slice of scene progress (`range`) onto y/x/scale/opacity.
 *
 * Element-crossing primitives (whileInView, useScroll with viewport offsets)
 * freeze inside pinned stages. SceneLayer reads scene progress from context
 * instead, so it works everywhere. §13.3, §33.2.
 *
 * Outside a pinned scene it renders static and fully visible — safe to reuse.
 */
export function SceneLayer({
  children,
  as = "div",
  range = [0, 1],
  y: yRange,
  x: xRange,
  opacity,
  className = "",
  style: extraStyle,
}: {
  children: React.ReactNode;
  as?: "div" | "span";
  range?: [number, number];
  y?: [number, number];
  x?: [number, number];
  opacity?: [number, number];
  className?: string;
  style?: React.CSSProperties;
}) {
  const source = useSceneProgress();
  const reduce = useReducedMotion();

  /**
   * No spring here. SceneTrack already runs scene progress through one, so a
   * second spring per layer was springing a spring — redundant smoothing that
   * only added lag between the scrollbar and the layer. Read the scrubbed value
   * directly; the smoothing that makes it feel driven rather than welded to the
   * scroll position already happened upstream.
   */
  const p = useTransform(source, range, [0, 1], { clamp: true });
  const my = useTransform(p, [0, 1], yRange ? [yRange[0], yRange[1]] : [0, 0]);
  const mx = useTransform(p, [0, 1], xRange ? [xRange[0], xRange[1]] : [0, 0]);
  const mo = useTransform(p, [0, 1], opacity ?? [1, 1]);
  const vis = useTransform(mo, (v) => (v < 0.02 ? "hidden" : "visible"));

  if (reduce) {
    return as === "span" ? (
      <span className={className} style={extraStyle}>{children}</span>
    ) : (
      <div className={className} style={extraStyle}>{children}</div>
    );
  }

  const MotionTag = as === "span" ? motion.span : motion.div;

  return (
    <MotionTag
      className={className}
      style={{
        ...extraStyle,
        y: my,
        x: mx,
        opacity: mo,
        visibility: vis,
      }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Scroll-linked parallax for content that is NOT inside a pinned scene.
 *
 * Travels as the element crosses the viewport, and is fully visible the whole
 * time — this displaces content, it never reveals it. Pair it with Reveal when
 * something needs both an arrival and a drift.
 *
 * Spring the scroll progress FIRST, then transform it — the same order as
 * SceneTrack and Plate. It is the one pattern in this file that is known good
 * everywhere it is used; the inverse (transform, then spring the result) is
 * worth avoiding simply because nothing here needs it.
 *
 * Dev note: after a hot reload while scrolled deep, a Drift can read its
 * progress as already 1 and sit at the end of its range. That is a remount
 * artifact, not a bug — reload the page before concluding parallax is broken.
 */
export function Drift({
  children,
  y = [50, -50],
  x,
  className = "",
}: {
  children: React.ReactNode;
  /** Travel in px across the element's full viewport crossing. */
  y?: [number, number];
  x?: [number, number];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, SPRING);
  const my = useTransform(smooth, [0, 1], y);
  const mx = useTransform(smooth, [0, 1], x ?? [0, 0]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y: my, x: mx }}>
      {children}
    </motion.div>
  );
}

/** The machine layer: 11px mono, uppercase, one size everywhere. */
export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`mono text-ink-muted ${className}`}>{children}</p>;
}

/**
 * Masked line reveal — each line rises out of its own mask, staggered.
 * Reversible: leaving the viewport puts the lines back, so scrolling up
 * undoes exactly what scrolling down did (§25).
 *
 * When `scene` is true, uses SceneLayer scrubbed against scene progress
 * (for use inside pinned stages). Otherwise uses whileInView for flowing
 * content. §33.3.
 */
export function Lines({
  lines,
  as = "h2",
  className = "",
  italicFrom,
  scene = false,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  italicFrom?: number;
  scene?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;

  // Stable identity: an inline callback ref is a new function every render, so
  // React detaches and reattaches it on each pass and the observer can be set
  // up against a null element.
  const heading = useRef<HTMLElement | null>(null);
  const setHeading = useCallback((node: HTMLElement | null) => {
    heading.current = node;
  }, []);
  const inView = useInView(heading, { once: true, margin: "0px 0px -8% 0px" });

  if (scene) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span className="line-mask" key={line + i}>
            <SceneLayer
              as="span"
              /* Lands early in the pin. A late range leaves an empty slot where
                 the heading belongs for the first third of the scene, which
                 reads as a broken layout rather than as anticipation. */
              range={[i * 0.035, 0.13 + i * 0.035]}
              y={[150, 0]}
              className="block"
              style={{
                fontStyle: italicFrom !== undefined && i >= italicFrom ? "italic" : undefined,
              }}
            >
              {line}
            </SceneLayer>
          </span>
        ))}
      </Tag>
    );
  }

  /**
   * Two things this has to get right, both learned the hard way:
   *
   * 1. The observer MUST sit on the heading, never on the line spans. A line
   *    starts translated 105% down, which puts it entirely outside its own
   *    overflow:hidden mask — and IntersectionObserver clips against ancestor
   *    overflow, so a span's intersection ratio is exactly 0 and an observer on
   *    it never fires at all.
   * 2. An explicit `useInView` boolean, not whileInView + staggerChildren.
   *    Variant propagation through the plain mask spans stranded headings
   *    part-way through the reveal on anchor jumps — permanently, since the
   *    animation never resumed. A plain boolean driving `animate` is
   *    deterministic: whatever the scroll does, the settled state is reachable.
   *
   * `once` because a reveal latches; only scrubbed motion reverses.
   */
  return (
    <Tag ref={setHeading} className={className}>
      {lines.map((line, i) => (
        <span className="line-mask" key={line + i}>
          <motion.span
            className="block"
            style={{
              fontStyle: italicFrom !== undefined && i >= italicFrom ? "italic" : undefined,
            }}
            initial={reduce ? false : { y: "105%" }}
            animate={reduce ? undefined : { y: inView ? "0%" : "105%" }}
            transition={{ duration: 0.95, ease: EASE_OUT, delay: inView ? i * 0.09 : 0 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Block reveal for everything that is not a display heading — eyebrows, body
 * copy, captions, metadata, list rows. The block slides up out of its own mask,
 * the same gesture as the headline lines, so the page has one reveal vocabulary
 * rather than a headline treatment plus a generic fade for everything else.
 *
 * `delay` is what keeps it from reading as fade-up-everything: items in a group
 * arrive in sequence, and a group arrives after the heading it belongs to.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  mask = true,
}: {
  children: React.ReactNode;
  as?: "div" | "p" | "li" | "span";
  delay?: number;
  className?: string;
  /**
   * Set false for anything whose contents move on hover. The mask is
   * `overflow: hidden`, so it clips a horizontal hover slide as readily as it
   * clips the vertical reveal — the unmasked variant travels a shorter distance
   * on opacity alone instead.
   */
  mask?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  const transition = { duration: mask ? 0.8 : 0.6, ease: EASE_OUT, delay: inView ? delay : 0 };

  if (!mask) {
    return (
      <motion.div
        ref={setRef as React.Ref<HTMLDivElement>}
        className={className}
        initial={reduce ? false : { y: 18, opacity: 0 }}
        animate={reduce ? undefined : { y: inView ? 0 : 18, opacity: inView ? 1 : 0 }}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <Tag ref={setRef} className={className}>
      <span className="line-mask block">
        <motion.span
          className="block"
          initial={reduce ? false : { y: "115%", opacity: 0 }}
          animate={reduce ? undefined : { y: inView ? "0%" : "115%", opacity: inView ? 1 : 0 }}
          transition={transition}
        >
          {children}
        </motion.span>
      </span>
    </Tag>
  );
}

/**
 * A structural 1px rule that draws in from the left.
 *
 * These are load-bearing, not decoration: this system expresses depth through
 * line work and tonal steps rather than shadows, and content anchored to a rule
 * stops reading as an object floating in whitespace. Slowest thing on screen
 * (900ms) so it settles after the content it frames.
 */
export function Rule({
  className = "",
  delay = 0,
  tone = "rule",
}: {
  className?: string;
  delay?: number;
  tone?: "rule" | "ink" | "inverse" | "signal" | "hot";
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback((node: HTMLDivElement | null) => {
    ref.current = node;
  }, []);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });

  const tones = {
    rule: "bg-rule",
    ink: "bg-ink/25",
    inverse: "bg-on-inverse/20",
    signal: "bg-signal",
    hot: "bg-signal-hot",
  } as const;

  return (
    <motion.div
      ref={setRef}
      aria-hidden
      className={`h-px w-full origin-left ${tones[tone]} ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      animate={reduce ? undefined : { scaleX: inView ? 1 : 0 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay: inView ? delay : 0 }}
    />
  );
}

/**
 * A rectangular production plate. Full-bleed or framed, never a rounded card,
 * never shadowed.
 *
 * `settle` scrubs 1.12 → 1.00 → 1.12 so the image is largest at the edges of
 * its pass and resolves in the middle — not a constant zoom.
 * `drift` translates an oversized image behind a fixed frame for parallax.
 *
 * Structure note: the sized element is the OUTER wrapper and the crop is an
 * inset child. That inversion is what lets `bloom` put light outside the frame —
 * a plate that clipped its own glow would just be a rectangle with a bright
 * edge. Sizing behaviour for callers is unchanged; className still lands on the
 * element that defines the box.
 *
 * DO NOT pass `absolute` in className. The wrapper hardcodes `relative`, the two
 * position utilities collide in the cascade, and the plate silently collapses to
 * zero height — no error, just an invisible image. Wrap it in a positioned div
 * and give the plate `h-full w-full` instead.
 */
export function Plate({
  media,
  className = "",
  sizes,
  priority = false,
  motion: mode = "settle",
  dy = "8%",
  overhang = 14,
  driftWindow = 100,
  hoverZoom = false,
  bloom = false,
  grade = "cool",
  shear,
  focus,
  children,
}: {
  media: Media;
  className?: string;
  sizes: string;
  priority?: boolean;
  motion?: "settle" | "drift" | "none";
  dy?: string;
  /**
   * Percent the drifting image extends past the crop on EACH side. It is the
   * budget the parallax spends: the image is `100 + 2 × overhang` percent tall,
   * and `dy` is a percent of *that*, so the travel in panel terms is
   * `dy × (1 + 2 × overhang/100)`. Keep that product comfortably below
   * `overhang` or the crop exposes ground at the extremes.
   *
   * Worked example — Services runs overhang 26, dy 15%: image is 152% tall,
   * travel is 15 × 1.52 = 22.8% of the panel each way against a 26% margin. Safe,
   * with ~3% spare.
   *
   * **OVERHANG IS A ZOOM CONTROL, NOT JUST A MARGIN — this is the trap.** The
   * crop is `100vw` wide by `(100 + 2 × overhang)%` of the element tall, and the
   * media fills it with `object-cover`. Past the point where that box is taller
   * than the source's aspect ratio allows, cover starts scaling by HEIGHT, and
   * every extra percent of overhang crops the sides in. On a 16:9 clip in a
   * 1440×900 window over a 60svh panel: overhang 26 is ~1.02x, 40 is 1.20x, 60
   * is **1.47x** — nearly half the frame gone. Raising overhang to buy travel
   * pays for it in composition, and that bill arrives on desktop first.
   *
   * So: to move the image FURTHER, raise overhang. To move it FASTER, use
   * `window` — it costs nothing.
   */
  overhang?: number;
  /**
   * The share of the element's crossing, in percent, that the drift is spread
   * over. 100 (default) is the full crossing: viewport height + element height.
   *
   * THIS IS THE RATE KNOB, and it is the free one. Travel is a distance; what
   * reads as parallax is distance ÷ scroll, and the full crossing is ~1.5 screens
   * of scroll on a 60svh band — enough to dilute a large travel into a movement
   * nobody notices. Narrowing the window keeps the same travel and spends it over
   * less scroll, with no change to the crop and therefore no zoom.
   *
   * The cost is at the ends: outside the window the image is clamped, so the
   * element enters and leaves holding still. Keep it above ~70 or the panel is
   * visibly frozen for the first half of its life on screen.
   *
   * Named `driftWindow`, not `window`, only so nothing in this component ever
   * shadows the global.
   */
  driftWindow?: number;
  /** Grows inside its own crop when an ancestor `.group` is hovered. */
  hoverZoom?: boolean;
  /** Spills signal-blue light past the crop. Costs a screen-blend layer. */
  bloom?: boolean;
  /** `cool` sits the image into the black ground; `hot` lets it be the subject. */
  grade?: "cool" | "hot";
  /** Shears into the direction of scroll travel. Degrees at full velocity. */
  shear?: number;
  /**
   * object-position. Lets one photograph be cropped differently in two places —
   * the difference between a reused image and an obviously repeated one.
   */
  focus?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  /**
   * `driftWindow` 100 gives exactly `["start end", "end start"]` — the full
   * crossing — so the default is unchanged for every caller that ignores it.
   * Anything less pulls both edges in symmetrically, compressing the same travel
   * into less scroll without touching the crop.
   */
  const inset = (100 - driftWindow) / 2;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${100 - inset}%`, `end ${inset}%`],
  });
  const smooth = useSpring(scrollYProgress, SPRING);
  const velocity = useScrollVelocity();

  const y = useTransform(smooth, [0, 1], [`-${dy}`, dy]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.12, 1, 1.12]);
  const skewY = useTransform(velocity, (v) => (shear ? v * shear : 0));

  const drifting = mode === "drift" && !reduce;
  const settling = mode === "settle" && !reduce;
  const shearing = shear !== undefined && !reduce;

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      style={shearing ? { skewY } : undefined}
    >
      {bloom ? <span aria-hidden className="bloom -inset-[12%] z-0" /> : null}

      <div className="absolute inset-0 overflow-clip bg-ground-3">
        <motion.div
          className={`absolute ${drifting ? "inset-x-0" : "inset-0"}`}
          style={
            drifting
              ? { y, top: `-${overhang}%`, height: `${100 + overhang * 2}%` }
              : undefined
          }
        >
          <motion.div className="absolute inset-0" style={settling ? { scale } : undefined}>
            {/* ponytail: extension by file suffix, not a `kind` field — every
                caller already passes a Media and a video plate is still a
                plate: same crop, same drift, same grade, same scrims. A silent
                video carries no information the panel's heading doesn't, so it
                is decorative and takes `aria-hidden` rather than alt text.

                THE POSTER IS THE LOADING STRATEGY. With `media.poster` set the
                plate is fully composed from a still an order of magnitude smaller
                than the clip, and `preload="none"` means the clip itself is not
                fetched until the browser decides to autoplay it — which it only
                does on screen. That is what keeps nine 1080p panels off the
                initial load. Under reduced motion
                `autoPlay` is off, so the still is all that ever loads: the
                settled state is visible and costs nothing. Without a poster we
                fall back to `preload="metadata"` so a first frame still appears
                rather than an empty ground. */}
            {media.src.endsWith(".mp4") ? (
              <video
                src={media.src}
                poster={media.poster}
                autoPlay={!reduce}
                muted
                loop
                playsInline
                preload={media.poster ? "none" : "metadata"}
                aria-hidden
                style={focus ? { objectPosition: focus } : undefined}
                className={`absolute inset-0 h-full w-full ${
                  grade === "hot" ? "graded-hot" : "graded"
                } object-cover ${hoverZoom ? "plate-zoom" : ""}`}
              />
            ) : (
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes={sizes}
                priority={priority}
                style={focus ? { objectPosition: focus } : undefined}
                className={`${grade === "hot" ? "graded-hot" : "graded"} object-cover ${
                  hoverZoom ? "plate-zoom" : ""
                }`}
              />
            )}
          </motion.div>
        </motion.div>
        {children}
      </div>
    </motion.div>
  );
}

/** 1px rule that fills as the enclosing pinned scene advances. */
export function SceneProgressRule({ className = "" }: { className?: string }) {
  const progress = useSceneProgress();
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className={`h-px w-full bg-rule ${className}`}>
      <motion.div
        className="h-px w-full origin-left bg-signal"
        style={{ scaleX: reduce ? 1 : progress }}
      />
    </div>
  );
}

/** Alias — scenes import this name. */
export { SceneProgressRule as SceneProgress };
