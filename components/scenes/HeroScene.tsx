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
  /**
   * Starts muted so the server markup and the first client paint agree; the
   * effect below corrects it once we know what the browser will allow.
   */
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = vid.current;
    // Motion off: hold the poster. Silent, still, no playback — a 48s spot with
    // sound design is exactly the unrequested motion this setting exists to stop.
    if (!v || !loaded || reduce) return;

    /**
     * THIS RUNS INSIDE THE TAP THAT LIFTED THE CURTAIN, which is the only reason
     * it can ask for sound and get it. `Loader` dispatches `avn:loaded`
     * synchronously from its click handler, React flushes that discrete update
     * before the task ends, and so this `play()` lands while the user activation
     * from that tap is still live. Browsers reject unmuted `play()` without it.
     *
     * The muted fallback is kept deliberately. It is no longer the common path,
     * but it still covers the curtain being bypassed — a ceiling timer, a future
     * skip link, an autoplay policy stricter than today's. Losing the sound is
     * an acceptable failure; a hero that never plays is not.
     */
    v.muted = false;
    v.play().then(
      () => setMuted(false),
      () => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      },
    );
  }, [loaded, reduce]);

  /**
   * PAUSE WHEN THE STAGE LEAVES. A 48s spot with sound design does not get to
   * keep playing — or keep decoding — while the visitor is three beats down the
   * page reading about lighting. It is also the honest reading of the sound
   * toggle: `Sound on` should mean sound you can account for, not audio coming
   * from a screen you scrolled away from.
   *
   * The video element IS the observed box — it is `h-full w-full` inside a
   * `inset-0` wrapper, so its rect is the section's rect and a second ref would
   * measure the same thing. 0.25, so the pause lands as the hero clears rather
   * than on the last visible pixel.
   *
   * `muted` is untouched here. pause/play does not change it, so whatever the
   * visitor chose survives the round trip. The `catch` covers a resume the
   * autoplay policy refuses: the tap that lifted the curtain leaves a sticky
   * activation record so this is normally allowed, and the worst case is a
   * paused hero the sound toggle's own `play()` recovers.
   */
  useEffect(() => {
    const v = vid.current;
    if (!v || !loaded || reduce) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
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
    <SceneTrack className="min-h-[100svh]">
      <section id="top" className="relative flex min-h-[100svh] flex-col overflow-clip">
        {/* THE SPOT. Ungraded and unscrimmed across the middle — the old
            `brightness(0.62)` and 62% ground scrim existed to keep white type
            legible on top of moving footage, and there is no longer any type up
            there. Dimming a commercial by 62% now would just be damage.

            `bg-ground` behind it means the stage is still black if it never
            loads, and the poster covers the buffer gap before it plays.

            No `autoPlay` attribute: playback is driven by the effects above so
            it can start at the curtain lift, attempt sound in the same gesture,
            and pause once the stage scrolls off. */}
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

            {/* The two controls and the way out. The sound toggle stays over the
                footage on purpose — it is a video control, and a visitor
                reaching for it looks at the video, not further down the page. */}
            <Cue
              delay={1.15}
              loaded={loaded}
              reduce={!!reduce}
              mask={false}
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              <SoundToggle muted={muted} onToggle={toggleSound} />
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
  );
}

/**
 * The one control on the site that is not decorative chrome.
 *
 * WCAG 1.4.2: audio that plays automatically for more than three seconds needs a
 * mechanism to stop it, and 48 seconds of sound design is well past that. It is
 * a real button in the tab order, deliberately outside the `aria-hidden`
 * spectacle layer — the "everything in the hero's atmosphere is inert" rule does
 * not extend to a control the spec requires.
 *
 * THE ICON AND THE LABEL BOTH REPORT STATE. They disagreed once — the label
 * named the action ("Sound on" = what a click would do) while the icon drew the
 * state (a crossed-out speaker), so muted rendered as a muted icon captioned
 * "Sound on". It also fought the ARIA: `aria-pressed={false}` alongside the
 * words "Sound on" announces as "Sound on, toggle button, not pressed".
 *
 * State in both is the only reading that stays consistent in all three places —
 * icon, label and `aria-pressed` — and a toggle button does not need to
 * advertise its action, because that is what the pressed state already means.
 */
function SoundToggle({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!muted}
      className="press mono flex items-center gap-2 text-ink-muted transition-colors duration-150 hover:text-ink"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
      >
        <path d="M11 5 6 9H3v6h3l5 4z" />
        {muted ? (
          <path d="m16 9 5 6m0-6-5 6" />
        ) : (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        )}
      </svg>
      {muted ? "Sound off" : "Sound on"}
    </button>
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
