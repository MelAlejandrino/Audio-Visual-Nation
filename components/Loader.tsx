"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { hero } from "@/lib/content";

/**
 * The load-in. Runs on EVERY visit — no sessionStorage, no "seen it" flag.
 *
 * Two stacked panels lift away in sequence: black first, then the signal-blue
 * one behind it. A curtain going up before a show, which is both the literal
 * thing this company does and the reason the reveal runs bottom-to-top — a
 * rising curtain uncovers the floor first.
 *
 * THE CURTAIN DOES NOT LIFT ITSELF. It counts, it arms, and then it waits to be
 * tapped. That is a deliberate trade and it buys the one thing the platform
 * refuses to give away: a user gesture. Browsers reject unmuted `play()` without
 * prior engagement with the origin, so an auto-lifting curtain meant the hero's
 * sound design was a coin-flip that mostly landed on "muted". A tap makes it
 * certain — and it satisfies WCAG 1.4.2 by construction rather than by fallback,
 * because nothing plays until the visitor asks for it.
 *
 * THE COST, STATED PLAINLY: nobody sees the site until they tap. That is a real
 * conversion cost and the reason to keep the armed state to one obvious control
 * with a huge hit area. If it is ever judged too expensive, the way back is to
 * call `begin()` from the ceiling timer instead of `arm()` — the hero already
 * handles a muted start.
 *
 * THE COUNTER IS NOT PURE THEATRE. It eases 0 → 100 over 1.5s for the look, but
 * arming is additionally gated on the window `load` event, so a slow connection
 * genuinely waits and a warm cache does not stall. A hard 4s ceiling caps both.
 *
 * BACKGROUND-TAB SAFETY. requestAnimationFrame does not run in a hidden tab, so
 * a purely rAF-driven loader left in a background tab would never reach its
 * armed state and the visitor would return to a curtain with no way through.
 * The setTimeout failsafe is what makes that impossible: timers still fire
 * (throttled) when hidden, so the control always appears. Do not remove it.
 */
const HOLD_AFTER_COUNT = 260;
const COUNT_MS = 1500;
const CEILING_MS = 4000;

export function Loader() {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  /** Counted out and waiting for the gesture. */
  const [armed, setArmed] = useState(false);
  const [lifting, setLifting] = useState(false);
  const [gone, setGone] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);

  /**
   * THE FOLLOW SPOT. A sprung pointer in viewport units, defaulting to the
   * centre of the stage so touch devices — and anyone who has not moved yet —
   * get a lit gate rather than a dark one. `.gate-bloom` breathes on its own
   * timer, which is what keeps it alive when no pointer ever arrives.
   */
  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const SPOT = { stiffness: 90, damping: 24, mass: 0.8 } as const;
  const spotX = useSpring(rawX, SPOT);
  const spotY = useSpring(rawY, SPOT);

  // The bloom is positioned by its centre, hence the -50% of its own size.
  const spotLeft = useMotionTemplate`calc(${spotX}% - 23vmin)`;
  const spotTop = useMotionTemplate`calc(${spotY}% - 23vmin)`;

  /**
   * The mask that lights the label.
   *
   * `mask-image` resolves against the ELEMENT's box, not the viewport, so the
   * viewport pointer has to be rebased into the label's own coordinates or the
   * spot lands somewhere off to the right of wherever the cursor actually is.
   * The label's origin is measured once on arming and on resize — not on every
   * pointer move, which would force a layout read per frame — and held in
   * motion values so re-measuring never costs a React render.
   */
  const boxX = useMotionValue(0);
  const boxY = useMotionValue(0);

  useEffect(() => {
    if (!armed) return;
    const measure = () => {
      const r = enterRef.current?.getBoundingClientRect();
      if (!r) return;
      boxX.set(r.left);
      boxY.set(r.top);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [armed, boxX, boxY]);

  // Guarded for SSR: useTransform computes an initial value eagerly, and this
  // component is server-rendered before it is ever interactive.
  const vw = () => (typeof window === "undefined" ? 0 : window.innerWidth);
  const vh = () => (typeof window === "undefined" ? 0 : window.innerHeight);
  const maskX = useTransform([spotX, boxX], ([s, b]) => ((s as number) / 100) * vw() - (b as number));
  const maskY = useTransform([spotY, boxY], ([s, b]) => ((s as number) / 100) * vh() - (b as number));

  const spotMask = useMotionTemplate`radial-gradient(26vmin 26vmin at ${maskX}px ${maskY}px, #000 0%, #000 30%, transparent 74%)`;

  /** 0 → 1 down the viewport. Feeds the meter's lean. */
  const pointerY = useTransform(spotY, (v) => v / 100);

  function trackPointer(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    rawX.set((e.clientX / window.innerWidth) * 100);
    rawY.set((e.clientY / window.innerHeight) * 100);
  }

  /**
   * The UTC clock from the banner's overlay, running for real. Starts null so
   * the server and the first client render agree; it fills in after mount.
   */
  const [clock, setClock] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setClock(new Date().toISOString().slice(11, 19));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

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

  /**
   * The gesture. Must run from a real click/keypress — everything downstream
   * that needs user activation (the hero's unmuted `play()`) depends on being
   * inside this call stack.
   *
   * `avn:loaded` is dispatched synchronously here, which is the whole trick:
   * React flushes the discrete click update before the task ends, so HeroScene's
   * effect calls `play()` while the activation from this very tap is still live.
   * Move this to a timeout or an await and the sound silently stops working.
   */
  const begin = () => {
    if (lifting) return;
    setLifting(true);
    // Announce as the curtain STARTS to lift, so the hero rises into the gap
    // rather than popping in after it has cleared.
    document.documentElement.dataset.avnLoaded = "1";
    window.dispatchEvent(new Event("avn:loaded"));
    // Whatever the visitor did behind the curtain, the reveal starts at the top.
    window.scrollTo(0, 0);
  };

  // Send focus to the control the moment it exists, so the curtain is passable
  // by keyboard without hunting for it.
  useEffect(() => {
    if (armed) enterRef.current?.focus();
  }, [armed]);

  useEffect(() => {
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout>;

    const arm = () => {
      cancelAnimationFrame(raf);
      setPct(100);
      setArmed(true);
    };

    // The failsafe. Fires regardless of tab visibility or rAF.
    const ceiling = setTimeout(arm, CEILING_MS);

    // Motion off: no count animation at all. `pct` stays 0 and the rendered
    // value is derived below — setting it here would be a synchronous setState
    // in an effect body for a value that was never going to change.
    if (reduce) {
      holdTimer = setTimeout(arm, 400);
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
        holdTimer = setTimeout(arm, HOLD_AFTER_COUNT);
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

  return (
    <div
      /* It stops being a progressbar the moment it stops reporting progress —
         an armed curtain is a control, and leaving `aria-valuenow` on it would
         announce a finished loading bar over the thing you actually need to
         press. */
      role={armed ? undefined : "progressbar"}
      aria-label={armed ? undefined : "Loading Audio Visual Nation"}
      aria-valuenow={armed ? undefined : shown}
      aria-valuemin={armed ? undefined : 0}
      aria-valuemax={armed ? undefined : 100}
      /* TAP ANYWHERE. The handler lives here rather than on the button so that
         the whole curtain is the hit area — and because a click on the button,
         or Enter/Space from the keyboard, bubbles up to exactly this point. One
         handler serves pointer and keyboard, and `begin()` guards re-entry. */
      onClick={armed ? begin : undefined}
      className="fixed inset-0 z-100"
      /* Once it starts lifting it must stop swallowing clicks, or the first
         second of the hero is dead to the pointer. */
      style={{ pointerEvents: lifting ? "none" : "auto" }}
    >
      {/* Panel behind — the blue one. It no longer slides; it dims, and it must
          be GONE BEFORE the black panel in front starts to fade. It only ever
          becomes visible as the front panel clears, so a slower blue fade would
          flash a blue wash over the video at exactly the wrong moment. */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-signal-deep"
        animate={{ opacity: lifting ? 0 : 1 }}
        transition={{ duration: reduce ? 0.3 : 0.12 }}
      />

      {/* Front panel — black, and everything you read sits on it. */}
      <motion.div
        onPointerMove={trackPointer}
        className="absolute inset-0 flex flex-col justify-between overflow-clip bg-ground px-6 py-6 md:px-10 md:py-10"
        animate={{ opacity: lifting ? 0 : 1 }}
        /* THE BLACKOUT, and its budget is measured from the footage. The banner
           holds pure black for its first 320ms before it ramps up. So: content
           extinguishes 0–140ms, this panel fades 140–320ms, and the curtain is
           gone at the exact frame the picture starts to come up. Black fading
           over black is an invisible seam — which is why nothing here slides.
           Widen these numbers and the join starts to show. */
        transition={{ duration: reduce ? 0.3 : 0.18, delay: lifting && !reduce ? 0.14 : 0 }}
        onAnimationComplete={() => lifting && setGone(true)}
      >
        {/* The follow spot. Sits under the type, over the panel.

            No `opacity` here on the way out: `.gate-bloom` animates opacity in
            CSS, and a running animation beats an inline style. It does not need
            one — it is a child of the panel that is fading, so it leaves with
            the panel. */}
        <motion.span
          aria-hidden
          className="gate-bloom"
          style={{ left: spotLeft, top: spotTop, width: "46vmin", height: "46vmin" }}
        />

        <Brackets armed={armed} lifting={lifting} reduce={!!reduce} />

        {/* Top readout. The coordinates and the channel count are the banner's
            own overlay values, mirrored — not invented telemetry. */}
        <div className="relative flex items-start justify-between gap-6">
          <div>
            {/* The name in condensed, not 11px mono. It is the only place the
                brand speaks before the footage does, and a mono caption made the
                curtain read as a system dialog rather than a marquee. */}
            <p className="font-condensed text-xl leading-none tracking-[0.01em] text-ink uppercase md:text-2xl">
              Audio Visual Nation
            </p>
            {/* Front of house, not flight telemetry. The coordinate readout the
                banner overlays its own footage with read as an aircraft HUD the
                moment it was lifted onto a black panel with a countdown. */}
            <p className="mono mt-2 text-ink-muted">Front of house · Cue 01</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="mono text-ink-muted">Live events · Nationwide</p>
            <p className="mono mt-1">
              <span className="text-ink-muted">Show </span>
              <motion.span
                key={lifting ? "live" : "standby"}
                className={lifting ? "text-signal-hot" : "text-ink"}
                initial={reduce ? false : { opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18 }}
              >
                {lifting ? "Live" : armed ? "Standby" : "Soundcheck"}
              </motion.span>
            </p>
          </div>
        </div>

        {/* THE GATE. Sits in the empty middle the justify-between layout already
            leaves, so arming rearranges nothing — the counter and the rule stay
            exactly where they were and the control simply appears between them.

            EVERYTHING IS INSIDE THE BUTTON, on purpose. The kicker, the word and
            the sound note read as one accessible name — "Click to Begin · Plays
            with sound" — which is exactly what a screen reader should hear, and
            it means the whole stack shares one hover and focus state. */}
        <div className="relative flex flex-1 items-center justify-center">
          {armed && (
            <motion.button
              ref={enterRef}
              type="button"
              /* No onClick: the container's handler catches this by bubbling,
                 for pointer and keyboard alike. */
              className="press group relative flex cursor-pointer flex-col items-center gap-3 outline-none"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: lifting ? 0 : 1, y: 0 }}
              transition={{ duration: lifting ? 0.12 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <SoundRings reduce={!!reduce} />

              <span className="mono relative text-ink-muted transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink">
                House lights down
              </span>

              <span className="relative block text-center">
                {/* The stroked copy is the real, always-legible label. */}
                <span className="gate-type gate-outline block">Click to Begin</span>

                {/* The lit copy. Identical box, filled, revealed only where the
                    spot falls — so the light adds and never subtracts. */}
                <motion.span
                  aria-hidden
                  className="gate-type absolute inset-0 block text-ink"
                  style={{ maskImage: spotMask, WebkitMaskImage: spotMask }}
                >
                  Click to Begin
                </motion.span>
              </span>

              {/* Says what the tap does. Nobody should be surprised by audio. */}
              <span className="mono relative flex items-center gap-2 text-ink-muted transition-colors duration-300 group-hover:text-ink group-focus-visible:text-ink">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-3.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                >
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
                Plays with sound
              </span>
            </motion.button>
          )}
        </div>

        {/* The count, and the channel arm reading off the same number — the
            loader's progress said twice in the banner's own dialect. */}
        <div className="relative flex items-end justify-between gap-6">
          <div>
            <CyclingWord active={!armed && !lifting} />
            <p className="mono mt-1 text-ink-muted">
              Channels {String(Math.round((shown / 100) * 128)).padStart(3, "0")} / 128
            </p>
            <p className="mono text-ink-muted">House clock {clock}</p>
          </div>
          {/* THE COUNT MUST YIELD. At up to 11rem it is the largest thing on the
              curtain, which is right while it is the only thing happening and
              wrong the moment there is a control to press — the first version of
              this screen left it at full weight and the number out-shouted the
              button. Once armed it drops to HUD texture and the gate takes the
              stage. */}
          <motion.p
            className="scream-figure leading-none text-ink tabular-nums"
            animate={{ opacity: armed ? 0.16 : 1 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {String(shown).padStart(3, "0")}
          </motion.p>
        </div>

        {/* The rule fills with the count. Same instrument as SceneProgress
            further down the page, so the loader is part of the same system
            rather than a splash screen bolted on the front. */}
        <div aria-hidden className="relative mt-6 h-px w-full bg-rule">
          <motion.div
            className="h-px w-full origin-left bg-signal"
            style={{ scaleX: shown / 100 }}
          />
        </div>

        <Meter armed={armed} lifting={lifting} pointerY={pointerY} reduce={!!reduce} />
      </motion.div>
    </div>
  );
}

/**
 * Sound leaving a source.
 *
 * THIS REPLACED A TARGETING RETICLE — a rotating dashed gauge with cardinal
 * ticks, which made the gate read as a missile lock. Same job, same circular
 * composition, opposite reference: rings swelling out of the word and dying
 * away, on a slow four-count. A PA pushing air, not an instrument acquiring.
 *
 * It still has to earn its keep as an AFFORDANCE. Outlined type centred in a
 * black field is a title, not a button, and the pulse is what says "this is
 * live and it wants pressing". Hover and focus warm it to signal so pointer and
 * keyboard get the same answer to "am I on it?".
 *
 * Sized in `vmin` so it stays circular at every viewport, and
 * `pointer-events-none` so it never steals the tap from the button it wraps.
 */
const RINGS = [0, 1, 2, 3];

function SoundRings({ reduce }: { reduce: boolean }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 size-[56vmin] -translate-x-1/2 -translate-y-1/2"
    >
      {/* No fixed ring at the centre. One sat here as the "driver" the pulses
          left from, and at this size it landed inside the word itself — a
          circle struck through BEGIN, going blue on hover. The pulses read as a
          source on their own; the word does not need a hole in it. */}
      {RINGS.map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full border border-rule-strong transition-colors duration-500 group-hover:border-signal-hot group-focus-visible:border-signal-hot"
          /* Motion off: one ring, held at rest. The metaphor survives; the
             pulsing does not. */
          initial={reduce ? { scale: 0.62, opacity: 0.3 } : { scale: 0.38, opacity: 0 }}
          animate={reduce ? undefined : { scale: [0.38, 1], opacity: [0, 0.42, 0] }}
          transition={{
            duration: 4.4,
            /* Evenly spaced so there is always one ring mid-flight — a gap
               would read as a stutter rather than a pulse. */
            delay: i * 1.1,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </span>
  );
}

/**
 * Corner brackets. The banner frames its picture with them; the curtain frames
 * the same rectangle before the picture exists, so the frame is the one element
 * that survives the cut unchanged.
 */
function Brackets({
  armed,
  lifting,
  reduce,
}: {
  armed: boolean;
  lifting: boolean;
  reduce: boolean;
}) {
  /**
   * Each corner and the direction it sits out in. While the page is still
   * arming they sit further out and dim; on arming they pull IN to their seat
   * and brighten — a lens finding focus, which is the same gesture the reticle
   * makes and the reason both land at once.
   */
  const corners = [
    { cls: "left-4 top-4 border-l border-t md:left-8 md:top-8", x: -14, y: -14 },
    { cls: "right-4 top-4 border-r border-t md:right-8 md:top-8", x: 14, y: -14 },
    { cls: "left-4 bottom-4 border-b border-l md:bottom-8 md:left-8", x: -14, y: 14 },
    { cls: "right-4 bottom-4 border-r border-b md:right-8 md:bottom-8", x: 14, y: 14 },
  ];

  return (
    <>
      {corners.map((c, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute size-10 border-ink md:size-16 ${c.cls}`}
          initial={reduce ? false : { opacity: 0, x: c.x * 2, y: c.y * 2 }}
          animate={
            reduce
              ? undefined
              : {
                  opacity: lifting ? 0 : armed ? 0.7 : 0.25,
                  x: armed ? 0 : c.x,
                  y: armed ? 0 : c.y,
                }
          }
          transition={{
            duration: lifting ? 0.12 : 0.7,
            delay: lifting ? 0 : i * 0.05,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      ))}
    </>
  );
}

/** Bars in the meter column. Deliberately prime-ish periods so they never lock. */
const BARS = Array.from({ length: 14 }, (_, i) => i);

/**
 * The channel meter up the right edge, mirroring the banner's own. It idles on
 * its own timers so the curtain is alive before anyone touches it, and it leans
 * toward the pointer's height — the desk responding to the hand on it.
 *
 * On tap every bar slams to full: the master going up.
 */
function Meter({
  armed,
  lifting,
  pointerY,
  reduce,
}: {
  armed: boolean;
  lifting: boolean;
  pointerY: MotionValue<number>;
  reduce: boolean;
}) {
  return (
    <div
      aria-hidden
      /* Present on mobile too, just narrower. Hiding it below `md` handed small
         screens a plain black rectangle with a word on it and dropped the only
         thing on the curtain that is visibly alive. */
      className="pointer-events-none absolute inset-y-0 right-4 flex flex-col justify-center gap-1.5 md:right-8"
    >
      {BARS.map((i) => (
        <MeterBar
          key={i}
          index={i}
          armed={armed}
          lifting={lifting}
          pointerY={pointerY}
          reduce={reduce}
        />
      ))}
    </div>
  );
}

function MeterBar({
  index,
  armed,
  lifting,
  pointerY,
  reduce,
}: {
  index: number;
  armed: boolean;
  lifting: boolean;
  pointerY: MotionValue<number>;
  reduce: boolean;
}) {
  /**
   * Where this bar sits down the column, 0 → 1. Derived from the index rather
   * than measured, because the column is evenly spaced by construction — no
   * layout read, no resize listener.
   */
  const seat = index / (BARS.length - 1);
  /* The pointer's pull, on the OUTER span. The idle animation owns scaleX on
     the inner one; two elements so the two never fight over one property. */
  const pull = useTransform(pointerY, (y) =>
    reduce ? 1 : 1 + 1.6 * Math.max(0, 1 - Math.abs(y - seat) * 4.5),
  );

  return (
    <motion.span
      className="block h-0.5 w-5 origin-right md:w-8"
      style={{ scaleX: pull }}
    >
      <motion.span
        className={`block h-full w-full origin-right ${
          lifting ? "bg-signal-hot" : "bg-rule-strong"
        }`}
        animate={
          reduce
            ? { scaleX: 0.5 }
            : lifting
              ? { scaleX: 1, opacity: 0 }
              : { scaleX: armed ? [0.18, 0.85, 0.32, 0.66, 0.18] : [0.1, 0.3, 0.14] }
        }
        transition={
          lifting
            ? { duration: 0.22, ease: "easeOut" }
            : {
                duration: 1.3 + index * 0.11,
                ease: "easeInOut",
                repeat: Infinity,
              }
        }
      />
    </motion.span>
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
