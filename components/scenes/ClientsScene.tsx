"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { Drift, Eyebrow, Lines, Reveal, Rule, useScrollVelocity } from "@/components/motion";
import { Bloom, Haze } from "@/components/spectacle";
import { clients } from "@/lib/content";

/**
 * 03.5 — The call sheet. One large, continuous wall of client marks — the
 * kind of cinematic logo wall a production-house reel opens with, not a
 * "trusted by" carousel.
 *
 * ONE MARQUEE, FULL BLEED. Earlier drafts of this section ran two tracks (a
 * sharp one and a blurred, desaturated duplicate behind it) to fake depth.
 * That read as "two logo marquees" rather than one confident one — depth
 * belongs in motion and light, not in a second copy of the same content. So
 * there is exactly one track here, and it owns the full viewport width rather
 * than the page's 1280px content column: logos enter and leave through the
 * edges of the screen, not the edges of a container.
 *
 * NO ADDED CARD. Each mark is a bare `<img>`, sized by height only — width
 * is whatever its own aspect ratio gives it, so a wide wordmark and a square
 * crest sit at different widths and the same visual weight. `next/image`
 * wants fixed intrinsic dimensions, which is exactly the "force every logo
 * into an identical rectangle" result this section is trying to undo; a
 * plain `img` lets the browser read each file's real aspect ratio instead.
 *
 * THE WHITE BACKGROUND IS LEFT ALONE, ON PURPOSE. Every file AVN's WordPress
 * carousel serves is a flattened 160×120 RGB export with a white background
 * baked into the pixels, not a transparent mark. An earlier pass tried to
 * key that white out programmatically (a script, run once, keying to
 * transparent and cropping to the real bounding box) — and it quietly faded
 * legitimate light-grey wordmarks along with the background on several
 * marks (Gravity, PSAV, Catalyst), which read as damaged logos, not clean
 * ones. That approach is gone. Nothing here draws a rectangle behind a
 * mark — the white anyone sees is the logo file's own content, undecorated:
 * no border, no radius, no shadow added by this component.
 *
 * MOTION IS THE ONLY DEPTH CUE. The track runs on its own clock
 * (`useAnimationFrame`, not scroll position) so it never turns into a repeat
 * of Where-we-work's scroll-driven horizontal travel. Scroll velocity leans
 * on that clock by ±35% — the same amplitude class `Plate`'s `shear` already
 * sanctions for images, never type — and the whole stage carries one slow
 * `Drift` for the atmosphere. That's the whole effects budget on purpose:
 * one very good marquee beats three competing ones.
 */

/** Normalised scroll velocity's pull on the marquee's own rate. Capped well
 * short of 1 so a hard fling speeds the wall up, never reverses or stalls
 * it — amplitude on top of a constant loop, not a new driver. */
const VELOCITY_PULL = 0.35;

/**
 * Drives the marquee's position from a real clock rather than scroll
 * progress, so the loop is `duration` seconds per pass regardless of whether
 * the visitor is scrolling. Percent-based (0 → -50 → wraps), so it never
 * needs to measure track width the way `WhereWeWorkScene`'s `useTravel` does.
 */
function useMarqueeTrack({
  velocity,
  duration,
  reduce,
}: {
  velocity: MotionValue<number>;
  duration: number;
  reduce: boolean | null;
}) {
  const percent = useMotionValue(0);
  const paused = useRef(false);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    const rate = (50 / duration) * (1 + velocity.get() * VELOCITY_PULL);
    let next = percent.get() - rate * (delta / 1000);
    if (next <= -50) next += 50;
    percent.set(next);
  });

  return { x: useTransform(percent, (v) => `${v}%`), pausedRef: paused };
}

export function ClientsScene() {
  const reduce = useReducedMotion();
  const velocity = useScrollVelocity();
  const { x, pausedRef } = useMarqueeTrack({ velocity, duration: 30, reduce });

  return (
    <section id="clients" className="relative overflow-clip bg-ground-2 py-24 md:py-32">
      <Haze className="opacity-50" />
      {/* One soft light on the whole wall — a stage look, not a per-logo
          effect, and static (Bloom renders at its floor outside a
          SceneTrack, which is exactly the constant ambient wash wanted here). */}
      <Bloom
        className="left-1/2 top-1/2 h-[170%] w-[85%] -translate-x-1/2 -translate-y-1/2"
        opacity={[0.16, 0.3]}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6">
        <Rule />
        <div className="mt-6 grid gap-y-8 md:grid-cols-12 md:gap-x-8">
          {/* Counter-drifts against the wall below — the one place type and
              logos move in visibly opposite directions. */}
          <Drift y={[-20, 20]} className="md:col-span-7">
            <Reveal>
              <Eyebrow>{clients.eyebrow}</Eyebrow>
            </Reveal>
            <Lines as="h2" lines={clients.lines} className="scream-h2 mt-3 text-ink" />
          </Drift>
          <div className="md:col-span-4 md:col-start-9 md:self-end md:pb-3">
            <Reveal delay={0.15}>
              <p className="deck max-w-sm">{clients.deck}</p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* The wall. Full viewport width — deliberately outside the 1280px
          column above — with a slow Drift as the only extra motion, so the
          composition still has depth without a second track. */}
      <Drift y={[22, -22]} className="relative mt-16 md:mt-20">
        <motion.div
          className="flex w-max items-center"
          style={reduce ? undefined : { x }}
          onPointerEnter={() => {
            pausedRef.current = true;
          }}
          onPointerLeave={() => {
            pausedRef.current = false;
          }}
        >
          {/* Duplicated so the -50% wrap is occupied by the copy the first
              pass vacates — the same trick `Marquee` uses in spectacle.tsx.
              The whole wall is aria-hidden; the sr-only list below is the
              accessible route to which company each mark is. */}
          {[0, 1].map((copy) => (
            <span
              key={copy}
              aria-hidden
              className="flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24 lg:gap-28 lg:pr-28"
            >
              {clients.logos.map((client) => (
                // eslint-disable-next-line @next/next/no-img-element -- height-only sizing so each mark keeps its own aspect ratio; next/image would need a hardcoded intrinsic width per file.
                <img
                  key={client.name}
                  src={client.image.src}
                  alt={client.image.alt}
                  className="h-12 w-auto shrink-0 opacity-90 transition-opacity duration-500 ease-out hover:opacity-100 md:h-20 lg:h-24"
                />
              ))}
            </span>
          ))}
        </motion.div>

        {/* Edge fade — marks arrive and leave through a masked gate at the
            true viewport edge rather than a hard clip line. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-ground-2 to-transparent md:w-40"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-ground-2 to-transparent md:w-40"
        />
      </Drift>

      {/* The names, once, for anyone not watching the moving wall. */}
      <ul className="sr-only">
        {clients.logos.map((client) => (
          <li key={client.name}>{client.name}</li>
        ))}
      </ul>
    </section>
  );
}
