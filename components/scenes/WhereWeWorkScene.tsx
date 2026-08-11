"use client";

import Image from "next/image";
import { motion, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  Lines,
  Reveal,
  Rule,
  SceneProgress,
  SceneTrack,
  useSceneProgress,
} from "@/components/motion";
import { industries, whereWeWork } from "@/lib/content";

/**
 * 03 — Where we work. A horizontal film strip: eight tall frames running
 * sideways, driven by the page's vertical scroll while the section is pinned.
 *
 * IMAGE-LED, NOT TYPE-LED. This beat is carried by photography — seven frames of
 * it and one blue card. The industry name is a caption on the frame, not the
 * subject; the only large type is the section heading above the strip, in normal
 * flow where the nav anchor lands.
 *
 * WHY IT DOESN'T READ AS SERVICES. Services is a vertical sequence of full-bleed
 * bands that scroll normally, each one's photograph parallaxing against its own
 * frame. This is the only element on the page that moves *sideways*, and the axis
 * is the whole difference: same photography, same grade, orthogonal motion. The
 * inner parallax is horizontal here too — the strip travels left, the photograph
 * inside each frame travels right, so the images lag their frames.
 *
 * WHAT WAS HERE BEFORE. A pinned composition of scene-scrubbed layers around the
 * 98.5% figure, then a typographic index with a cursor-tracked preview. Both are
 * gone; the figure is cut from the page entirely (its copy is still in
 * lib/content.ts, unused and still provenance-checked).
 *
 * The three linked frames are the three case-study archives AVN actually
 * publishes. No destination is invented for the other five, and the arrow appears
 * only where there is one to follow.
 */

/**
 * TRAVEL IS MEASURED, NOT COMPUTED FROM THE CSS. Every earlier version of this
 * derived the distance from the frame/gap/padding numbers — `8 × 34vw + 7 × 4vw`
 * and so on — which works exactly until someone changes a padding and the strip
 * silently dead-ends two frames early or runs off the end. One ResizeObserver and
 * two offsetWidths is cheaper than that class of bug.
 */
function useTravel(view: React.RefObject<HTMLElement | null>, strip: React.RefObject<HTMLElement | null>) {
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const v = view.current;
    const s = strip.current;
    if (!v || !s) return;

    const measure = () => setTravel(Math.max(0, s.offsetWidth - v.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(v);
    ro.observe(s);
    return () => ro.disconnect();
  }, [view, strip]);

  return travel;
}

/**
 * `(min-width: 1024px)` in JS as well as CSS, because one thing here cannot be a
 * media query: whether the strip is translated at all. Below lg it is a native
 * horizontal scroller you swipe, and a transform on top of that would fight the
 * finger. Everything else about the two modes is plain responsive CSS.
 *
 * Starts false, so the server and the first client render agree — and false is
 * also x = 0, which is where the strip starts anyway. Nothing moves on hydration.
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

export function WhereWeWorkScene() {
  const reduce = useReducedMotion();
  /**
   * The one switch. Scrubbing means: pinned track, transformed strip, clipped
   * overflow. Not scrubbing means: no pin, native swipe, everything reachable by
   * finger or trackpad — which is exactly what a reduced-motion visitor should
   * get, and it is the same composition either way rather than a fallback.
   */
  const scrub = useWide() && !reduce;

  return (
    /* The tonal step to ground-1 IS the join — no rule. */
    <section id="where-we-work" className="bg-ground-1">
      {/* The masthead sits in normal flow, ABOVE the pin. #where-we-work is a nav
          destination, and a heading inside a pinned track is a heading that may
          not exist yet at the progress the anchor drops you on. */}
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-16 md:pt-32 md:pb-24">
        <Rule />
        <div className="mt-6 grid gap-y-10 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-7">
            {/* Same Anton caps as the Services and Get-started mastheads, and as
                the frame captions below — one display register for the beat. */}
            <Lines as="h2" lines={whereWeWork.lines} className="scream-h2 text-ink" />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end md:pb-3">
            <Reveal delay={0.12}>
              <p className="deck max-w-sm">{whereWeWork.deck}</p>
            </Reveal>
            {/* Serif too, one step down. This is a claim in the company's own
                voice, not machinery — as 11px mono caps it read as a system
                label sitting under a sentence, which is two voices for one
                thought. Size carries the hierarchy instead of face. */}
            <Reveal delay={0.2}>
              <p className="deck mt-5 max-w-sm text-base">{whereWeWork.positioning}</p>
            </Reveal>
          </div>
        </div>
      </div>

      {/**
       * 420svh of track for roughly 200vw of travel — about 1.2px sideways per
       * pixel scrolled on a 16:9 window, which reads as driven rather than
       * dragged. Shorten it and the strip outruns the scroll.
       */}
      <SceneTrack className={scrub ? "h-[420svh]" : "h-auto"}>
        <Strip scrub={scrub} />
      </SceneTrack>
    </section>
  );
}

function Strip({ scrub }: { scrub: boolean }) {
  const progress = useSceneProgress();
  const pin = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const travel = useTravel(view, strip);
  const x = useTransform(progress, [0, 1], [0, -travel]);

  /**
   * KEYBOARD REACH. In scrub mode the viewport is `overflow: clip`, which is not
   * a scroll container — so when a Tab lands on the case-study link inside frame
   * 07, the browser has nothing to scroll and focus sits on an element that is
   * physically off-screen. The page scroll is what moves this strip, so that is
   * what has to move: convert the frame's position within the strip into the
   * scroll offset that brings it into view.
   *
   * ponytail: the track is the pin's parentElement rather than a ref threaded
   * down from SceneTrack. One DOM hop, and it breaks loudly (no scroll) rather
   * than silently if that ever stops being true.
   */
  const reveal = (frame: HTMLElement) => {
    const track = pin.current?.parentElement;
    if (!scrub || !track || !travel) return;

    /* Centre the frame in the viewport, then convert that strip offset to a
       fraction of the travel and read it back as a fraction of the track. */
    const wanted = frame.offsetLeft + frame.offsetWidth / 2 - window.innerWidth / 2;
    const p = Math.min(1, Math.max(0, wanted / travel));
    window.scrollTo({
      top: track.offsetTop + p * (track.offsetHeight - window.innerHeight),
      behavior: "instant",
    });
  };

  return (
    <div
      ref={pin}
      className={
        scrub
          ? "sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip"
          : "py-2"
      }
    >
      <div
        ref={view}
        /* Clipped only when the transform is doing the work. Under reduced motion
           or below lg this stays a real scroller, or frames 4–8 would be
           unreachable. */
        className={`w-full overscroll-x-contain ${scrub ? "overflow-x-clip" : "overflow-x-auto"}`}
      >
        <motion.div
          ref={strip}
          className="flex w-max snap-x snap-mandatory gap-[5vw] px-6 lg:gap-[4vw] lg:px-[6vw]"
          style={scrub ? { x } : undefined}
        >
          {industries.map((row) => (
            <Frame key={row.n} row={row} scrub={scrub} onReveal={reveal} />
          ))}
        </motion.div>
      </div>

      {/* The only UI. Always rendered so the server and client markup match;
          it has nothing to report unless the strip is being scrubbed. */}
      <div className={scrub ? "mx-auto mt-12 w-full max-w-[1280px] px-6" : "hidden"}>
        <SceneProgress />
      </div>
    </div>
  );
}

const FRAME = "relative h-[54svh] w-[76vw] shrink-0 snap-center overflow-clip lg:h-[64svh]";

function Frame({
  row,
  scrub,
  onReveal,
}: {
  row: (typeof industries)[number];
  scrub: boolean;
  onReveal: (frame: HTMLElement) => void;
}) {
  const progress = useSceneProgress();
  const self = useRef<HTMLElement>(null);
  /**
   * The photograph lags its frame. The strip travels left across the pin, so the
   * image inside travels right — the same trick as Services' vertical drift,
   * turned 90°, which is what keeps a frame reading as a window rather than as a
   * sticker moving with the page.
   *
   * The budget: the image is inset -12% on both sides (124% wide) and travels 7%
   * of the frame each way, so ~8.7% of overhang is spent against 12% of margin.
   * Raise the inset before raising the range.
   */
  const ix = useTransform(progress, [0, 1], ["-7%", "7%"]);

  if (row.close) {
    /* No photograph, no link, narrower than the rest. Seven images and then a
       flat Signal Blue card is what makes this read as the end of the roll.
       White on --signal-deep is 8.7:1; --signal-soft on it is 6.6:1. */
    return (
      <article ref={self} className={`${FRAME} bg-signal-deep lg:w-[26vw]`}>
        <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-7">
          <p className="display-index mt-3 text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.9] text-on-inverse">
            {row.lines?.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </p>
        </div>
      </article>
    );
  }

  const Caption = row.href ? "a" : "div";

  return (
    <article ref={self} className={`group ${FRAME} bg-ground-2 lg:w-[34vw]`}>
      <motion.div
        className="absolute inset-y-0 -inset-x-[12%]"
        style={scrub ? { x: ix } : undefined}
      >
        {row.image ? (
          <Image
            src={row.image.src}
            alt={row.image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            style={row.focus ? { objectPosition: row.focus } : undefined}
            /* `hot`, not the crushed grade: in this beat the photography IS the
               section, the way it is in Services. */
            className="graded-hot plate-zoom object-cover"
          />
        ) : null}
      </motion.div>

      {/* One bottom-up ramp, carrying the caption. Nothing else needs protecting
          — the caption is the only type on the frame. */}
      <span
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-ground/88 via-ground/22 to-transparent"
      />

      {/* The whole frame is the link where there is one, and the caption text is
          its accessible name. */}
      <Caption
        href={row.href}
        onFocus={row.href ? () => self.current && onReveal(self.current) : undefined}
        className="absolute inset-0 flex flex-col justify-end p-6 lg:p-7"
      >
        <span className="display-index block text-ink">{row.title}</span>
      </Caption>

      {row.href ? (
        <span
          aria-hidden
          className="arrow-appear absolute right-6 top-6 text-2xl leading-none text-signal-hot lg:right-7 lg:top-7"
        >
          ↗
        </span>
      ) : null}
    </article>
  );
}
