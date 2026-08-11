# DIRECTION.md — Audio Visual Nation

**This supersedes `PLAN.md`, `AUDIO_VISUAL_NATION_DESIGN_SYSTEM.md` and `AWWWARDS_DESIGN_SYSTEM.md`
as the source of truth for visual direction and page scope.** Those three documents describe a
warm-paper editorial site with rationed accent colour and a nine-scene narrative. That site was
built, and then deliberately replaced. Read them for the reasoning if you like; do not implement
from them.

They remain accurate on exactly one thing: **content provenance**. `docs/inventory.md` is still the
record of what AVN actually publishes, and `PLAN.md` §34 still holds — the design can be
experimental, the claims cannot be.

---

## The direction

Dark, immersive, explosive. A concert, not a magazine.

The ground is a near-black with a blue cast (`#08080A`), so the page reads as an unlit stage rather
than a dark-mode toggle. Everything else is light on that stage: bloom, haze, the video. The
old rule that Signal Blue is "a signal, never decoration" is **reversed** — blue is the rig now. It
is still the only hue on the page, so the restraint moved from *how much blue* to *only ever blue*.

Two display faces, split by volume:

| Face | Role |
|---|---|
| **Anton** (`--font-condensed`) | The scream — hero, services rows, the figure |
| **Instrument Serif** (`--font-display`) | The weight — where-we-work heading, the close |
| Geist / Geist Mono | Body and the machine layer |

A headline picks one or the other. Never both in the same block.

## Scope — five beats

```
01  Hero            ANTON      the whole rig, pointer-reactive   chaos
02  Services        ANTON      9 full-bleed parallax panels      cinematic
03  Where we work   serif      pinned horizontal film strip      editorial
04  Get started     ANTON      pinned image teardown, 3 stages   immersive
05  Footer          serif      blue CTA block + colophon         the close
```

### The load-in

`components/Loader.tsx` runs on **every visit** — no sessionStorage, no "already
seen" flag. That is deliberate; don't add one.

Two stacked panels lift away in sequence, black then signal-blue, over ~1.1s. A
curtain going up before a show — which is also why the reveal runs
bottom-to-top: a rising curtain uncovers the floor first.

- **The counter is not pure theatre.** It eases 0 → 100 over 1.5s for the look,
  but the exit is *additionally* gated on the window `load` event, so a slow
  connection genuinely waits. A 4s ceiling caps both.
- **Two failsafes, both load-bearing.** `requestAnimationFrame` does not run in a
  hidden tab, so a purely rAF-driven loader left in a background tab would still
  be covering the page when the visitor switched to it — permanently. A
  `setTimeout` forces the lift, and a second one forces the unmount (because
  `onAnimationComplete` never fires while hidden either). Timers still fire when
  hidden; rAF does not. Do not remove either.
- **The handoff is an attribute plus an event**, read through
  `useLoaded()` / `useSyncExternalStore`. It fires when the curtain *starts*
  lifting, so the hero rises into the gap rather than popping in after.
- Under `prefers-reduced-motion` it holds at 100 and cross-fades out instead of
  sliding.

Only the hero's two dramatic layers are gated on it — the wordmark and the
plates. The smaller furniture settles behind the curtain, so the stage is
already dressed when it clears and the big elements arrive last.

### The hero

A live concert loop (`public/stock-media/concert-stock.mp4`, 1280×720, ~11s)
plays behind everything — the page's largest source of movement and the room the
whole hero is lit against. Over it: an exploded contact sheet of six production
stills, a marquee running the floor — and `AUDIO / VISUAL / NATION` dead centre at
`min(27vw, 25svh)`.

> Beams and a cursor-following spot were both built here and both cut. The
> video does the lighting; adding fixtures on top of it only fought the footage.
> **The two diagonal ribbons went the same way**: a loop of running text crossing
> the headline competes with it instead of framing it. The marquee stays because
> it runs along the floor, clear of the type — but it lost its scroll-velocity
> boost, as did the wordmark's RGB split. Velocity-driven type reads as jitter.

**The video's scrim is load-bearing.** At full brightness the footage is a light
source: the plates stop reading as separate objects, and white type over a
cutting camera loses contrast several times a
second. `brightness(0.62)` plus a 62% ground scrim was measured against every
frame of the clip — worst-case luminance behind the wordmark is 0.049, so white
holds 10.6:1 throughout. **Change either value and re-measure**; a single
screenshot proves nothing about a moving image.

It is decorative, muted and `aria-hidden`, with `bg-ground` behind it so the
stage is still black if it fails to load, and it holds its first frame under
`prefers-reduced-motion` rather than looping.

**Chaos works because exactly one thing is stable.** The wordmark is perfectly
centred, perfectly symmetrical, never rotated, and counter-swims at only 8px.
Everything else is off-axis and moving. Rotate the mark too and the composition
stops reading as designed and starts reading as broken.

Three constraints hold it legible:

- **The plates clear the centre.** `PLOT` positions are pushed to the edges so
  the mark has an unlit corridor through the middle. Nothing bright crosses the
  middle third, or the type sits on photographic noise.

Pointer position drives every layer at its own depth, so the stage swims the
moment the cursor moves — alive on first visit without needing a scroll or a
click. Depth is literal: the wordmark counter-swims 8px and its three lines
drift at 10/20/13px, the plates up to 68px. The plates also carry a slow idle
float on their own timers, which is what keeps the stage alive before anyone
touches it — and on touch, where there is no pointer to swim against, it is the
only movement they get. The primary CTA is magnetised through a padded hit area
larger than the button itself, so the magnet has somewhere to pull from.

The per-line wordmark drift lives on the **mask**, not the inner span: the mask
is `overflow: hidden` for the vertical reveal, so an x transform inside it
shears the letters off at the line box.

### Services

Nine full-bleed cinematic panels, one per discipline. They do **not** stack,
pin, overlap or cover one another — each is a tall full-width plate scrolling
normally with the page, and the entire effect lives in one place: the photograph
inside each panel moves on its own timeline, at a different rate to the panel
carrying it. Everything else is deliberately still, because a second competing
motion would flatten the only one that matters.

- **Panel height and scroll rhythm are separate concerns.** The band is
  full-bleed in width and **~60svh in height** (52svh on phones) — never 100vh.
  The gap between panels (20svh desktop, 14svh mobile) is what gives the page
  air and keeps these reading as discrete cinematic bands rather than one
  continuous wall of imagery. The parallax gets its travel from the panel's
  whole crossing of the viewport — viewport + panel height, over 1.5 screens —
  so a shorter band costs it almost nothing.
- **svh, not vh.** Mobile browser chrome makes `vh` taller than the visible
  area, and a band sized in `vh` gets its bottom edge cropped under the URL bar.
- **The parallax maths, and its ceiling.** `Plate motion="drift"` renders the
  image at 128% of panel height, offset `-14%`, translating `dy` of its own
  height. At `dy="10%"` that is 12.8% of the panel each way (~25% end to end).
  Measured on a 561px band: image 718px, overhang 79px each side, max travel
  71.8px — **8px of margin.** The overhang is what guarantees no edge is ever
  exposed, so **`dy` past ~11% starts showing ground.** Vertical only;
  horizontal drift on a full-bleed panel has nowhere to hide.
- **Content is vertically centred in its panel.** Because the band is shorter
  than the viewport it is always fully on screen while the panel is visible — no
  position maths, at any breakpoint. It travels with its panel and has no motion
  of its own.
- **Scrim geometry was measured, not guessed.** Across all nine services the
  title glyphs end between 25% and 44% of the viewport ("PROJECTION" is the
  longest), so the left ramp's midpoint sits at 55% — still ~0.5 alpha under the
  longest title while giving the photograph back the right half of the frame.
- **Six photographs, nine services.** Repetition is capped at twice each and
  never adjacent; `focus` (object-position) crops reuses differently so they do
  not announce themselves as the same frame. If better photography arrives, give
  every row its own image and drop the `focus` values.

The previous Services section — a nine-row typographic index with a
cursor-tracked image preview — was replaced wholesale by this.

### Where we work

A **horizontal film strip**: eight tall frames running sideways across a pinned viewport, driven by
the page's vertical scroll. Seven photographs and one flat Signal Blue card.

**Image-led, not type-led.** The industry name is a caption on the frame; the only large type is the
heading above the strip. **This is the only element on the page that moves sideways**, and that axis
is the whole reason it does not read as Services again — same photography, same `hot` grade,
orthogonal motion. The inner parallax is horizontal too: the strip travels left, the image inside
each frame travels right, so the photographs lag their frames.

- **The masthead sits above the pin, in normal flow.** `#where-we-work` is a nav destination, and a
  heading inside a pinned track is a heading that may not exist yet at the progress the anchor lands
  on. Only the strip is pinned.
- **420svh of track for ~200vw of travel** — about 1.2px sideways per pixel scrolled on a 16:9
  window. Shorten the track and the strip outruns the scroll.
- **Travel is measured, never computed from the CSS.** One `ResizeObserver`, two `offsetWidth`s.
  Deriving it from the frame/gap/padding numbers works right up until someone changes a padding, and
  then the strip silently dead-ends early or runs off the end.
- **One switch decides everything: `(min-width: 1024px)` and not reduced motion.** On it: pinned
  track, transformed strip, `overflow-x: clip`. Off it: no pin, native swipe, `overflow-x: auto` —
  which is also exactly what a reduced-motion visitor should get. **Never clip the viewport without
  the transform**, or frames 4–8 become unreachable.
- **`overflow: clip` is not a scroll container, so keyboard focus needs help.** Tab onto the link in
  frame 07 and the browser has nothing to scroll; focus lands off-screen. The page scroll is what
  moves the strip, so `onFocus` converts the frame's offset into a scroll position. Any future
  clipped horizontal scene needs the same.
- **The inner parallax budget.** Image inset -12% each side (124% wide), travelling 7% of the frame
  each way — ~8.7% spent against 12% of margin. **Raise the inset before the range.**
- **Frame 08 has no photograph.** Seven images and then flat `--signal-deep` is what makes "AND
  MORE!" read as the end of the roll rather than an eighth industry. White on it is 8.7:1,
  `--signal-soft` 6.6:1.
- **Three of eight frames link** — the corporate-events, live-action-events and conferences
  case-study archives, the only ones AVN publishes. No destination is invented for the other five,
  and the arrow appears **only** where there is one to follow.
- **The 98.5% figure is no longer on the page.** Its copy stays in `lib/content.ts`, unused and still
  only usable as a set with its qualifier — the provenance work is the expensive part, and the next
  beat that wants a statistic wants that one.
- `.display-index` exists because every other display class carries -0.02em/-0.03em tracking, which
  is right for lowercase serif at headline size and closes caps into a wall. Its size is set by one
  string: "CORPORATE MEETINGS" on one line inside a 34vw frame.

### Get started

A **pinned image teardown**: 360svh of track, one viewport held, and inside it one photographic
world pulled apart and rebuilt three times. Brief → production → event.

The aperture is a small centred frame built from **three clipped windows onto the same photograph**,
each inner copy sized to the whole group and offset by its own index so the picture is continuous
across the seams. It tears along those seams, the crew is revealed through the gap, then the slabs
scatter off-frame and the show — full-bleed and heavily scrimmed since the first frame — comes up to
fill the screen.

- **The offset is the effect.** Three adjacent slabs each `cover`-cropping the same file show three
  different crops and read as three photographs. `w-[300%]` plus `left: index × -100%` is what makes
  them one image until they move. Break it and the whole section collapses into a card layout.
- **`Plate` cannot be used inside this pin.** Its parallax is `useScroll` with viewport offsets — an
  element-crossing measurement that freezes when the element is sticky. Every layer in the pin is a
  plain `next/image` scrubbed against scene progress. `Plate` is still right for the finale, which is
  in normal flow.
- **Velocity drives images, never type.** "Nothing hangs off scroll velocity" was learned from the
  marquee's speed boost and the wordmark's RGB split, both on type. The image case is already
  sanctioned — `useScrollVelocity` is exported and `Plate` ships `shear`. Here it widens the tear and
  throws the foreground plate; no glyph moves because of it.
- **Two scrims, two jobs.** The show's scrim is a *dimmer*: it lifts 0.70 → 0.10 across almost the
  whole track, which is how a photograph changes exposure mid-scroll without repainting a CSS filter
  every frame. The type scrim never moves — it is the measured protection the titles need, and it has
  to be independent of the dimmer or the type loses its ground at the exact moment the lights come up.
- **The type ramps here are SHORT, and that is the point.** Services and where-we-work put type over
  full-bleed images, so their full-height ramps cost nothing. This stage centres a photograph in the
  frame, so a full-height ramp is laid straight across the subject — the first cut used their numbers
  (88% and 72%, stacked) and dimmed the thing the section is about in order to protect a title in the
  corner. Both ramps now die by 55%/50%. `.scream-stage` is 44–120px, so it is WCAG *large* text at
  3:1; the 11px mono marker in the same corner is what sets the corner density and the mark to
  re-measure.
- **The dimmer is not a strobe.** Monotonic over ~190svh. Nowhere near WCAG 2.3.1.
- **TRACK LENGTH, WINDOW WIDTH AND TRAVEL ARE THREE DIFFERENT KNOBS.** This scene went
  300 → 220 → 360svh learning that, and the round trip is the lesson worth keeping.
  - A progress window costs `window × (H − 100)` svh of scroll. At 220svh a 0.06 label handover is
    **7svh** — a snap, however small the travel. At 360svh the same window is 21svh. **If a transition
    feels aggressive, lengthen the track first**; it slows everything proportionally and costs nothing
    but page height.
  - Shrinking the *travel* also calms motion, but it makes the handover harder to read, and past a
    point the composition stops visibly changing at all. It is the second resort, not the first.
  - Amplitude has a floor as well as a ceiling. The original 300svh cut read as **stuck** because the
    aperture scaled only 1 → 1.08 across the opening 90svh — every layer was scrubbed, satisfying the
    letter of "a pin must earn its scroll" while breaking it entirely.
  - **Extra length is only safe if every hold has something moving slowly inside it.** Here the
    aperture grows through stage 01, the crew through stage 02, and the show scales and brightens
    across the whole track. That is the difference between cinematic and frozen.
  Current settings: 360svh, handover windows ~0.08 opacity / ~0.13 position (≈21svh), title ±56px,
  numeral ±108px, shear 1°. `getStarted.timeline.check.mjs` asserts no handover falls under 15svh and
  that both holds still move.
- **A LABEL MUST NEVER CAPTION THE PREVIOUS IMAGE, and the margin is not where you think.** The
  outgoing image has to reach opacity 0 *before the incoming label is above 0* — not merely before the
  label finishes arriving. The first cut ran the tear to 0.62 while label 02 lit at 0.37, so "BOOK A
  PROFESSIONAL CREW" sat over a control room still sliced in three for a third of the section. The
  second cut fixed the gross error and still overlapped by four hundredths, which is enough: at 120px
  of Anton a 15%-opaque title is plainly readable. The image states and the label states must be the
  *same* states. Asserted in `components/scenes/getStarted.timeline.check.mjs` — run it with `node`
  after touching any progress number in that scene.
- **Handovers between elements stacked in the SAME slot must not overlap.** Overlapping avoids hard
  cuts when the elements are in different places; here all three labels share one anchor, so
  cross-fading two 120px titles through each other is a double exposure. It read as the text being
  faded and broken. Each label is fully out before the next begins, with a ~0.06 beat between them —
  and those beats fall over the tear and over the lights coming up, so the image has the stage to
  itself during both transitions.
- **Opacity windows are tighter than position windows.** ~0.06 to reach full versus ~0.12 to drift, so
  a title spends as little time as possible semi-transparent. Matching the two is what made the type
  look like it was fading rather than arriving. For the same reason both label lines are solid white:
  a 65% connective line reads as a rendering fault at this size, not as hierarchy — the line break
  already does that work.
- **Things that must leave the frame should dissolve, not be thrown.** The slabs were sent to ±118%
  to carry them bodily off-screen and still came to rest with a ~3vw sliver pinned to the viewport
  edge, because group scale compounds the travel. A modest drift plus an opacity ramp reads as
  material clearing the stage, and nothing can strand at an edge because nothing is there when it
  arrives. Slabs dissolve at 0.62–0.84, the crew after them at 0.70–0.94, so the show is last.
- **The stage labels carry no eyebrow number.** The `01` marker was saying the same thing three times
  — as the numeral behind the title, as the eyebrow, and as the list position — and it was the only
  small furniture in a composition whose argument is scale. The numeral is the only number now,
  `aria-hidden` at 20%, which means **the `<ol>` is load-bearing**: it is the only thing left telling
  assistive tech these are three ordered steps. Hierarchy moved inside the type instead — line one is
  the connective phrase at 65% white, line two the payload noun at full white, so the eye lands on
  EVENT NEEDS / PROFESSIONAL CREW / SUCCESSFUL EVENT. Break the labels after a function word and you
  orphan a two-letter line at 120px of Anton, which reads as a mistake.
- **The tear is re-blocked, not disabled, in portrait.** Three slabs across a phone are 110px slivers,
  and moving them sideways reads as a glitch. Portrait scatters them along the long axis — up, right,
  down. Same choreography, different frame. This is the one thing that cannot be a media query,
  because it lives in motion values, so `useWide()` exists here as it does in where-we-work.
- **Reduced motion is not the pin held still.** A frozen 300svh track is three screens of nothing and
  only one of the three stages would be legible. It renders three full-width plates in sequence
  instead — same photographs, same titles, same order, transformation removed rather than faked.
- **The CTA is in normal flow, not the tail of the track.** Scrubbing it in at 0.9 would leave two
  real links at opacity 0 for most of the section, and the `onFocus` handoff that fixes that for
  where-we-work only works on something focusable. A scrimmed plate is cheaper than that hazard.
- **`.scream-stage` and `.scream-numeral`** are sized here: the title against "PROFESSIONAL CREW"
  (~7.1em of Anton) and the numeral against both axes like `.wordmark`, since it is cropped
  horizontally and must not outgrow a short landscape viewport. The numeral is `aria-hidden` graphic
  material at 15%; the readable number is the 11px mono marker.
- **What was tried and cut, twice.** A procedural SVG schematic assembling on scroll — it was an
  infographic, the animation *was* the design, and with motion off there was nothing left. Before
  that, the same schematic laid out as three modules across a wide strip: nothing in it translated
  horizontally and it still read as where-we-work, because a wide composition assembling in reading
  order is a horizontal progression whether or not a transform is involved. **Composition is the
  interaction, not just the transforms.**

Services carries **no ambient light at all**, on purpose. It is nine rows of Anton at 4.75rem —
already the loudest static block here — and lighting it too would leave the hero nothing to be
louder than. Two of four beats being unlit is what lets the other two read as lit.

The page previously ran nine scenes (promise, contrast ledger, crew sequence, pressure, work shelf,
process, closing). Those were cut. Their verified copy is in git history and still sourced in
`docs/inventory.md` if any of it returns.

## Rules that still bind

- **Content claims come from `docs/inventory.md`.** The 98.5% figure never appears without its
  published qualifier. No award-show or broadcast credentials — AVN does not publish any.
- **One motion system.** Framer Motion (`motion` v13) + Lenis. No GSAP, no CSS scroll timelines, no
  raw scroll listeners. `components/motion.tsx` owns scroll-linked transforms;
  `components/spectacle.tsx` owns the lighting.
- **The spectacle layer is `aria-hidden` and `pointer-events-none`, always.** It drives `transform`
  and `opacity` only; the gradients themselves are static paint in `globals.css`.
- **Reduced motion keeps the paint and drops the movement.** Bloom, haze and the vignette are art
  direction, not animation — removing them would hand a motion-sensitive visitor a different design
  rather than the same one held still.
- **Contrast is checked, not eyeballed.** Two live traps, both already hit once:
  - Light text on `--signal` (`#4B6FFF`) is **3.8:1 and fails**. The hero CTA is therefore
    `bg-signal-hot` with near-black ink (7.1:1). The footer grounds on `--signal-deep` (8.7:1).
  - **Bloom over blue breaks contrast.** Screen-blending `--signal` onto `--signal-deep` lifts the
    ground toward `#5E8DFF`, where white falls to ~3.1:1. Keep blooms off the type.
- **No flashing.** A scroll-driven strobe was built and cut. If one returns, work out the
  WCAG 2.3.1 luminance budget before it ships, not after.

## Motion rules worth not relearning

- **A pin must earn its scroll.** If everything inside a pinned scene is an in-view reveal, it has
  all arrived within the first screen and the rest of the track is dead travel — you scroll and
  nothing happens. Every block in a pin should be a `SceneLayer` scrubbed against scene progress at
  its own rate. Where-we-work was 240svh of this before it was fixed.
- **Inside a pin, layers displace — they do not reveal.** Every range starts at a *visible* offset.
  `Lines scene` is the exception and the trap: it starts each line fully outside its mask at
  progress 0, which is exactly where a nav anchor drops you, so the heading simply does not exist on
  arrival. Use the in-view variant for anything reachable by anchor.
- **Don't spring a spring.** `SceneTrack` already smooths scene progress; springing it again per
  layer just adds lag between the scrollbar and the layer. Spring the source, then transform.
- **Nothing hangs off scroll velocity.** The marquee's speed boost and the wordmark's RGB split both
  did, and both read as jitter on the type. Scroll *position* is a clean signal; velocity is not.
- **The marquee is hero-only, and stays on the floor.** On four scenes it became wallpaper; across the
  wordmark it becomes interference.

### Dev-server artifact — read before debugging parallax

After a hot reload while scrolled deep into the page, scroll-linked components remount and can read
their progress as already `1`, sitting frozen at the end of their range. This looks exactly like
broken parallax and is not. **Reload the page and re-measure before diagnosing anything.** More than
one "stalled spring" during this build turned out to be only this.

## Commands

```bash
npm run dev     # next dev
npm run build   # next build
npm run lint    # eslint
```

No test setup. Verification is `lint` + `build` + driving the page in a browser.
