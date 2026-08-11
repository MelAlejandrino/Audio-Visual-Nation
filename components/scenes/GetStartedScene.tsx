"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useState } from "react";
import {
  Lines,
  Plate,
  Reveal,
  Rule,
  SceneTrack,
  useSceneProgress,
  useScrollVelocity,
} from "@/components/motion";
import { Bloom, Haze, Vignette } from "@/components/spectacle";
import { getStarted } from "@/lib/content";

/**
 * 04 — Get started. The load-in: a pinned cinematic stage where one photographic
 * world is pulled apart and rebuilt three times.
 *
 * THE IDEA IN ONE LINE. You start *inside* a small contained frame — the desk
 * where an event gets specified. That frame tears into three slabs, and the crew
 * is revealed through the tear. Then the slabs scatter off the stage entirely and
 * the show, which has been underneath the whole time in the dark, comes up to
 * full screen. Brief → production → event, told as three states of one image
 * system rather than three pictures in a row.
 *
 * THE SURPRISE IS THE TEAR. Everything else here is craft; the moment that earns
 * the section is stage 02, where what looked like a single photograph splits
 * along two seams and something else is behind it. That works because of one
 * detail: the three slabs are three clipped windows onto the *same* image, each
 * offset so the picture is continuous across them. Until they move, there is no
 * seam to see. **Break that offset and the whole effect becomes three pictures.**
 *
 * ─── traps this scene is built around ─────────────────────────────────────────
 *
 * `Plate` CANNOT BE USED INSIDE THE PIN. Its parallax comes from
 * `useScroll({ target, offset: ["start end", "end start"] })` — an
 * element-crossing measurement, which freezes when the element is sticky and
 * never crosses anything. Every layer in the pin is therefore a plain
 * `next/image` driven off scene progress. `Plate` is still correct for the
 * finale below, which is in normal flow.
 *
 * VELOCITY DRIVES IMAGES, NEVER TYPE. DIRECTION.md's "nothing hangs off scroll
 * velocity" was learned from the marquee's speed boost and the wordmark's RGB
 * split — both on type, both read as jitter. The codebase already sanctions the
 * image case: `useScrollVelocity` is exported and `Plate` ships a `shear` prop
 * for exactly this. So the slabs spread further and the detail plate travels
 * further under a fast scroll, and not one glyph moves because of it.
 *
 * A PIN MUST EARN ITS SCROLL. Every layer in here is scrubbed against scene
 * progress across the full 300svh. Nothing is an in-view reveal, so there is no
 * dead travel — the last thing to move is the scrim lifting off the show at 0.95.
 *
 * INSIDE A PIN, LAYERS DISPLACE. At progress 0 this is a finished composition:
 * the aperture assembled and centred, stage 01's title settled, the
 * show dark behind it. Nothing important is waiting on a scroll that might not
 * come, which is also why the masthead sits ABOVE the pin in normal flow.
 *
 * ─── how it differs from the other beats ──────────────────────────────────────
 *
 * Services is nine identical bands scrolling normally, one image each, vertical
 * parallax. Where-we-work translates a strip sideways. This one never moves
 * sideways as a section and never scrolls its content past the viewport: the
 * viewport is held and the *composition inside it* is rebuilt. It is the only
 * beat on the page with more than one photograph on screen at once, the only one
 * that reacts to the pointer besides the hero, and the only one that reacts to
 * velocity at all.
 */

/* -------------------------------------------------------------------------- */
/* Choreography                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Three stage windows, and every range in this file is quoted against them:
 *
 *   01  0.00 → 0.26   the aperture whole and centred          image 01   ~68svh
 *   ——  0.20 → 0.40   THE TEAR: slabs part and dissolve, crew grows  ~52svh
 *   02  0.48 → 0.66   the crew, alone and centred             image 02  ~47svh
 *   ——  0.66 → 0.78   the crew clears, the lights come up            ~31svh
 *   03  0.88 → 1.00   the show, full-bleed and bright         image 03  ~31svh
 *
 * A LABEL MUST NEVER CAPTION THE PREVIOUS IMAGE. This is the rule the first cut
 * broke and it is the one that matters most here. The tear used to run
 * 0.30 → 1.00 with the slabs dissolving at 0.62, while label 02 lit at 0.37 —
 * so "BOOK A PROFESSIONAL CREW" sat under a photograph of a control room, still
 * visibly sliced into three, for a third of the section. The image states and the
 * label states have to be the same states.
 *
 * So the tear is now a *transition*, not a stage: it happens entirely inside the
 * 01 → 02 handover and the slabs are gone (opacity 0 at 0.40) before label 02 is
 * legible (full at 0.42). Each stage is then a settled image with its own label.
 *
 * THE HANDOVERS NO LONGER OVERLAP. They used to, on the theory that overlapping
 * avoids hard cuts — which is true for elements in different places and wrong for
 * these. All three labels are stacked in the *same* slot, so cross-fading two
 * 120px Anton titles through each other is a double exposure, not a dissolve; it
 * read as the text being faded and broken. Each label is fully out before the
 * next starts, with a ~0.06 beat between them — and each beat falls over a
 * transition, so the photography has the stage to itself while it changes.
 */
const SLAB_RANGE = [0, 0.2, 0.3, 0.4];

/**
 * The slabs are gone at 0.34 — BEFORE label 02 begins to appear at 0.36, not
 * merely before it finishes.
 *
 * That distinction is the whole bug. An earlier pass had the fade end at 0.40 and
 * the label start at 0.36, which felt correct and was not: for those four ticks
 * the label was already a third visible over a photograph still sliced in three.
 *
 * The invariant is **the outgoing image must be at zero before the incoming label
 * is at anything above zero.** It is asserted in `getStarted.timeline.check.mjs`
 * next to this file — run it with plain `node` after touching any number in
 * STAGES, SLAB_RANGE, SLAB_FADE or the crew ramps. It exists because this went
 * wrong twice: the error is a few hundredths of progress wide, which the eye
 * reads as "the labels switch too early" without ever localising, and which
 * arithmetic finds instantly.
 */
const SLAB_FADE: [number, number] = [0.26, 0.38];

/**
 * The tear, per slab. `x`/`y` are percentages of each slab's OWN box — a slab is
 * a third of the group.
 *
 * THE SLABS DISSOLVE AS THEY DRIFT, WHICH IS WHY THESE NUMBERS ARE SMALL NOW.
 * The first cut threw them to ±118%/142% trying to carry them bodily off-frame.
 * It was the most violent movement in the section and it was *also* wrong: group
 * scale compounds the travel, so at 1.34 the outer slabs came to rest with a ~3vw
 * sliver of photograph pinned against the viewport edge — which reads as an image
 * stuck mid-animation.
 *
 * Fading them fixes both at once. A modest drift plus an opacity ramp reads as
 * material clearing the stage rather than being hurled off it, and nothing can
 * strand at an edge because nothing is there by the time it arrives.
 *
 * Desktop drifts sideways and up, where there is width to leave into. Portrait
 * drifts along the long axis — up, right, down — because a 3-across tear on a
 * phone is 110px-wide slivers, and moving those sideways is a glitch, not a
 * gesture. Same choreography, re-blocked for the frame.
 */
const TEAR = {
  wide: [
    { x: ["0%", "-3%", "-20%", "-68%"], y: ["0%", "-2%", "-5%", "-16%"] },
    { x: ["0%", "0%", "1%", "6%"], y: ["0%", "1%", "3%", "62%"] },
    { x: ["0%", "3%", "20%", "68%"], y: ["0%", "-2%", "-6%", "-19%"] },
  ],
  narrow: [
    { x: ["0%", "-1%", "-3%", "-5%"], y: ["0%", "-5%", "-20%", "-70%"] },
    { x: ["0%", "0%", "3%", "70%"], y: ["0%", "0%", "1%", "3%"] },
    { x: ["0%", "1%", "3%", "5%"], y: ["0%", "5%", "20%", "70%"] },
  ],
} as const;

/**
 * Type choreography — one object per stage now, and it moves vertically.
 *
 * THERE WAS A CROPPED `01`/`02`/`03` BEHIND EACH TITLE and it is gone. It slid
 * horizontally while the title slid vertically, so a handover read as two objects
 * rather than one block; that was the argument for it and it was a good one. It
 * lost to a simpler one: the section already says "in 3 simple steps" in its own
 * deck, the `<ol>` says it structurally, and a 24rem numeral at 20% white behind
 * a 7.5rem title is the third telling of a fact nobody needed twice. What is left
 * is the title alone, which is what the stage is actually about.
 *
 * TRAVEL IS ROUGHLY HALF WHAT IT WAS AND EVERY WINDOW IS WIDER. The first cut
 * moved the title 104 → -96px through handover windows only 0.12 of progress
 * wide. On a 200svh track that is ~200px of type displacement inside about 25svh
 * of scroll, which is what made the section feel like it was snapping between
 * states rather than dissolving between them.
 *
 * Now ~58/-54. Same gesture, about a third of the speed. **If it ever needs to
 * feel calmer again, widen the windows before shrinking the travel** — travel is
 * what makes the handover legible at all.
 *
 * OPACITY IS TIGHTER THAN POSITION, DELIBERATELY. The label reaches full in ~0.08
 * while it drifts over ~0.13, so it spends as little time as possible half
 * transparent. Matching the two windows is what made the type look like it was
 * fading rather than arriving — at 120px of Anton, a long opacity ramp is very
 * visibly a ghost.
 *
 * The windows are quoted in progress, so their *duration* is set by the track
 * height above: 0.08 of progress is 7svh at 220svh and 21svh at 360svh. That is
 * why lengthening the track was the fix for aggressive transitions and shrinking
 * the travel was not.
 *
 * Stage 01 has no entrance. Progress 0 is where an anchor lands and where the pin
 * begins, so its title is already settled there and only ever leaves.
 */
const STAGES = [
  {
    opacity: { at: [0, 0.26, 0.34], to: [1, 1, 0] },
    title: { at: [0, 0.26, 0.38], to: [0, 0, -54] },
  },
  {
    opacity: { at: [0.4, 0.48, 0.66, 0.74], to: [0, 1, 1, 0] },
    title: { at: [0.39, 0.52, 0.64, 0.78], to: [58, 0, 0, -54] },
  },
  {
    opacity: { at: [0.8, 0.88, 1], to: [0, 1, 1] },
    title: { at: [0.79, 0.92, 1], to: [58, 0, -20] },
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Primitives                                                                  */
/* -------------------------------------------------------------------------- */

/** Scene progress → any scrubbed value. Multi-point, because handovers need it. */
function useScrub(at: readonly number[], to: readonly (number | string)[]) {
  const progress = useSceneProgress();
  return useTransform(progress, at as number[], to as number[], { clamp: true });
}

/**
 * `(min-width: 1024px)` in JS, because the tear's *direction* cannot be a media
 * query — it lives in motion values, not in classes. Starts false so the server
 * and the first client render agree on the portrait blocking, which is also the
 * blocking that is correct if JS never runs.
 */
function useWide() {
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return wide;
}

const SWIM = { stiffness: 110, damping: 26, mass: 0.7 } as const;

/** Normalised pointer, -0.5 → 0.5 per axis, sprung once for every layer. */
function useSwim(reduce: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SWIM);
  const y = useSpring(rawY, SWIM);

  const track = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const release = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { x, y, track, release };
}

/** Pointer depth for one layer. `d` is px of counter-travel at the frame edge. */
function useDepth(swim: { x: MotionValue<number>; y: MotionValue<number> }, d: number) {
  return {
    x: useTransform(swim.x, [-0.5, 0.5], [d, -d]),
    y: useTransform(swim.y, [-0.5, 0.5], [d * 0.62, -d * 0.62]),
  };
}

/* -------------------------------------------------------------------------- */
/* The scene                                                                   */
/* -------------------------------------------------------------------------- */

export function GetStartedScene() {
  const reduce = useReducedMotion();

  return (
    /* Back down to `ground` from where-we-work's `ground-1`. The tonal step is
       the join, the same as every other one on this page. */
    <section id="get-started" className="bg-ground">
      {/* Masthead in normal flow, ABOVE the pin — `#get-started` is a linkable
          id, and a heading inside a pinned track is a heading that may not exist
          yet at the progress an anchor drops you on. Padding is tight at the
          foot so the pin takes over almost immediately. */}
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-10 md:pt-32 md:pb-12">
        <Rule />
        <div className="mt-6 grid gap-y-8 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-8">
            <Lines as="h2" lines={getStarted.lines} className="scream-h2 text-ink" />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end md:pb-3">
            <Reveal delay={0.12}>
              <p className="deck max-w-sm">{getStarted.deck}</p>
            </Reveal>
          </div>
        </div>
      </div>

      {reduce ? (
        <Stills />
      ) : (
        /**
         * 360svh: one viewport pinned, 260svh of scrub.
         *
         * THE TRACK LENGTH IS THE TRANSITION SPEED, AND IT IS A SEPARATE KNOB
         * FROM AMPLITUDE. This went 300 → 220 → 360, and the round trip is the
         * lesson. At 300svh it felt **stuck**, so it was shortened — but the real
         * fault there was amplitude, not length: the aperture scaled 1 → 1.08
         * across the first 90svh and nothing else moved. Shortening it fixed the
         * symptom and created a new one, because a progress window costs
         * `window × (H − 100)` pixels of scroll, and at 220svh a label handover of
         * 0.06 progress was **7svh** — a flick, not a transition. That is what
         * read as aggressive after the amplitudes were already halved.
         *
         * At 260svh of scrub the same handover is ~21svh and the tear is ~52svh.
         * Three times the room for the same distance travelled, which is what
         * "gentler" actually means here.
         *
         * The holds are not dead, which is what makes the extra length safe: the
         * aperture grows continuously through stage 01, the crew through stage 02,
         * and the show scales and brightens across the whole track. **Before
         * lengthening this again, check that every hold still has something
         * moving slowly inside it** — that is the difference between cinematic
         * and frozen, and this scene has been on the wrong side of it once.
         */
        <SceneTrack className="h-[360svh]">
          <Stage />
        </SceneTrack>
      )}

      <Close />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* The pinned stage                                                            */
/* -------------------------------------------------------------------------- */

function Stage() {
  const reduce = useReducedMotion();
  const wide = useWide();
  const swim = useSwim(!!reduce);
  const velocity = useScrollVelocity();

  const { aperture, crew, show, detail, detailPair } = getStarted.layers;

  /* Depth is literal, and ordered: the show is furthest away and barely swims,
     the detail plate is nearest and swims most. The paired portrait sits between
     the crew and the near plate — it is the second of two, so it reads as the
     further one on every axis it has. */
  const showDepth = useDepth(swim, 10);
  const crewDepth = useDepth(swim, 26);
  const apertureDepth = useDepth(swim, 15);
  const detailDepth = useDepth(swim, 46);
  const pairDepth = useDepth(swim, 32);

  /* THE SHOW. Full-bleed from the first frame and almost entirely scrimmed —
     it is the room the section is lit in long before it is the payoff. */
  const showScale = useScrub([0, 1], [1.03, 1.14]);
  const showY = useScrub([0, 1], ["-2%", "2%"]);
  /* The one velocity-driven transform on this layer, and the reason `Plate`
     ships the same idea: a whole-frame shear into the direction of travel. ONE
     degree, not two — at two, a fast flick visibly skewed the horizon of a
     full-bleed photograph, which is the difference between feeling the weight of
     the scroll and watching the image wobble. */
  const showShear = useTransform(velocity, (v) => v * 1);
  /**
   * The lights coming up. One opacity ramp on a `bg-ground` scrim, which is the
   * only cheap way to change a photograph's exposure mid-scroll — a CSS filter
   * would repaint the full-bleed layer every frame.
   *
   * IT STARTS AT 0.06, NOT 0.5, AND AT 0.70, NOT 0.86. Both numbers were wrong
   * in the first cut and both produced the same complaint. Holding at 0.86 until
   * halfway meant the opening frame was a near-black screen with one small
   * photograph on it — three of the four image layers invisible, which reads as
   * the photography being broken rather than as staging. And a ramp confined to
   * the back half meant the front half had no brightness change to offer, which
   * is the other half of why the pin felt stuck.
   *
   * Now the room is visible from the first frame. It drifts down only slightly
   * through stages 01 and 02 and then lifts hard through the 02 → 03 handover, so
   * the show stays clearly subordinate while the aperture and the crew are the
   * subject — a background at 40% competes with the image in front of it — and
   * the takeover at 0.66 is a real change of light rather than the end of a long
   * even ramp.
   *
   * Still monotonic across ~190svh — a dimmer, not a strobe, and nowhere near
   * WCAG 2.3.1 territory.
   */
  const showScrim = useScrub([0.05, 0.66, 0.92], [0.78, 0.62, 0.1]);

  /* THE CREW. Sized identically to the aperture group and held *smaller* than it
     until the tear opens, so it is occluded by geometry rather than hidden by
     opacity. That is what makes it read as being behind the photograph instead
     of cross-fading with it. */
  /**
   * It holds at 0.88 against the aperture group's 1.08 until the tear starts —
   * a 20-point margin, ~3vw of clearance on each side. It was 0.92 against 1.06,
   * which is only ~8px per side and close enough that the crew could peek out
   * from behind the aperture and give itself away before the tear.
   *
   * It reaches 1.20 by 0.44, which is when it is the only image on screen and
   * label 02 is captioning it.
   */
  const crewScale = useScrub([0, 0.22, 0.48, 0.66, 1], [0.88, 0.88, 1.2, 1.28, 1.4]);
  const crewInner = useScrub([0.22, 1], ["4%", "-4%"]);
  /* Gone at 0.78, before label 03 appears at 0.80 — same invariant as the slabs
     and label 02. Clears through the 02 → 03 handover as the lights come up. */
  const crewOpacity = useScrub([0.66, 0.78], [1, 0]);

  /* THE APERTURE. The group rises and grows; the slabs inside it tear.
     The `y` is what gives stage 01 something to do — without it the opening of
     the pin was a still photograph and the section felt frozen. Scale tops out
     at 1.24: past about 1.3 the growth stops reading as the frame opening and
     starts reading as a push-in. */
  const groupScale = useScrub(SLAB_RANGE, [0.98, 1.08, 1.18, 1.24]);
  const groupY = useScrub(SLAB_RANGE, ["4%", "0%", "-3%", "-6%"]);

  /* THE DETAIL. The fast plane, and a stage-02 accent only — it arrives after the
     tear has resolved and leaves before the lights come up, so it never competes
     with either transition. */
  const detailY = useScrub([0, 1], ["34%", "-34%"]);
  const detailX = useScrub([0.46, 0.58], ["36%", "0%"]);
  const detailOpacity = useScrub([0.46, 0.56, 0.64, 0.74], [0, 1, 1, 0]);
  const detailVelocity = useTransform(velocity, (v) => v * 24);

  /* THE PAIRED PORTRAIT. Everything about it is the detail plate one step back
     and one beat later, which is what makes two plates read as a pair rather than
     as two of the same thing:
       — it travels DOWN while the detail travels up, so the pair has relative
         motion of its own and the eye reads depth between them rather than one
         block sliding;
       — it arrives at 0.50 against 0.46 and clears at 0.76 against 0.74, so they
         enter and leave as a sequence. Still fully gone before label 03 at 0.80,
         which is the invariant the whole scene is built on;
       — smaller travel, smaller swim, less velocity throw. Further away.
     The x slide is NEGATIVE because this one sits on the left: both plates enter
     from the nearest frame edge, which is what makes them a mirrored pair rather
     than two things travelling the same way. */
  const pairY = useScrub([0, 1], ["-26%", "26%"]);
  const pairX = useScrub([0.5, 0.62], ["-26%", "0%"]);
  const pairOpacity = useScrub([0.5, 0.6, 0.66, 0.76], [0, 1, 1, 0]);
  const pairVelocity = useTransform(velocity, (v) => v * 14);

  return (
    <div
      onPointerMove={swim.track}
      onPointerLeave={swim.release}
      /* overflow-clip, not hidden: `hidden` makes this a scroll container and
         kills the sticky positioning it depends on. The clip is load-bearing —
         it is what the slabs leave *through*. */
      className="sticky top-0 flex h-[100svh] items-center justify-center overflow-clip"
    >
      {/* ── the show, furthest plane ─────────────────────────────────────── */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-30"
        style={{ x: showDepth.x, y: showDepth.y }}
      >
        <motion.div className="absolute -inset-[8%]" style={{ scale: showScale, y: showY, skewY: showShear }}>
          <Image
            src={show.image.src}
            alt=""
            fill
            sizes="100vw"
            style={{ objectPosition: show.focus }}
            className="graded-hot object-cover"
          />
        </motion.div>
        <motion.span className="absolute inset-0 bg-ground" style={{ opacity: showScrim }} />
      </motion.div>

      <Haze className="-z-20" />

      {/* ── the crew, revealed through the tear ──────────────────────────── */}
      <motion.div
        aria-hidden
        className="absolute -z-10 aspect-[4/5] w-[86vw] lg:aspect-[16/9] lg:w-[62vw]"
        style={{ scale: crewScale, opacity: crewOpacity, x: crewDepth.x, y: crewDepth.y }}
      >
        <div className="absolute inset-0 overflow-clip bg-ground-3">
          <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y: crewInner }}>
            <Image
              src={crew.image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 70vw, 90vw"
              style={{ objectPosition: crew.focus }}
              className="graded-hot object-cover"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* ── the aperture: three windows onto one photograph ──────────────── */}
      {/* Two nested transforms because the group needs a scroll `y` AND a pointer
          `y`, and one element has only one of each. Outer owns the box and the
          scroll; inner owns the swim and the slab row. */}
      <motion.div
        aria-hidden
        className="absolute aspect-[4/5] w-[86vw] lg:aspect-[16/9] lg:w-[62vw]"
        style={{ scale: groupScale, y: groupY }}
      >
        <motion.div
          className="flex h-full w-full"
          style={{ x: apertureDepth.x, y: apertureDepth.y }}
        >
          {[0, 1, 2].map((i) => (
            <Slab
              key={i}
              index={i}
              media={aperture.image}
              focus={aperture.focus}
              wide={wide}
              velocity={velocity}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* ── the fast foreground plane, and it is a PAIR of solo portraits.
             Desktop only: these are the layers to drop when there are fewer
             pixels and less GPU, and the composition does not depend on them.

             WHY TWO. Stage 02 is "book a professional crew" over a photograph of
             sixteen people at once. A single portrait beside that group reads as
             an unrelated inset; two, one at each edge and moving against each
             other, read as individuals — which is the thing being booked. They
             frame the crew rather than sitting next to it.

             BOTH SIT ABOVE THE TYPE SCRIMS (`z-10`), and that is the codebase's
             own rule rather than a convenience: a scrim that protects type and a
             scrim that dims a photograph are two different scrims. The left ramp
             below runs to 0.76 at the very edge of the frame — correct for the
             title in the bottom-left corner, and it would have painted the left
             portrait's inner third nearly black. Raising the pair out of it
             leaves the ramp doing only the job it was measured for, and keeps the
             two plates lit identically, which a mirrored pair has to be. Neither
             reaches the title's band (they bottom out near 57% of the viewport
             against a title that starts around 75%). ──────────────────────── */}
      <motion.div
        aria-hidden
        className="absolute right-[6vw] top-[9%] z-10 hidden aspect-[3/4] w-[20vw] lg:block"
        style={{
          y: detailY,
          x: detailX,
          opacity: detailOpacity,
        }}
      >
        <motion.div className="absolute inset-0" style={{ y: detailVelocity }}>
          <motion.div
            className="absolute inset-0 overflow-clip bg-ground-3"
            style={{ x: detailDepth.x, y: detailDepth.y }}
          >
            <Image
              src={detail.image.src}
              alt=""
              fill
              sizes="22vw"
              style={{ objectPosition: detail.focus }}
              className="graded object-cover"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* The second of the pair, on the OPPOSITE edge — mirrored against the
          first at the same inset and the same top, so the two bracket the crew
          shot between them. Slightly narrower (18vw against 20vw) and travelling
          the other way: a true mirror would read as a symmetrical device, and
          this beat wants two people rather than a diptych. */}
      <motion.div
        aria-hidden
        className="absolute left-[6vw] top-[9%] z-10 hidden aspect-[3/4] w-[18vw] lg:block"
        style={{
          y: pairY,
          x: pairX,
          opacity: pairOpacity,
        }}
      >
        <motion.div className="absolute inset-0" style={{ y: pairVelocity }}>
          <motion.div
            className="absolute inset-0 overflow-clip bg-ground-3"
            style={{ x: pairDepth.x, y: pairDepth.y }}
          >
            <Image
              src={detailPair.image.src}
              alt=""
              fill
              sizes="17vw"
              style={{ objectPosition: detailPair.focus }}
              className="graded object-cover"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Light. Bloom reads scene progress, so it brightens as the section
          resolves — and it sits on the right, away from the type. Screen-blending
          signal blue under white Anton is the documented way to break the
          contrast this scene just measured. */}
      <Bloom
        className="right-[-14%] bottom-[-30%] -z-10 h-[110%] w-[52%]"
        range={[0.55, 1]}
        scale={[0.8, 1.2]}
        opacity={[0, 0.9]}
      />
      <Vignette />

      {/**
       * THE TYPE SCRIM. Separate from the dimmer above on purpose: that one lifts
       * to 0.10 so the finale is a bright photograph, and the titles would lose
       * their ground at exactly the moment the lights come up. This one never
       * moves.
       *
       * BOTH RAMPS ARE SHORT, AND THAT IS THE FIX FOR THE MUDDY PHOTOGRAPHY.
       * They were Services' and where-we-work's full-height ramps — correct
       * there, wrong here. Those sections put type over a *full-bleed* image, so
       * a ramp across the whole frame costs nothing. Here the aperture is a
       * photograph centred in the frame, so two full-height ramps at 88% and 72%
       * were laid straight across the middle of the subject: the thing the
       * section is about was being dimmed by scrims meant for a title in the
       * corner. Stacked, they also compounded.
       *
       * So both now fall off fast and die well before centre — strong in the
       * bottom-left corner where the type actually is, gone by 55%/50%, leaving
       * the upper-right two thirds clean photograph.
       *
       * The budget is more generous than it looks: `.scream-stage` is 44–120px,
       * which is WCAG large text at 3:1 rather than 4.5:1. The 11px mono marker
       * in the same corner is what sets the corner density — signal-hot is 6.6:1
       * on the bare ground, so it is the mark to re-measure if these move.
       */}
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ground/92 via-ground/40 via-26% to-transparent to-55%"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-ground/76 via-ground/18 via-30% to-transparent to-50%"
      />

      {/**
       * An ORDERED LIST, and that is load-bearing now that the visible `01`
       * eyebrow AND the big numeral are both gone. Nothing visible conveys that
       * these are three steps in sequence any more, so `<ol>` is the only thing
       * carrying the ordinal — a screen reader announces "list, 3 items, 1 …" and
       * the design gets to drop the count. **Do not swap this for divs.**
       *
       * Bare positioning context otherwise: no padding, no max-width. Each item
       * carries the page container itself so all three share one bottom anchor
       * and land on the masthead's gutter.
       */}
      <ol className="absolute inset-x-0 bottom-[7svh]">
        {getStarted.steps.map((step, i) => (
          <StageType key={step.n} step={step} index={i} />
        ))}
      </ol>
    </div>
  );
}

/**
 * One slab of the aperture — a clipped window a third of the group wide, holding
 * a copy of the photograph sized to the WHOLE group and offset by its own index.
 *
 * That offset is the entire trick. `w-[300%]` with `left-[-100%]` on the middle
 * slab means all three inner copies occupy the same position in space, so the
 * picture is continuous across the seams and there is nothing to notice until
 * the slabs move. Adjacent slabs each showing a `cover`-cropped copy of the same
 * file would show three different crops and read as three photographs.
 */
function Slab({
  index,
  media,
  focus,
  wide,
  velocity,
}: {
  index: number;
  media: { src: string; alt: string };
  focus: string;
  wide: boolean;
  velocity: MotionValue<number>;
}) {
  const tear = (wide ? TEAR.wide : TEAR.narrow)[index];
  const x = useScrub(SLAB_RANGE, tear.x);
  const y = useScrub(SLAB_RANGE, tear.y);
  /* Dissolves rather than exits — see TEAR. */
  const opacity = useScrub(SLAB_FADE, [1, 0]);

  /* Velocity widens the tear. The sign alternates with the slab's own direction
     so a fast scroll pulls the seams further apart rather than sliding the group
     — and the outer slabs get it, the middle one does not.
     11px, not 26: at 26 a trackpad flick visibly cracked the photograph open
     before the tear was supposed to begin, which gave the whole effect away. */
  const spread = useTransform(velocity, (v) => (index === 1 ? 0 : v * (index === 0 ? -11 : 11)));

  /* The picture lags its own slab, so a slab reads as a window rather than a
     sticker. Budget: the inner copy is inset 10% top and bottom (120% tall) and
     travels 5% each way, so half the margin is spent. */
  const inner = useScrub(SLAB_RANGE, ["-4%", "-1%", "3%", "6%"]);

  return (
    <motion.div className="relative h-full w-1/3 overflow-clip" style={{ x, y, opacity }}>
      <motion.div className="absolute inset-0" style={{ x: spread }}>
        <motion.div
          className="absolute -inset-y-[10%] w-[300%]"
          style={{ left: `${index * -100}%`, y: inner }}
        >
          <Image
            src={media.src}
            alt=""
            fill
            /* Each copy is painted at group width, not slab width. */
            sizes="(min-width: 1024px) 62vw, 86vw"
            style={{ objectPosition: focus }}
            className="graded-hot object-cover"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * One stage's label: a two-line title, and nothing else.
 *
 * NO NUMBER AT ALL, IN ANY FORM. This went through three: a mono `01` eyebrow, a
 * 24rem cropped numeral behind the title, and the list position. The eyebrow went
 * first as the one piece of small furniture in a composition whose whole argument
 * is scale; the numeral went second because it was still the same fact told twice
 * more, and the deck already opens with "in 3 simple steps". **The enclosing
 * `<ol>` is now the only thing conveying sequence, which is why it is not
 * decorative markup** — a screen reader announces "list, 3 items, 1 …" and the
 * design gets to drop the count entirely.
 *
 * BOTH LINES ARE SOLID WHITE. A previous cut set line one to 65% to build
 * hierarchy inside the label; at this size it did not read as hierarchy, it read
 * as text that had failed to finish fading in. Anything less than opaque on type
 * this large looks like a rendering fault, and the line break already does the
 * hierarchy work — the payload noun lands on its own line.
 *
 * All three stages are stacked in one absolutely-positioned slot so they hand
 * over in place, and all three stay in the DOM and the accessibility tree in
 * order — so nothing here needs a parallel sr-only list.
 */
function StageType({
  step,
  index,
}: {
  step: (typeof getStarted.steps)[number];
  index: number;
}) {
  const stage = STAGES[index];
  const opacity = useScrub(stage.opacity.at, stage.opacity.to);
  const titleY = useScrub(stage.title.at, stage.title.to);

  return (
    <motion.li
      className="pointer-events-none absolute inset-x-0 bottom-0"
      style={{ opacity }}
    >
      <div className="relative mx-auto w-full max-w-[1280px] px-6">
        <motion.h3 className="scream-stage text-white" style={{ y: titleY }}>
          {step.label.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </motion.h3>
      </div>
    </motion.li>
  );
}

/* -------------------------------------------------------------------------- */
/* Motion off                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Reduced motion. Not the pin held still — a 300svh track with a frozen
 * composition is three screens of nothing, and only one of the three stages
 * would be legible anyway.
 *
 * Three full-width plates in sequence instead, each carrying its own title on
 * the measured scrim: the same photographs, the same type, the same order, the
 * same story, with the transformation between them removed rather than faked.
 * `Plate` works out here because these are in normal flow, and it renders its
 * image static under reduced motion on its own.
 */
function Stills() {
  const { aperture, crew, show } = getStarted.layers;
  const frames = [aperture, crew, show];

  return (
    <ol>
      {getStarted.steps.map((step, i) => (
        <li key={step.n} className="relative w-full overflow-clip">
          <Plate
            media={frames[i].image}
            motion="none"
            grade="hot"
            focus={frames[i].focus}
            sizes="100vw"
            className="aspect-[4/5] w-full md:aspect-[2/1]"
          />
          {/* Full-height ramps are correct out here — these frames ARE
              full-bleed, so there is no centred subject to lay a gradient
              across. This is the case the pinned stage is not. */}
          <span
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-ground/88 via-ground/22 to-transparent"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-linear-to-r from-ground/72 via-ground/22 via-62% to-transparent"
          />
          {/* Same lockup as the pinned stage — no number in any form, both lines
              solid. The `<ol>` carries the ordinal. */}
          <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[1280px] px-6 pb-10">
            <h3 className="scream-stage relative text-white">
              {step.label.map((line) => (
                <span className="block" key={line}>
                  {line}
                </span>
              ))}
            </h3>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------------------------------------------------- */
/* The finale                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The title card. The pin ends at progress 1 with the show at full brightness,
 * and this block opens on the same photograph — so the cut between them reads as
 * the camera holding rather than as a new section.
 *
 * It is in normal flow and not the tail of the track, deliberately. Scrubbing
 * the CTA in at progress 0.9 would put two real links at opacity 0 for most of
 * the section, and the fix for that (where-we-work's `onFocus` scroll handoff)
 * only works on something that is focusable, which an opacity-0 control has no
 * business being. A scrimmed plate is cheaper than an accessibility hazard.
 *
 * signal-hot with near-black ink, not signal with white: light text on --signal
 * is 3.8:1 and this is 11px mono. Inverted it is 7.1:1. No magnet on the button
 * — the hero's exists because that CTA sits in a composition already swimming
 * under the pointer, and this one is on a still frame.
 */
function Close() {
  const { show } = getStarted.layers;

  return (
    <div className="relative overflow-clip">
      <div className="absolute inset-0">
        <Plate
          media={show.image}
          motion="drift"
          overhang={22}
          dy="12%"
          grade="hot"
          focus={show.focus}
          sizes="100vw"
          className="h-full w-full"
        />
      </div>
      {/* Heavier than the stage scrims: this frame carries a serif line, two
          controls and a rule rather than one Anton title, so the photograph
          steps back to being a ground. */}
      <span aria-hidden className="absolute inset-0 bg-ground/82" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 pt-24 pb-24 md:pt-32 md:pb-32">
        <Rule tone="inverse" />
        <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between md:gap-16">
          <Lines as="p" lines={[getStarted.close]} className="display-h2 max-w-xl text-white" />
          <Reveal
            delay={0.15}
            mask={false}
            className="flex flex-wrap items-center gap-x-8 gap-y-5 md:shrink-0 md:pb-2"
          >
            <a
              href={getStarted.primary.href}
              className="press mono rounded-[2px] bg-signal-hot px-7 py-4 text-ground hover:bg-ink"
            >
              {getStarted.primary.label} <span className="arrow">↗</span>
            </a>
            <a
              href={getStarted.secondary.href}
              className="mono text-ink-muted transition-colors duration-150 hover:text-ink"
            >
              <span className="underline-reveal">{getStarted.secondary.label}</span>{" "}
              <span className="arrow">↗</span>
            </a>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
