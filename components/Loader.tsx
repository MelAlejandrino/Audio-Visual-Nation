"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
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
 * THE CURTAIN LIFTS ITSELF. It counts, it lands, it goes — nothing to press.
 * This used to be a gate: a `Click to Begin` control that waited for a tap,
 * because a tap is the one thing the platform will not give away for free and
 * unmuted `play()` needs it. That was traded away deliberately at the client's
 * request — nobody saw the site until they tapped, which is a real conversion
 * cost — so the hero now autoplays MUTED and sound moves to a floating toggle
 * that the visitor can press whenever they like. WCAG 1.4.2 is satisfied by that
 * control rather than by nothing-plays-until-asked.
 *
 * THE LANDING BEAT is what the tap used to occupy: at 100 the brackets pull in,
 * the wordmark finishes filling, the count drops to HUD texture and the meters
 * slam to full. Then the blackout. Keep `LAND_MS` — cutting straight from 099 to
 * black throws the whole choreography away in the last frame that anyone watches.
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
/** The landing beat — counted out, everything snapping into focus, then black. */
const LAND_MS = 760;

export function Loader() {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  /** Counted out. The last beat before the blackout, not a control. */
  const [armed, setArmed] = useState(false);
  const [lifting, setLifting] = useState(false);
  const [gone, setGone] = useState(false);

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
   * The label used to be lit by a pointer-rebased `mask-image` — a follow spot on
   * a control, which needed the element's own box measured on arm and on resize.
   * With no control to light there is nothing to rebase: the wordmark fills from
   * the COUNT instead, one `clip-path` off a number we already have, and it works
   * identically on touch where no pointer ever arrives.
   *
   * 0 → 1 down the viewport. Feeds the meter's lean.
   */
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
   * The handover. Called from a timer now, not a tap — which is exactly what the
   * hero's playback had to be rewritten around: no user activation means no
   * unmuted `play()`, so the hero starts muted and the floating toggle owns
   * sound. Nothing here may become async anyway: `avn:loaded` is what cues the
   * hero's entrance and its playback, and both want to be running before the
   * black has finished fading.
   *
   * Guarded by a ref rather than by `lifting`, because the timers that call this
   * close over the first render's state.
   */
  const started = useRef(false);
  const begin = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setPct(100);
    setArmed(true);
    setLifting(true);
    // Announce as the curtain STARTS to lift, so the hero rises into the gap
    // rather than popping in after it has cleared.
    document.documentElement.dataset.avnLoaded = "1";
    window.dispatchEvent(new Event("avn:loaded"));
    // Whatever the visitor did behind the curtain, the reveal starts at the top.
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let raf = 0;
    let holdTimer: ReturnType<typeof setTimeout>;
    let landTimer: ReturnType<typeof setTimeout>;

    /** Counted out: snap everything into focus, hold the beat, then hand over. */
    const land = () => {
      cancelAnimationFrame(raf);
      setPct(100);
      setArmed(true);
      landTimer = setTimeout(begin, reduce ? 200 : LAND_MS);
    };

    // The failsafe. Fires regardless of tab visibility or rAF — and it goes
    // straight to `begin`, because a curtain that stalls now strands the visitor
    // behind it with nothing to press.
    const ceiling = setTimeout(begin, CEILING_MS);

    // Motion off: no count animation at all. `pct` stays 0 and the rendered
    // value is derived below — setting it here would be a synchronous setState
    // in an effect body for a value that was never going to change.
    if (reduce) {
      holdTimer = setTimeout(land, 400);
      return () => {
        clearTimeout(ceiling);
        clearTimeout(holdTimer);
        clearTimeout(landTimer);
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
        holdTimer = setTimeout(land, HOLD_AFTER_COUNT);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(ceiling);
      clearTimeout(holdTimer);
      clearTimeout(landTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [reduce, begin]);

  if (gone) return null;

  const shown = reduce ? 100 : pct;

  return (
    <div
      /* A progressbar the whole way through now: it reports progress until it
         leaves, and it never becomes a control. There is nothing to press, so
         nothing steals focus and the tab order is the page's from the first
         frame. */
      role="progressbar"
      aria-label="Loading Audio Visual Nation"
      aria-valuenow={shown}
      aria-valuemin={0}
      aria-valuemax={100}
      /* Never swallows the pointer. The curtain is on a timer, so a click on it
         does nothing — and once it starts fading, anything under it is live. */
      className="pointer-events-none fixed inset-0 z-100"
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
        /* The one layer that takes the pointer, and only while it is solid: the
           spot and the meter lean need pointer moves, and the moment it starts
           fading the hero underneath has to be live. */
        style={{ pointerEvents: lifting ? "none" : "auto" }}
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
            {/* The name used to sit here in condensed at 2xl, because the middle
                of the curtain belonged to a button. It has moved to the middle at
                full size — printing it twice on one black panel just made the
                small copy read as a stray caption. What is left is the slate. */}
            {/* Front of house, not flight telemetry. The coordinate readout the
                banner overlays its own footage with read as an aircraft HUD the
                moment it was lifted onto a black panel with a countdown. */}
            <p className="mono text-ink-muted">Front of house · Cue 01</p>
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

        {/* THE FILL. Sits in the empty middle the justify-between layout already
            leaves, where the gate button used to. The name is stroked, and a
            filled copy behind the same box is clipped to the count — so the
            wordmark inks itself in as the page loads and is solid at 100.

            THE STROKE IS THE FLOOR. Same rule the gate's follow spot had: the
            light may only ever ADD. Legibility never depends on the fill, so a
            stalled count reads as an outlined wordmark, not a missing one.

            ONE `clip-path` OFF A NUMBER WE ALREADY HAVE — no mask rebasing, no
            box measuring, no resize listener, and identical on touch. It renders
            from the first frame rather than appearing on arm, because there is no
            longer a state change worth staging: the fill IS the progress. */}
        <div className="relative flex flex-1 items-center justify-center">
          <motion.div
            className="relative"
            animate={
              reduce
                ? undefined
                : { opacity: lifting ? 0 : 1, scale: lifting ? 1.03 : 1, y: armed ? -6 : 0 }
            }
            transition={{
              duration: lifting ? 0.14 : 0.7,
              ease: lifting ? "easeOut" : [0.16, 1, 0.3, 1],
            }}
          >
            {/* aria-hidden: the h1 in the hero is the accessible name for this,
                and the curtain already announces itself as a progressbar. */}
            <p aria-hidden className="gate-type gate-outline text-center">
              {hero.wordmark.map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </p>

            <p
              aria-hidden
              className="gate-type absolute inset-0 text-center text-ink"
              /* Right inset, so it wipes left to right — the same direction the
                 rule below it fills. */
              style={{ clipPath: `inset(0 ${100 - shown}% 0 0)` }}
            >
              {hero.wordmark.map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </p>
          </motion.div>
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

/*
 * SoundRings lived here — four rings swelling out of the gate on a four-count,
 * an affordance that said "this is live and it wants pressing". With nothing to
 * press it was decoration around a title, so it went with the button. The
 * breathing `.gate-bloom` is what keeps the panel alive now.
 */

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
