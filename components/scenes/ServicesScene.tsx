import {
  Drift,
  Lines,
  Plate,
  Reveal,
  Rule,
} from "@/components/motion";
import { services } from "@/lib/content";

/**
 * 02 — Services. Nine full-bleed cinematic panels, one per discipline.
 *
 * THE BACKGROUND IS NOW FOOTAGE, one silent looping clip per service from
 * `public/stock-media/services/`. `Plate` branches on the `.mp4` suffix and the
 * panel is otherwise unchanged: same crop, same drift, same `hot` grade, same
 * two scrims. Two consequences worth knowing:
 *   - The scrim contrast numbers below were measured against the old
 *     photographs. A clip changes luminance over its own loop, so the worst
 *     frame — not the poster frame — is what the type has to survive. Re-sample
 *     before trusting the 9.8:1 figure.
 *   - `focus` is gone. It existed to disguise six photographs across nine
 *     panels; every service has its own clip now, centre-cropped.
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
            <Lines
              as="h2"
              lines={services.lines}
              className="scream-h2 text-ink"
            />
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
                section a long thumb journey for nine services.

                DO NOT SHRINK THIS TO BUY PARALLAX. It works — a shorter band
                leaves more of the un-zoomed clip hanging outside the crop, so
                the no-zoom travel budget goes from ±25% of the panel at 60svh
                to ±48% at 46svh — and it is still the wrong trade. The panel
                height is the section's rhythm, not a tuning knob. Buy travel
                with `overhang` and pay for it in crop instead. */}
            <article className="relative h-[52svh] w-full overflow-clip md:h-[60svh]">
              {/* Plate must be WRAPPED to be positioned, never given `absolute`
                  directly: it hardcodes `relative` on its own wrapper, the two
                  position utilities collide, and the element silently collapses
                  to zero height with the image invisible.

                  `hot` grade: everywhere else photography is crushed down into
                  the black ground, but here it IS the section.

                  TRAVEL AND ZOOM ARE ONE KNOB, so the clip alone can never
                  carry this. The crop is 100vw wide by `100 + 2 × overhang`
                  percent of the panel tall and the clip fills it with
                  `object-cover`, so once that box outgrows 16:9 every extra
                  percent crops the sides in — 52 is 1.36x, 60 is 1.47x, 75 is
                  1.67x *and* starts upscaling a 1920x1080 source. There is no
                  cleverness that extends the budget; it is set by the source's
                  aspect ratio.

                  52/23% spends what is affordable: image 204% tall, travel 23%
                  *of that* = 46.9% of the panel each way — 253px each way on a
                  540px band, ~507px end to end, at a 1.36x crop with no
                  meaningful upscale (2.04 x 540 = 1102px, wanting 1961px of a
                  1920px source).

                  THE OTHER HALF COMES FROM THE TITLE MOVING THE OTHER WAY, and
                  that is the part that was missing. Parallax is *relative*
                  motion; a single sliding image has nothing to be relative to,
                  which is why every increase to `overhang` read as a smaller
                  gain than the maths promised. The title block counter-drifts
                  ±80px against the clip, so the differential the eye actually
                  integrates is ~667px, not 507px — and those 160px cost no crop,
                  no pixels and no zoom.

                  `driftWindow` 75 is the last of the free rate: crossing is
                  `(window/100) x viewport + panel height`, so 1215px here
                  instead of 1440px. Its floor is ~70, below which the panel
                  visibly freezes on entry and exit.

                  A SHORTER PANEL WOULD MAKE ALL OF THIS FREE — at 46svh the
                  no-zoom budget is ±48% of the panel instead of ±25% — and it is
                  still not on the table. The band height is the section's
                  rhythm. Don't. */}
              <div className="absolute inset-0">
                <Plate
                  media={row.image}
                  motion="drift"
                  overhang={52}
                  dy="23%"
                  driftWindow={75}
                  grade="hot"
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

              {/* THE TITLE COUNTER-DRIFTS, and it is half the parallax.
                  The clip travels DOWN as the panel rises; this goes UP, so the
                  differential the eye integrates is the sum of the two rather
                  than the clip alone. 160px of it, and unlike overhang it costs
                  nothing — no crop, no upscale, no zoom. It is also what makes
                  the panel read as a window with something behind it instead of
                  a picture with a caption stuck on.

                  ±80px against a 540px band, so the block stays well inside its
                  own panel at both extremes — this displaces, it never reveals,
                  and nothing here may drift far enough to leave the scrims that
                  are protecting it. `Drift` returns the settled position under
                  reduced motion, so the type is simply centred there. */}
              <Drift
                y={[80, -80]}
                className="relative mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center px-6"
              >
                <h3 className="scream-panel text-ink">{row.title}</h3>

                <Reveal delay={0.1}>
                  <p className="mono mt-6 max-w-md text-ink-muted md:mt-8">
                    {row.detail}
                  </p>
                </Reveal>
              </Drift>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
