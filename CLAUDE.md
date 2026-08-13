# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev     # next dev
npm run build   # next build
npm run lint    # eslint (flat config, eslint.config.mjs)
```

No test setup exists yet.

## What this repo is

A Next.js 16 / React 19 / Tailwind v4 landing page for Audio Visual Nation: a dark, immersive,
concert-styled site in five beats — **Hero → Services → Where we work → Get started → Footer**.

**`DIRECTION.md` is the source of truth.** Read it before changing anything visual.

`PLAN.md`, `AUDIO_VISUAL_NATION_DESIGN_SYSTEM.md` and `AWWWARDS_DESIGN_SYSTEM.md` describe a
*previous* build — warm paper ground, rationed accent, nine scenes. That site existed and was
deliberately replaced. Do not implement from them. They remain correct on content provenance only.

`docs/inventory.md` is the record of what AVN actually publishes and still governs every factual
claim.

## Architecture

```
app/page.tsx              the four beats
app/globals.css           tokens, both display faces, spectacle paint, interaction vocabulary
components/Loader.tsx     the every-visit curtain + useLoaded()
components/motion.tsx     scroll-linked transforms — SceneTrack, ScenePin, Lines, Reveal, Plate…
components/spectacle.tsx  the lighting layer — Bloom, Haze, Vignette, Marquee
components/scenes/        HeroScene (full-bleed banner commercial), ServicesScene,
                          WhereWeWorkScene (pinned film strip),
                          GetStartedScene (pinned image teardown)
lib/content.ts            every claim, service name, contact detail and image
scripts/                  ffmpeg transcodes for the service clips and the banner
```

Componentise around **scenes**, not reusable UI cards. A generic `Card` component is a design
failure here, not reuse.

## Constraints that are easy to violate

- **One motion system: Framer Motion (`motion` v13) + Lenis.** Not CSS scroll-driven animations,
  not GSAP, no raw scroll listeners. `WhereWeWorkScene` and `GetStartedScene` are the only scenes
  with motion JS of their own (measuring the strip; the desktop/reduced-motion switches).
- **`Plate` does not work inside a pin.** Its parallax is `useScroll` with viewport offsets, which
  freezes when the element is sticky and never crosses anything. Inside a pinned scene use a plain
  `next/image` scrubbed against scene progress — see `GetStartedScene`. `Plate` is correct everywhere
  in normal flow.
- **Velocity may drive images, never type.** `useScrollVelocity` and `Plate`'s `shear` exist for
  this. The marquee speed boost and the wordmark RGB split were both cut because velocity on type
  reads as jitter; that is the rule, and it is about type.
- **A scrim that dims a photograph and a scrim that protects type are two scrims.** If one element
  does both, the type loses its measured ground the moment the image brightens. `GetStartedScene`
  has both and `DIRECTION.md` records why.
- **The hero video is the one asset on the site that is not decorative.** It carries the animated
  wordmark and a sound design, so the `h1` is `sr-only` rather than absent, the sound toggle is a
  real focusable button outside the `aria-hidden` spectacle layer (WCAG 1.4.2), and the clip cannot
  be treated as safe-to-fail. Every *other* clip here is silent, `aria-hidden` and decorative.
- **Unmuted autoplay does not exist.** Browsers reject `play()` on an unmuted element without prior
  media engagement, and since the loader stopped being a tap gate there is no gesture to spend. The
  hero starts **muted, every time**; the floating `SoundToggle` is the gesture. Don't reintroduce an
  unmuted `play()` on load — it fails silently and can take the playback with it — and set `muted` as
  a property, not a JSX attribute.
- **The sound toggle floats and must stay reachable.** It is the only route to the audio and the only
  way to stop it, so it is `fixed` top-centre and rendered **outside `SceneTrack`** — the hero
  section is `overflow-clip`, which clips fixed descendants in Chrome. Don't move it back into the
  hero's floor strip; a stop mechanism that scrolls away is not a mechanism.
- **The sound toggle is a gauge, not a labelled button.** A rim tick-scale plus a `pathLength` level
  arc — the banner's channel meter bent into a circle, which is what keeps it from reading as
  borrowed chrome. Muted is a billboard: solid `--signal-hot` (7.6:1 with `--ground` type — never
  `--ink`, that's 3.8:1) and a nudge every 4s. Playing is furniture: all of it stops and the blue
  moves into the arc. No rings and no bloom behind it — both were built and cut.
- **Minimising is a size control, never a dismiss.** The collapsed badge keeps the gauge and stays
  the toggle, so the 1.4.2 stop mechanism can't be collapsed away. It folds itself once on unmute,
  from the click handler — not an effect on `muted` — and never re-opens itself.
- **The loader is on a timer and has nothing to press.** No gate, no "seen it" flag, no focus grab.
  Keep the `avn:loaded` dispatch synchronous anyway: it cues the hero's entrance *and* its playback,
  both of which want to be running before the blackout finishes.
- **Never ship a client video raw.** Masters go in gitignored `stock-source/`; `public/` gets the
  transcoded `+faststart` pair from `scripts/`. Pick CRF by measuring SSIM, not by eye.
- **`ScenePin` / `SceneLayer` / `Bloom` are unused by the page.** Where-we-work pins with its own
  sticky div rather than `ScenePin` because only the strip pins, not the masthead. They stay exported
  and correct; the rules below are what the next `SceneLayer` scene will need. `Bloom` reads scene
  progress, so outside a `SceneTrack` it renders at its floor.
- **A pin must earn its scroll.** Everything inside a pinned scene should be a `SceneLayer` scrubbed
  against scene progress. Fill a pin with in-view reveals only and it all arrives on the first
  screen, leaving the rest of the track as dead travel.
- **Never scene-scrub a heading a nav anchor can reach, and never put one inside a pin.** The
  where-we-work masthead sits above its track for exactly this reason.
- **Don't clip a horizontal scroller without the transform that moves it** — and if you clip it,
  off-screen links need an `onFocus` that scrolls the page, because `overflow: clip` gives the
  browser nothing to scroll.
- **Inside a pin, layers displace — they don't reveal.** Ranges start at a visible offset.
- **Never scene-scrub a heading reachable by a nav anchor.** `Lines scene` is fully hidden at
  progress 0, which is where the anchor lands. Use the in-view variant.
- **Never spring a spring.** `SceneTrack` smooths scene progress once; springing it again per layer
  only adds lag. Spring the source, then transform.
- **Never pass `absolute` to `Plate`.** Its wrapper hardcodes `relative`; the two position
  utilities collide and the plate silently collapses to zero height — no error, just an invisible
  image. Wrap it in a positioned div and give the plate `h-full w-full`.
- **`Plate`'s `overhang` is a zoom control, not just a parallax margin.** The crop is `100vw` by
  `100 + 2 × overhang` percent tall and the media fills it with `object-cover`, so once that box
  outgrows the source's 16:9 every extra percent crops the sides in — 26 is ~1.02x, 40 is 1.20x, 60
  is 1.47x on a 1440×900 desktop. A 16:9 clip in a 60svh full-bleed panel has a **±25% no-zoom
  travel budget** and nothing extends it — it is set by the source's aspect ratio. Travel must stay
  under `overhang`: `dy × (1 + 2 × overhang/100) < overhang`. Services runs 52/23% at window 75 — a
  deliberate 1.36x crop, and the last value before a 1920×1080 source starts upscaling.
- **A sliding image is only half a parallax — counter-drift the other layer.** Parallax is
  *relative* motion, so raising `overhang` always reads as less than the maths promises. Services'
  title block runs `Drift y={[80, -80]}` against the clip's downward travel: +160px of differential
  for no crop, no upscale, no zoom. **Reach for this, and for `driftWindow` (rate, free, floor ~70),
  before raising `overhang` (distance, paid in crop).**
- **Do not shrink the service panels to buy parallax.** It works — ±25% budget at 60svh becomes ±48%
  at 46svh — and it was tried and reverted. The band height is the section's rhythm. Tables in
  `DIRECTION.md`.
- **Before debugging parallax, reload the page.** After a hot reload while scrolled deep,
  scroll-linked components remount reading progress as 1 and sit frozen at the end of their range.
  It looks identical to broken parallax and isn't.
- **The loader shows on every visit. Don't add a "seen it" flag.** It counts, lands, blacks out —
  three states on timers. Don't remove its two `setTimeout` failsafes: rAF and
  `onAnimationComplete` never fire in a hidden tab, so without them a page opened in a background
  tab never counts out and never unmounts. The ceiling one goes straight to `begin`.
- **Keep the landing beat (`LAND_MS`).** At 100 the brackets pull in, the fill completes, the count
  drops to HUD texture and the meters slam — that beat is what the tap gate used to occupy. Cutting
  from `099` straight to black throws the choreography away in the last frame anyone watches.
- **The curtain blacks out, it does not lift, and the timings are measured from the footage.** The
  banner holds pure black for its first 320ms; the whole exit fits inside that, so it is black
  fading over black. Don't restore the slide and don't widen the durations without re-measuring —
  `DIRECTION.md` has the table and the ffmpeg command.
- **The loader's fill may only ever add light.** The centred wordmark is stroked, and a filled copy
  is clipped to the count on top of it. Legibility must never depend on the fill — that is what
  keeps a stalled count readable, and it is the rule the retired follow-spot gate was built on.
- **Contrast is checked, not eyeballed.** Light text on `--signal` fails (3.8:1). Bloom over blue
  lifts the ground and breaks white text. `DIRECTION.md` has both numbers.
- **The spectacle layer is always `aria-hidden` + `pointer-events-none`**, and drives only
  `transform`/`opacity`.
- Reduced motion keeps the static paint (bloom, haze, vignette) and drops the movement. Base styles
  must always be the *settled, visible* state — never hide content behind an animation.
- Mobile is a recomposition of the same motion language, not a static fallback.
- Content claims come from `docs/inventory.md` — don't invent stats.
- No flashing/strobe effects without working out the WCAG 2.3.1 luminance budget first.

## Next 16 notes

- Tailwind v4: config lives in `app/globals.css` via `@import`/`@theme`, not `tailwind.config.js`.
- Route component props use the generated global types (`LayoutProps<"/">`, `PageProps<...>`) — see
  `app/layout.tsx`. Don't hand-write those prop types.
- Version-specific API docs ship in `node_modules/next/dist/docs/`; consult them over training-data
  recall.
