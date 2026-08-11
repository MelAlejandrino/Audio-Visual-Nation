"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useLoaded } from "@/components/Loader";
import { SceneTrack } from "@/components/motion";
import { Haze, Marquee, Vignette } from "@/components/spectacle";
import { cta, hero, img } from "@/lib/content";

/**
 * 01 — The stage, before anyone has told it to behave.
 *
 * The wordmark is dead centre and enormous, and everything else is chaos
 * arranged around it: a concert loop, an exploded contact sheet of production
 * stills, and a marquee running the floor.
 *
 * NOTHING RUNNING CROSSES THE MARK. Two diagonal ribbons used to slash behind the
 * wordmark and were cut — a loop of text through the headline competes with it
 * instead of framing it. The marquee survives because it stays on the floor,
 * clear of the type. It also lost its scroll-velocity boost, for the same reason
 * the wordmark lost its RGB split: velocity-driven type reads as jitter.
 *
 * WHY IT HOLDS TOGETHER. Chaos in a layout works when exactly one thing is
 * stable. Here that is the wordmark: perfectly centred, perfectly symmetrical,
 * never rotated, never parallaxed at more than a token rate. Every other layer
 * is off-axis, off-centre and moving. Rotate the mark too and the composition
 * stops reading as designed and starts reading as broken.
 *
 * THE PLATES CLEAR THE CENTRE. `PLOT` positions are deliberately pushed to the
 * edges — the mark needs an unlit corridor through the middle or the type sits
 * on photographic noise and loses contrast. Nothing bright crosses the middle
 * third.
 *
 * INTERACTION. Pointer position drives every layer at its own depth, so the
 * whole stage swims against the cursor the moment you move — the "first visit
 * looks alive" requirement, without needing a scroll or a click. Depth is
 * literal: the wordmark counter-swims 8px, the plates up to 68px. Touch devices
 * get the entrance, the idle float and the scroll motion but no pointer swim,
 * which is correct — there is no pointer to swim against.
 */

/** Exploded contact sheet. `d` is depth: the pointer-parallax multiplier. */
const PLOT = [
  { media: img.lighting, cls: "left-[2%] top-[9%] w-[20vw] max-w-[15rem] aspect-4/3", rot: -9, d: 34, o: 0.5 },
  { media: img.camera, cls: "right-[4%] top-[6%] w-[16vw] max-w-[12rem] aspect-3/4", rot: 6, d: 46, o: 0.42 },
  { media: img.console, cls: "left-[-3%] top-[46%] w-[17vw] max-w-[13rem] aspect-16/9", rot: 4, d: 58, o: 0.55 },
  { media: img.controlRoom, cls: "right-[-2%] top-[42%] w-[19vw] max-w-[14rem] aspect-4/3", rot: -7, d: 52, o: 0.45 },
  { media: img.crew, cls: "left-[9%] bottom-[6%] w-[15vw] max-w-[11rem] aspect-3/4", rot: 8, d: 68, o: 0.38 },
  { media: img.cameraEvent, cls: "right-[10%] bottom-[4%] w-[18vw] max-w-[13rem] aspect-16/9", rot: -5, d: 62, o: 0.48 },
];

const SWIM = { stiffness: 110, damping: 26, mass: 0.7 } as const;

export function HeroScene() {
  const reduce = useReducedMotion();
  /**
   * Gates the entrance on the curtain. Without it the whole load-in plays out
   * behind an opaque loader and the reveal uncovers a scene that already
   * happened.
   *
   * Only the two dramatic layers are gated — the wordmark and the plates. The
   * smaller furniture (tagline, CTAs, metadata) settles behind the curtain on
   * its own, so when the curtain clears the stage is dressed and the big
   * elements arrive last. Gating all twelve would just be twelve conditions.
   */
  const loaded = useLoaded();

  // Normalised pointer, -1 → 1 on each axis, sprung so the stage glides rather
  // than snaps. Springs live at the top so every layer shares one animation.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, SWIM);
  const py = useSpring(rawY, SWIM);

  // Unconditional — these are hooks, so they cannot sit inside the reduce
  // ternary that decides whether to apply them.
  const markX = useTransform(px, [-0.5, 0.5], [8, -8]);
  const markY = useTransform(py, [-0.5, 0.5], [6, -6]);

  function swim(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <SceneTrack className="min-h-[100svh]">
      <section
        id="top"
        onPointerMove={swim}
        onPointerLeave={() => {
          rawX.set(0);
          rawY.set(0);
        }}
        className="relative flex min-h-[100svh] flex-col overflow-clip"
      >
        {/* THE ROOM. A live concert loop behind everything — the single biggest
            source of movement on the page, and the thing every other layer is
            lit against.

            The scrim is not optional. At full brightness the footage is a light
            source: the plates stop reading as separate objects and white type
            over a cutting camera loses contrast several times a second. Dimmed
            to ~38% it becomes the room instead.

            Decorative and silent — muted, aria-hidden, no captions needed. It
            never carries information, so nothing is lost if it fails to load,
            and `bg-ground` behind guarantees the stage is still black if it
            does.

            The 0.62 brightness and the 62% scrim together were checked against
            the whole clip, not one frame: worst-case luminance behind the
            wordmark is 0.049, so white type holds 10.6:1 at every frame. Raise
            either value and that needs re-measuring.

            ponytail: plays for the life of the page rather than pausing when
            scrolled past. Four sections, hero at the top — add an
            IntersectionObserver pause if the decode ever shows up in a profile. */}
        <div aria-hidden className="absolute inset-0 -z-40 overflow-clip bg-ground">
          <video
            className="h-full w-full scale-105 object-cover"
            style={{ filter: "saturate(0.85) contrast(1.15) brightness(0.62)" }}
            src="/stock-media/concert-stock.mp4"
            /* Motion off: hold the first frame. A looping concert video is
               exactly the kind of unrequested movement prefers-reduced-motion
               exists to stop, and the still frame keeps the art direction. */
            autoPlay={!reduce}
            loop
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
          />
          <span className="absolute inset-0 bg-ground/62" />
        </div>

        {/* A soft wash off the top of the stage. This used to exist to give the
            beams something to be visible in; with those gone it stays because
            it keeps the video from meeting the nav on a hard edge. */}
        <Haze className="-z-30" />

        {/* The contact sheet. Decorative: the same photography is captioned and
            legible in Services, so these carry empty alt. */}
        {PLOT.map((p, i) => (
          <SwimPlate key={i} {...p} px={px} py={py} index={i} reduce={!!reduce} loaded={loaded} />
        ))}

        <Vignette className="-z-10" />

        {/* Ghost type on the floor. Constant loop, no velocity boost — it is
            below the fold furniture, not something the scroll drives. */}
        <Marquee className="bottom-[-1.5%] left-0 text-[7vw] text-ink" duration={40}>
          Live events · Nationwide · Technical crews ·{" "}
        </Marquee>

        {/* The one stable thing. Centred, symmetrical, never rotated.
            Rises 56px into the gap as the curtain clears — the whole stage
            settling rather than each element arriving separately. */}
        <motion.div
          className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-6 pt-20 pb-4"
          initial={reduce ? false : { y: 56 }}
          animate={reduce ? undefined : { y: loaded ? 0 : 56 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.h1
            className="wordmark text-center text-ink"
            /* A token 8px of counter-swim. Enough that the mark is not welded
               to the viewport while the chaos moves behind it; small enough
               that it still reads as the fixed point of the composition. */
            style={reduce ? undefined : { x: markX, y: markY }}
          >
            {hero.wordmark.map((word, i) => (
              /* The horizontal drift lives on the MASK, not the inner span.
                 The mask is overflow-hidden — it exists to clip the vertical
                 reveal — so an x transform applied inside it gets clipped at
                 the line box and the letters shear away at the edges. */
              <WordLine key={word} word={word} index={i} px={px} loaded={loaded} reduce={!!reduce} />
            ))}
          </motion.h1>

          {/* The serif against all that Anton — the one quiet line on the stage. */}
          <Cue delay={0.62} loaded={loaded} reduce={!!reduce} className="mt-7 max-w-xl text-center">
            <p className="font-display text-2xl leading-tight text-ink md:text-4xl">
              We make the show <em>happen.</em>
            </p>
          </Cue>

          <Cue
            delay={0.78}
            loaded={loaded}
            reduce={!!reduce}
            mask={false}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4"
          >
            {/* signal-hot with near-black ink, not signal with white: light text
                on --signal is 3.8:1 and this is 11px. Inverted it is 7.1:1. */}
            <MagneticCta href={cta.primary.href} label={cta.primary.label} />
            <a
              href={cta.secondary.href}
              className="mono text-ink-muted transition-colors duration-150 hover:text-ink"
            >
              <span className="underline-reveal underline-retract">{cta.secondary.label}</span>{" "}
              <span className="arrow">↗</span>
            </a>
          </Cue>
        </motion.div>

        {/* The floor: technical metadata, on the fold rather than below it.
            These use Cue, NOT Reveal — Reveal triggers on viewport intersection
            with a -8% bottom margin, and this strip sits inside exactly that
            excluded band, so it never fired until the visitor scrolled. Every
            entrance in this scene hangs off the curtain instead. */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] shrink-0 px-6 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-rule-strong pt-4">
            <ul className="mono flex flex-wrap gap-x-8 gap-y-2 text-ink-muted">
              {hero.meta.map((m, i) => (
                <Cue as="li" key={m} delay={0.9 + i * 0.06} loaded={loaded} reduce={!!reduce}>
                  {m}
                </Cue>
              ))}
            </ul>
            <Cue delay={1.15} loaded={loaded} reduce={!!reduce}>
              <p className="mono text-ink-muted" aria-hidden>
                Scroll ↓
              </p>
            </Cue>
          </div>
        </div>
      </section>
    </SceneTrack>
  );
}

/**
 * A hero entrance, cued off the curtain rather than off the viewport.
 *
 * This exists because Reveal cannot be used here. Reveal fires on
 * IntersectionObserver with a `-8%` bottom margin — deliberately, so flowing
 * content further down the page arrives slightly before it reaches the fold.
 * But the hero fills the viewport, so its own floor strip sits *inside* that
 * excluded 8% and never intersects: the metadata simply never appeared until
 * the visitor scrolled. Nothing in a full-height first screen should be waiting
 * on a scroll that may never come.
 */
function Cue({
  children,
  delay = 0,
  loaded,
  reduce,
  mask = true,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  loaded: boolean;
  reduce: boolean;
  /** Set false when the contents move horizontally — a mask clips that too. */
  mask?: boolean;
  className?: string;
  as?: "div" | "li";
}) {
  const settled = { y: mask ? "0%" : 0, opacity: 1 };
  const held = mask ? { y: "115%", opacity: 0 } : { y: 18, opacity: 0 };
  const transition = { duration: mask ? 0.8 : 0.65, ease: [0.16, 1, 0.3, 1] as const, delay };

  if (!mask) {
    return (
      <motion.div
        className={className}
        initial={reduce ? false : held}
        animate={reduce ? undefined : loaded ? settled : held}
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <Tag className={className}>
      <span className="line-mask block">
        <motion.span
          className="block"
          initial={reduce ? false : held}
          animate={reduce ? undefined : loaded ? settled : held}
          transition={transition}
        >
          {children}
        </motion.span>
      </span>
    </Tag>
  );
}

/**
 * One line of the wordmark. Each drifts horizontally at its own rate, so the
 * mark has internal depth instead of moving as one rigid block — the middle
 * line leads, the outer two trail, which is enough to read as dimensional
 * without ever breaking the centred silhouette.
 */
function WordLine({
  word,
  index,
  px,
  loaded,
  reduce,
}: {
  word: string;
  index: number;
  px: ReturnType<typeof useSpring>;
  loaded: boolean;
  reduce: boolean;
}) {
  const throwPx = [10, 20, 13][index] ?? 12;
  const x = useTransform(px, [-0.5, 0.5], [throwPx, -throwPx]);

  return (
    <motion.span className="line-mask" style={reduce ? undefined : { x }}>
      <motion.span
        className="wordmark-wave block"
        /* Negative delay: the line starts part-way through the sweep instead of
           waiting for it, so the wave is already crossing the mark on the first
           frame and the three lines are offset from each other. */
        style={{ "--wave-delay": `${index * -1.7}s` } as React.CSSProperties}
        initial={reduce ? false : { y: "110%" }}
        animate={reduce ? undefined : loaded ? { y: "0%" } : { y: "110%" }}
        /* Load-in: the three lines slam down in sequence, timed to land just
           after the curtain has cleared them. */
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.28 + index * 0.11 }}
      >
        {word}
      </motion.span>
    </motion.span>
  );
}

/**
 * One plate in the contact sheet. Swims against the pointer at its own depth
 * and slams in on load from the direction it is parallaxed toward, so the
 * entrance and the interaction read as the same gesture.
 *
 * The outer wrapper carries a slow idle float on its own timer. That is what
 * keeps the stage alive before anyone touches it — and on touch devices, where
 * there is no pointer to swim against, it is the only movement these get.
 */
function SwimPlate({
  media,
  cls,
  rot,
  d,
  o,
  px,
  py,
  index,
  reduce,
  loaded,
}: {
  media: { src: string; alt: string };
  cls: string;
  rot: number;
  d: number;
  o: number;
  px: ReturnType<typeof useSpring>;
  py: ReturnType<typeof useSpring>;
  index: number;
  reduce: boolean;
  loaded: boolean;
}) {
  const x = useTransform(px, [-0.5, 0.5], [d, -d]);
  const y = useTransform(py, [-0.5, 0.5], [d * 0.6, -d * 0.6]);

  // Prime numbers-ish durations so the six never fall into visible lockstep.
  const floatSeconds = 7 + index * 1.3;

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute -z-20 ${cls}`}
      animate={
        reduce
          ? undefined
          : { y: [0, -9, 0, 7, 0], rotate: [rot, rot + 1.1, rot, rot - 1.1, rot] }
      }
      transition={{ duration: floatSeconds, ease: "easeInOut", repeat: Infinity }}
      style={reduce ? { rotate: rot } : undefined}
    >
      <motion.div
        className="absolute inset-0 overflow-clip bg-ground-3"
        style={reduce ? { opacity: o } : { x, y }}
        initial={reduce ? false : { opacity: 0, scale: 0.82 }}
        animate={reduce ? undefined : loaded ? { opacity: o, scale: 1 } : { opacity: 0, scale: 0.82 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.05 + index * 0.07 }}
      >
        <Image src={media.src} alt="" fill sizes="20vw" className="graded object-cover" />
      </motion.div>
    </motion.div>
  );
}

/**
 * The primary CTA, magnetised. Pulls a third of the way toward the cursor while
 * it is over the button's padded hit area and springs back on leave.
 *
 * The hit area is deliberately larger than the button (`p-7 -m-7`), which is the
 * whole trick: a magnet that only engages once you are already on the target has
 * nothing to do. Mouse only — there is no hover on touch, and the transform
 * would fight the tap.
 */
function MagneticCta({ href, label }: { href: string; label: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });

  function pull(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.32);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  }

  function release() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="-m-7 p-7" onPointerMove={pull} onPointerLeave={release}>
      <motion.a
        href={href}
        style={reduce ? undefined : { x, y }}
        className="press mono block rounded-[2px] bg-signal-hot px-7 py-4 text-ground hover:bg-ink"
      >
        {label}
      </motion.a>
    </div>
  );
}
