import {
  Drift,
  Eyebrow,
  Lines,
  Plate,
  Reveal,
  Rule,
} from "@/components/motion";
import { services } from "@/lib/content";

/**
 * 02 — Services. Nine full-bleed cinematic panels, one per discipline.
 *
 * THE INTERACTION, AND WHAT IT IS NOT. The panels do not stack, pin, overlap or
 * cover one another. Each is a tall full-width plate that scrolls normally with
 * the page — and the entire effect lives in one place: the photograph inside
 * each panel moves on its own timeline, at a different rate to the panel
 * carrying it.
 *
 * That rate difference is the whole design. Get it wrong and it reads as a
 * template; get it right and the image feels physically deeper than the frame
 * around it, as though the panel were a window onto something further away.
 * Everything else here is deliberately still, because a second competing motion
 * would flatten the only one that matters.
 *
 * HOW THE PARALLAX IS SIZED. `Plate motion="drift"` renders the image
 * `100 + 2 × overhang` percent tall and translates it by `dy` of *that* height,
 * so travel in panel terms is `dy × (1 + 2 × overhang/100)` and the overhang is
 * the margin that stops the crop exposing ground.
 *
 * At overhang 22 / dy 13%: the image is 144% tall and travels 18.7% of the panel
 * each way — ~37% end to end — against a 22% margin. Roughly 3% spare.
 *
 * This started at overhang 14 / dy 10% (25% travel) and was too weak once the
 * band came down to 60svh: travel is a proportion of panel height, so a shorter
 * band moves less while the crossing distance barely changes. It also left only
 * 7px of real margin at the extreme, which is a hairline away from showing
 * ground. Raising the overhang fixed both at once. **Want more travel? Raise
 * overhang first, then dy — never dy alone.** Vertical only: horizontal drift on
 * a full-bleed panel has nowhere to hide.
 *
 * It is scroll-position driven, not time driven, so scrolling back reverses it
 * exactly. Under reduced motion `Plate` renders the image static and the panels
 * become a straight editorial sequence — the composition survives intact.
 *
 * PANEL HEIGHT AND SCROLL RHYTHM ARE SEPARATE. The panel is a wide cinematic
 * band — full-bleed in width, ~60svh in height — and the gap between panels is
 * what gives the page air. Height is deliberately NOT the scroll budget: the
 * parallax gets its travel from the panel's whole crossing of the viewport
 * (viewport + panel height), which is over 1.5 screens of scroll regardless of
 * how tall the band itself is.
 *
 * svh, not vh: mobile browser chrome makes vh taller than the visible area, and
 * a band sized in vh gets its bottom edge cropped under the URL bar.
 *
 * The content block sits vertically centred in its panel. Because the band is
 * now shorter than the viewport it is always fully on screen while the panel is
 * visible — no position maths, at any breakpoint. It travels with its panel and
 * has no motion of its own.
 */
export function ServicesScene() {
  return (
    <section id="services" className="relative bg-ground">
      {/* Masthead. The one place in this section with its own parallax — it
          counter-drifts against the panel sequence below it. */}
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-16 md:pt-32 md:pb-24">
        <Rule />
        <div className="mt-6 grid gap-y-8 md:grid-cols-12 md:gap-x-8">
          <Drift y={[60, -40]} className="md:col-span-9">
            <Reveal>
              <Eyebrow className="text-signal-hot">{services.eyebrow}</Eyebrow>
            </Reveal>
            <Lines
              as="h2"
              lines={services.lines}
              className="scream-h2 mt-6 text-ink"
            />
          </Drift>
          <Drift
            y={[-25, 45]}
            className="md:col-span-3 md:col-start-10 md:self-end md:pb-2"
          >
            <Reveal delay={0.12}>
              <p className="mono text-ink-muted">
                {String(services.rows.length).padStart(2, "0")} technical
                disciplines
              </p>
            </Reveal>
          </Drift>
        </div>
      </div>

      {/* Enough space to read the bands as discrete objects, not so much that
          they read as scattered. 20svh put ~200px of dead black between every
          panel — a third of a panel again — and the sequence fell apart. */}
      <ol className="space-y-[6svh] md:space-y-[8svh] ">
        {services.rows.map((row) => (
          <li className="mb-0" key={row.n}>
            {/* Full-bleed in width, ~60svh in height. Slightly shorter on
                phones, where 60svh of a tall viewport plus the gap makes the
                section a long thumb journey for nine services. */}
            <article className="relative h-[52svh] w-full overflow-clip md:h-[60svh]">
              {/* Plate must be WRAPPED to be positioned, never given `absolute`
                  directly: it hardcodes `relative` on its own wrapper, the two
                  position utilities collide, and the element silently collapses
                  to zero height with the image invisible.

                  `hot` grade: everywhere else photography is crushed down into
                  the black ground, but here it IS the section. */}
              <div className="absolute inset-0">
                <Plate
                  media={row.image}
                  motion="drift"
                  overhang={22}
                  dy="13%"
                  grade="hot"
                  focus={row.focus}
                  sizes="100vw"
                  className="h-full w-full"
                />
              </div>

              {/* Two scrims, both load-bearing. The bottom-up ramp carries the
                  title block; the left ramp protects it where the photograph is
                  brightest. A single flat overlay would either wash the image
                  out or leave the type failing on the lit half of the frame. */}
              {/* Both ramps are far lighter than they look like they should be,
                  and that is measured. Sampling every panel's source image over
                  the title region through the full CSS chain put the worst white
                  contrast at 9.8:1 against a 4.5 requirement — roughly 2x more
                  scrim than the type needed. Handing that headroom back to the
                  photograph is also what makes the parallax legible: a movement
                  you cannot see inside a near-black frame reads as no movement
                  at all. */}
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-ground/80 via-ground/26 to-ground/6"
              />
              {/* Measured, not guessed: across all nine services the title
                  glyphs end between 25% and 44% of the viewport ("PROJECTION"
                  is the longest). A midpoint at 55% therefore still holds ~0.5
                  alpha under the end of the longest title while giving the
                  photograph back the whole right half of the frame. */}
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-r from-ground/78 via-ground/26 via-55% to-transparent"
              />

              <div className="relative mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center px-6">
                <Reveal>
                  <p className="mono text-signal-hot">
                    ({row.n}) — {String(services.rows.length).padStart(2, "0")}
                  </p>
                </Reveal>

                <h3 className="scream-panel mt-5 text-ink">{row.title}</h3>

                <Reveal delay={0.1}>
                  <p className="mono mt-6 max-w-md text-ink-muted md:mt-8">
                    {row.detail}
                  </p>
                </Reveal>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
