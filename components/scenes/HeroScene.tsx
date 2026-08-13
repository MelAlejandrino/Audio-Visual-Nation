"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useLoaded } from "@/components/Loader";
import { SceneTrack } from "@/components/motion";
import { Marquee } from "@/components/spectacle";
import { banner, cta, hero } from "@/lib/content";

/**
 * 01 — The stage. The commercial IS the composition.
 *
 * THIS SCENE USED TO BUILD ITS OWN TITLE. A 27vw CSS wordmark dead centre, an
 * exploded contact sheet of six production stills swimming against the pointer,
 * and a concert loop dimmed to 38% so the type could survive on top of it.
 * `banner` replaced all of it: AVN's own edit already animates
 * AUDIO VISUAL NATION, in its own type, with its own sound design. Rebuilding
 * that in CSS and stacking it over the footage meant occluding the one asset we
 * were asked to feature, and dimming an edited spot by 62% to do it.
 *
 * So the middle of the frame is now empty by design. Everything the page still
 * needs — CTAs, the sound toggle, metadata, the scroll cue — drops to the floor
 * and gets its own scrim there. Nothing crosses the centre.
 *
 * THE VIDEO IS NOT DECORATIVE, which makes it the one exception on this site.
 * Every other clip here is silent, `aria-hidden` and safe to fail. This one
 * carries the company name and audio, so the h1 lives on as `sr-only` and the
 * sound has a real, focusable control outside the spectacle layer.
 */

export function HeroScene() {
  const reduce = useReducedMotion();
  /**
   * Gates the entrance on the curtain — and now playback too. A title animation
   * that plays out behind an opaque loader is a title animation nobody saw.
   */
  const loaded = useLoaded();

  const vid = useRef<HTMLVideoElement>(null);
  /** Autoplay is muted autoplay. Nothing here ever unmutes without a click. */
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = vid.current;
    // Motion off: hold the poster. Silent, still, no playback — a 48s spot with
    // sound design is exactly the unrequested motion this setting exists to stop.
    if (!v || !loaded || reduce) return;

    /**
     * MUTED, AND NOT NEGOTIABLE. This used to run inside the tap that lifted the
     * curtain and asked for sound in the same gesture; the curtain is on a timer
     * now, so there is no user activation to spend and an unmuted `play()` here
     * would be rejected — silently, on some browsers taking the playback with it.
     * So it starts muted, every time, and `SoundToggle` is the gesture.
     *
     * Set as a property rather than a JSX attribute: React does not reliably
     * reflect `muted` into the DOM on hydration.
     *
     * Cued off `avn:loaded` rather than the `autoPlay` attribute so the first
     * frame lands as the blackout finishes — the loader's exit is measured
     * against the banner's own 320ms of black. See DIRECTION.md.
     */
    v.muted = true;
    setMuted(true);
    v.play().catch(() => {});
  }, [loaded, reduce]);

  function toggleSound() {
    const v = vid.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    // A click is a user gesture, so this play() is the one that cannot be refused.
    if (!v.muted) v.play().catch(() => {});
  }

  return (
    <>
      {/* OUTSIDE THE TRACK, and it has to be. `position: fixed` is contained by
          any ancestor that paints its own box — the section is `overflow-clip`,
          which in Chrome clips fixed descendants — so a floating control nested
          inside the scene stops floating the moment the hero scrolls away.
          It also has to outrank the nav's own stacking context, hence z-50. */}
      <SoundToggle muted={muted} onToggle={toggleSound} loaded={loaded} reduce={!!reduce} />

      <SceneTrack className="min-h-[100svh]">
      <section id="top" className="relative flex min-h-[100svh] flex-col overflow-clip">
        {/* THE SPOT. Ungraded and unscrimmed across the middle — the old
            `brightness(0.62)` and 62% ground scrim existed to keep white type
            legible on top of moving footage, and there is no longer any type up
            there. Dimming a commercial by 62% now would just be damage.

            `bg-ground` behind it means the stage is still black if it never
            loads, and the poster covers the buffer gap before it plays.

            No `autoPlay` attribute: playback is driven by the effect above so
            it can start at the curtain lift and attempt sound in the same
            gesture. It keeps playing regardless of scroll position — the
            client wants the spot audible start to finish, not silenced the
            moment the visitor scrolls past. */}
        <div aria-hidden className="absolute inset-0 -z-40 overflow-clip bg-ground">
          <video
            ref={vid}
            src={banner.src}
            poster={banner.poster}
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            /* LETTERBOX ON ANYTHING TALLER THAN 4:3, AND THE PREDICATE IS THE
               ASPECT RATIO, NOT A BREAKPOINT. `object-cover` on a 16:9 clip
               shows a horizontal slice of (viewport ratio ÷ 16:9) of the frame:
               90% at 1440×900, 75% at 4:3, and 26% on a 390×844 phone. The
               title is animated into the middle of the frame, so past ~4:3 the
               crop starts eating it. Below that threshold the clip letterboxes
               against `bg-ground` and reads as a cinema frame rather than a
               fallback. Move the ratio, not to a `md:` breakpoint, if the
               title turns out to sit wider or narrower than assumed. */
            className="h-full w-full object-cover [@media(max-aspect-ratio:4/3)]:object-contain"
          />
        </div>

        {/* NO HAZE, NO VIGNETTE. Both were inherited from the hero that had to
            protect a giant wordmark, and both do the same thing to a picture:
            take light out of it. A blue wash across the top and a darkened
            border are exactly what "showcase the footage" cannot afford. The
            two scrims below are narrower and do the legibility work on their
            own, so nothing dims the middle of the frame any more. */}

        {/* TWO SCRIMS, TWO JOBS — AND NEITHER DIMS THE PICTURE AS A WHOLE.
            That is the entire trade: the old hero dimmed all of it to 38% to
            protect type in two narrow bands. These pay for those two bands only
            and leave the middle ~54% of the frame untouched.

            THE ALPHAS ARE MEASURED, NOT CHOSEN. Box-averaged over text-sized
            cells across all 1199 frames, both bands peak at full white (Y=235
            limited range) — this is a bright commercial, top and bottom. Worst
            case, 11px --ink-muted needs 0.83 ground behind it to clear 4.5:1.
            Everything below is that number plus margin. See DIRECTION.md.

            Top: the nav is transparent at scrollY 0 and only ramps opaque by
            120, and its links are --ink-muted. 0.85 lands under the nav's
            bottom edge (~80px of a 900px viewport = 55% of this band). */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[16%] bg-linear-to-b from-ground/92 via-ground/85 via-55% to-transparent"
        />
        {/* Bottom: the floor's own ground. It used to be 30% tall to cover a
            CTA row stacked above the metadata; with that row gone to the
            floating button the floor is a single line, so this drops to 20%
            and hands another tenth of the frame back to the picture. The 0.88
            plateau is unchanged — that number is measured, not styled. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[20%] bg-linear-to-t from-ground/96 via-ground/88 via-58% to-transparent"
        />

        {/* The title is inside the footage, so the document's only h1 is here.
            This is also the video's text alternative — `banner.alt` is empty
            because this, not the clip, is the accessible route to the content. */}
        <h1 className="sr-only">{hero.wordmark.join(" ")}</h1>
        <p className="sr-only">{hero.lead}</p>

        {/* Ghost type on the floor. Constant loop, no velocity boost. */}
        <Marquee className="bottom-[-1.5%] left-0 text-[7vw] text-ink" duration={40}>
          Live events · Nationwide · Technical crews ·{" "}
        </Marquee>

        {/* The floor, now ONE LINE.
            It used to carry a CTA row stacked above the metadata, which cost a
            30% scrim and a third of the picture. `FloatingCta` took the primary
            action, so what remains is the quiet furniture: who they are, the
            two small controls, and the way out. */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-[1280px] shrink-0 px-6 pb-6">

          {/* THE RULE BREAKS FOR THE DISC, and that is the whole fix.
              The button spent a version floating in the dead space between the
              picture and the floor bar, anchored to nothing — which is exactly
              what made it read as dropped on rather than placed. Here the
              hairline that already closed the hero runs in from both edges and
              stops at the disc, so the disc is what interrupts the line. Same
              button; it now belongs to the composition instead of hovering
              above it.

              `items-center` is doing the work: the rules align to the disc's
              middle, so the line appears to pass behind it and the top half
              rises into the footage. No offsets, nothing to break when the
              metadata below wraps. */}
          <div className="flex items-center gap-5 md:gap-8">
            <span aria-hidden className="h-px flex-1 bg-rule-strong" />
            <CrewDisc loaded={loaded} reduce={!!reduce} />
            <span aria-hidden className="h-px flex-1 bg-rule-strong" />
          </div>

          {/* Technical metadata, on the fold rather than below it. These use Cue,
              NOT Reveal — Reveal triggers on viewport intersection with a -8%
              bottom margin, and this strip sits inside exactly that excluded
              band, so it never fired until the visitor scrolled. */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <ul className="mono flex flex-wrap gap-x-8 gap-y-2 text-ink-muted">
              {hero.meta.map((m, i) => (
                <Cue as="li" key={m} delay={0.9 + i * 0.06} loaded={loaded} reduce={!!reduce}>
                  {m}
                </Cue>
              ))}
            </ul>

            {/* The way out. The sound toggle used to sit here, next to it — it
                left for the floating control, because a mechanism that stops
                autoplaying audio is worth nothing if it scrolls off screen. */}
            <Cue
              delay={1.15}
              loaded={loaded}
              reduce={!!reduce}
              mask={false}
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              <a
                href={cta.secondary.href}
                className="mono text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                <span className="underline-reveal underline-retract">{cta.secondary.label}</span>{" "}
                <span className="arrow">↗</span>
              </a>
              <p className="mono text-ink-muted" aria-hidden>
                Scroll ↓
              </p>
            </Cue>
          </div>
        </div>
      </section>
      </SceneTrack>
    </>
  );
}

/**
 * The one control on the site that is not decorative chrome — and now the only
 * route to the hero's sound, since nothing asks for it at the door any more.
 *
 * WCAG 1.4.2: audio that plays automatically for more than three seconds needs a
 * mechanism to stop it, and 48 seconds of sound design is well past that. The
 * spot is muted until this is pressed, so the letter of 1.4.2 is not in play —
 * but this is also the only thing that STOPS it once it is on, which is why it
 * floats instead of sitting in the hero's floor strip where it used to. A stop
 * mechanism that scrolls out of reach is not a mechanism. It is a real button in
 * the tab order, deliberately outside the `aria-hidden` spectacle layer.
 *
 * IT IS A GAUGE, NOT A BUTTON WITH A LABEL ON IT. Three passes before this one
 * were a pill or a plain filled disc with two words in it, and every one of them
 * read as a cookie banner: generic chrome, borrowed from nowhere, dropped on top
 * of a piece of film. This site already owns an instrument — the banner overlays
 * its own footage with a channel meter, and the loader wears the same one down
 * its right edge. So the control IS that meter, bent into a circle:
 *
 *   - an outer TICK SCALE, 44 dashes around the rim, the desk's own scale;
 *   - an inner LEVEL ARC that rises and falls on a loop, drawn over the scale;
 *   - `SOUND` in the display face, not 11px mono, with the cue underneath it.
 *
 * Two SVG circles do all of it — the scale is a `stroke-dasharray`, the level is
 * one animated `pathLength`. No per-bar elements, no halo, nothing stacked behind
 * the disc. **The instrument is the design; don't put a light behind it.**
 *
 * IT IS INSET FROM THE CORNER — 20% of the viewport in from the bottom and the
 * right, so it sits in the lower-right quadrant of the picture rather than in the
 * browser's gutter. Pinned to a corner it reads as UI the page shipped with;
 * placed inside the frame it reads as part of the shot. The shape and size are
 * `CrewDisc`'s exactly: every edge on this site is square, so a circle is the one
 * form that cannot be mistaken for the layout behind it, which is what anything
 * floating over moving footage needs. The two discs are a deliberate pair.
 *
 * MUTED IS A BILLBOARD, PLAYING IS FURNITURE. Muted, it is the only saturated
 * fill on the page and it swells every four seconds if it is being ignored —
 * because it is not a state indicator, it is the site's pitch for its own asset,
 * a spot with a sound design nobody hears unless this thing shouts. The moment it
 * is pressed all of that stops: ground fill, ink type, no wobble, and the blue
 * moves from the fill into the level arc, which is now reporting something real.
 * **The loud state must never survive the click.**
 *
 * IT MINIMISES, AND IT DOES IT ITSELF ONCE. The corner button collapses it to a
 * 3.5rem badge that keeps the gauge and drops the type; the badge is still the
 * toggle, so the WCAG 1.4.2 stop mechanism never goes away — this is a size
 * control, never a dismiss. And accepting the pitch collapses it automatically,
 * because a billboard that has already been read is just something in the way.
 * Expanding again is manual and sticky: it will not re-inflate itself.
 *
 * CONTRAST IS CHECKED, NOT EYEBALLED. `--ground` on `--signal-hot` is **7.6:1**,
 * which is why the loud state inverts to dark type: `--ink` on signal is 3.8:1
 * and fails. Light type on that fill is the one move not available. The visible
 * words are also inside the accessible name in both states (WCAG 2.5.3) — hence
 * "Sound off. Tap to play." rather than a bare "Turn on sound".
 *
 * `z-50` — under the grain at 60 like everything else, above every scene.
 */
function SoundToggle({
  muted,
  onToggle,
  loaded,
  reduce,
}: {
  muted: boolean;
  onToggle: () => void;
  loaded: boolean;
  reduce: boolean;
}) {
  const [open, setOpen] = useState(true);
  const loud = muted && !reduce;

  /**
   * It folds itself away the once, when the pitch lands — in the handler, not in
   * an effect watching `muted`: this is a consequence of the press, and a
   * setState in an effect body is a cascading render for something React already
   * knows. Nothing re-opens it. A control that inflates itself back to full size
   * behind your back is the thing everyone hates about floating widgets.
   */
  const press = () => {
    onToggle();
    if (muted) setOpen(false);
  };

  return (
    /* INSET FROM THE CORNER, NOT PINNED TO IT — 20% of the viewport in from the
       bottom and the right, which lands it in the lower-right quadrant of the
       composition rather than in the browser chrome's gutter. That is the whole
       point of the move: an element in the corner reads as UI the page came
       with, and an element placed inside the frame reads as part of the shot.
       `justify-end` so collapsing pulls the badge toward the corner instead of
       leaving it floating in the middle of the space the disc used to hold. */
    <div className="pointer-events-none fixed right-[20%] bottom-[20%] z-50 flex justify-end">
      {/* THE NUDGE LIVES ON A WRAPPER, not on the button. The button already owns
          `.press`, which is a `transform` on `:active`; animating transform on the
          same element means the two fight and the press stops registering. */}
      <motion.div
        className="pointer-events-auto relative"
        /* Arrives with the hero's floor furniture, not before it — the curtain is
           still fading at 0.55s. */
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        animate={
          reduce
            ? undefined
            : {
                opacity: loaded ? 1 : 0,
                /* Every four seconds it swells and settles — the one thing that
                   catches an eye that has already decided this is furniture. It
                   stops dead when the sound comes on. */
                scale: loud ? [1, 1.07, 0.98, 1.02, 1] : 1,
              }
        }
        transition={{
          opacity: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.8 },
          scale: loud
            ? { duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.9, delay: 1.6 }
            : { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        }}
      >
        <button
          type="button"
          onClick={press}
          /* The visible words, in the visible order, inside the accessible name
             (WCAG 2.5.3) — hence `Sound: play` and not a reworded "Turn on
             sound", which drops the label a speech-input user would say. */
          aria-label={muted ? "Sound: play" : "Sound: mute"}
          className={`press relative grid place-items-center rounded-full border transition-[width,height,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "size-[7rem] md:size-[8rem]" : "size-14"
          } ${
            muted
              ? "border-signal-hot bg-signal-hot text-ground shadow-[0_6px_30px_rgba(123,147,255,0.45)] hover:bg-signal-soft focus-visible:bg-signal-soft"
              : "border-ink/40 bg-ground/88 text-ink shadow-[0_2px_20px_rgba(0,0,0,0.5)] backdrop-blur-[2px] hover:border-ink/70 hover:bg-ground-3 focus-visible:border-ink/70 focus-visible:bg-ground-3"
          }`}
        >
          <Gauge muted={muted} reduce={reduce} />

          {open ? (
            /* TYPE IS BOXED TO THE INSCRIBED SQUARE, at 66% of the diameter.
               A circle's usable width at any height is its chord there, not its
               diameter, and the rim carries a 4-unit tick scale on top of that —
               so `Tap to play` set as one 11px line ran straight into the ticks.
               Inside this box it wraps to two short lines and cannot reach them.
               Stacked, never inline: an icon beside the type is the same bug. */
            <span className="relative flex w-[66%] flex-col items-center gap-1.5 text-center">
              {muted ? <Bars reduce={reduce} /> : <Speaker />}
              {/* The display face, not 11px mono. One word at 1.375rem is what
                  makes this read as an instrument rather than as a caption in a
                  circle — and it is the only place on the page besides the nav
                  where the condensed face appears this small. */}
              <span className="font-condensed text-[1.375rem] leading-none tracking-[0.02em] uppercase">
                Sound
              </span>
              {/* ONE WORD, AND IT NAMES THE ACTION. `Tap to play` was three, and
                  three words in an 11px mono line is wider than the chord of this
                  circle at the height it sits — it kept landing on the tick
                  scale. A verb is all the cue needs to be. */}
              <span className="mono leading-none opacity-80">{muted ? "Play" : "Mute"}</span>
            </span>
          ) : (
            /* Collapsed, the gauge and the icon carry it alone — the badge is
               still the toggle, so the stop mechanism never disappears. */
            <span className="relative">{muted ? <Bars reduce={reduce} /> : <Speaker />}</span>
          )}
        </button>

        {/* THE SIZE CONTROL, and it is only ever that. It sits on the rim at 45°
            rather than at the corner of the bounding box, because the bounding
            box of a circle is not where its edge is. A sibling of the toggle, not
            a child: a button inside a button is invalid and the inner one wins
            every click it should not get. */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Minimise the sound control" : "Expand the sound control"}
          className="press mono absolute top-[14.6%] right-[14.6%] grid size-6 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-rule-strong bg-ground text-ink transition-colors duration-200 hover:border-ink hover:bg-ground-3 focus-visible:border-ink focus-visible:bg-ground-3"
        >
          <svg
            aria-hidden
            viewBox="0 0 12 12"
            className="size-3"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          >
            <path d="M2.5 6h7" />
            {!open && <path d="M6 2.5v7" />}
          </svg>
        </button>
      </motion.div>
    </div>
  );
}

/**
 * THE METER, BENT INTO A CIRCLE. The banner overlays its own footage with a
 * channel meter and the loader wears the same one down its right edge; this is
 * that instrument as a rim gauge, which is what stops the control reading as
 * borrowed chrome.
 *
 * Two circles and no per-tick elements: the scale is a `stroke-dasharray`, and
 * the level is one `pathLength` between 0 and 1 — Motion drives that natively, so
 * an animated arc costs a single interpolated number per frame. The scale sits
 * outside at `r=45` and the level inside at `r=38`, because a dashed track and a
 * `pathLength` arc both want the dash array and cannot share one circle.
 *
 * The level is honest about being decorative: it is a loop, not the audio's real
 * amplitude. Wiring it to an `AnalyserNode` would mean an AudioContext, a graph
 * and a rAF read per frame for a 44-tick ring nobody is measuring.
 */
function Gauge({ muted, reduce }: { muted: boolean; reduce: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      /* -rotate-90 so the arc starts at twelve o'clock rather than at three. */
      className="pointer-events-none absolute inset-0 size-full -rotate-90"
    >
      <circle
        cx={50}
        cy={50}
        r={45}
        fill="none"
        strokeWidth={4}
        /* ~44 ticks around the rim. Tuned against 2πr, not guessed: 6.42 is the
           circumference divided by 44, and 1.3 of it is ink. */
        strokeDasharray="1.3 5.12"
        stroke={muted ? "rgba(8,8,10,0.32)" : "rgba(244,244,246,0.22)"}
      />
      <motion.circle
        cx={50}
        cy={50}
        r={38}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        stroke={muted ? "var(--color-ground)" : "var(--color-signal-hot)"}
        initial={{ pathLength: reduce ? 0.42 : 0.14, opacity: muted ? 0.9 : 1 }}
        /* Playing runs shorter and busier than muted: one is an idling desk, the
           other is a desk with programme on it. */
        animate={reduce ? undefined : { pathLength: [0.14, 0.68, 0.31, 0.86, 0.24, 0.52, 0.14] }}
        transition={{ duration: muted ? 5.6 : 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function Speaker() {
  return (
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
  );
}

/** Four bars on the desk, none of them in step. */
const BARS = [0.35, 0.75, 0.5, 0.9];

function Bars({ reduce }: { reduce: boolean }) {
  return (
    <span aria-hidden className="flex h-3.5 w-3.5 shrink-0 items-center justify-between">
      {BARS.map((peak, i) => (
        <motion.span
          key={i}
          className="h-full w-0.5 origin-center rounded-full bg-current"
          initial={{ scaleY: reduce ? peak : 0.25 }}
          animate={reduce ? undefined : { scaleY: [0.25, peak, 0.4, peak * 0.7, 0.25] }}
          /* Prime-ish periods, same trick as the loader's meter: the bars must
             never lock into step or four of them read as one object. */
          transition={{ duration: 0.9 + i * 0.17, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </span>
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
 * The primary CTA as a disc, floating on the floor of the picture.
 *
 * A CIRCLE BECAUSE THE PAGE HAS NO OTHER ONE. Every edge on this site is square
 * — 2px radius on every button, hard rules, rectangular plates — so a disc is
 * the one shape that cannot be read as part of the layout behind it. Over
 * moving footage that matters: it is legible as an object rather than as a
 * panel that happens to be lit.
 *
 * IT STAYS IN ONE FAMILY. At rest it is the hero's own vocabulary — ground at
 * 78%, a hairline `--rule-strong` ring, 11px mono. Hover and focus do not swap
 * it to a saturated fill; they lift it one step up the SAME ground ramp
 * (`--ground-3`) and brighten the ring. A disc that flips to signal-hot reads as
 * a different component appearing, not as this one responding — the change
 * should be the light coming up on it, which is one value, not one hue.
 *
 * The contrast is the reason the fill is ground rather than glass: `--ink` on
 * 78% ground over a worst-case white frame is ~8:1. A purely translucent disc
 * would ride the footage and lose the label every time the frame blew out.
 */
function CrewDisc({ loaded, reduce }: { loaded: boolean; reduce: boolean }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });

  function pull(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.24);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.24);
  }

  function release() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.86 }}
      animate={reduce ? undefined : { opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.86 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
    >
      {/* The magnet needs somewhere to pull from, so the hit area is larger
          than the disc itself. */}
      <div className="-m-5 p-5" onPointerMove={pull} onPointerLeave={release}>
        <motion.a
          href={cta.primary.href}
          style={reduce ? undefined : { x, y }}
          className="press mono flex size-[6.5rem] flex-col items-center justify-center gap-1.5 rounded-full border border-rule-strong bg-ground/78 text-center text-ink backdrop-blur-[2px] transition-colors duration-200 hover:border-ink/45 hover:bg-ground-3/90 focus-visible:border-ink/45 focus-visible:bg-ground-3/90 md:size-[7.5rem]"
        >
          <span className="leading-[1.35]">
            Request
            <br />a crew
          </span>
          <span className="arrow text-[13px] leading-none">↗</span>
        </motion.a>
      </div>
    </motion.div>
  );
}
