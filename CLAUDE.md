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
concert-styled site in four beats — **Hero → Services → Where we work → Footer**.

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
components/scenes/        HeroScene, ServicesScene, WhereWeWorkScene
lib/content.ts            every claim, service name, contact detail and image
```

Componentise around **scenes**, not reusable UI cards. A generic `Card` component is a design
failure here, not reuse.

## Constraints that are easy to violate

- **One motion system: Framer Motion (`motion` v13) + Lenis.** Not CSS scroll-driven animations,
  not GSAP, no raw scroll listeners. `WhereWeWorkScene` is the only scene with motion JS of its own
  (pointer tracking for the preview frame).
- **The page has no pinned scenes.** `SceneTrack` / `ScenePin` / `SceneLayer` / `Bloom` are still
  correct and still exported — the rules below are what the next pinned scene will need. `Bloom`
  reads scene progress, so outside a `SceneTrack` it renders at its floor; don't reach for it in a
  flowing scene.
- **A pin must earn its scroll.** Everything inside a pinned scene should be a `SceneLayer` scrubbed
  against scene progress. Fill a pin with in-view reveals only and it all arrives on the first
  screen, leaving the rest of the track as dead travel.
- **Inside a pin, layers displace — they don't reveal.** Ranges start at a visible offset.
- **Never scene-scrub a heading reachable by a nav anchor.** `Lines scene` is fully hidden at
  progress 0, which is where the anchor lands. Use the in-view variant.
- **Never spring a spring.** `SceneTrack` smooths scene progress once; springing it again per layer
  only adds lag. Spring the source, then transform.
- **Never pass `absolute` to `Plate`.** Its wrapper hardcodes `relative`; the two position
  utilities collide and the plate silently collapses to zero height — no error, just an invisible
  image. Wrap it in a positioned div and give the plate `h-full w-full`.
- **Services' parallax has a hard ceiling.** `Plate motion="drift"` overhangs the crop by 14%, so
  `dy` past ~11% exposes the image edge. See `DIRECTION.md` for the maths.
- **Before debugging parallax, reload the page.** After a hot reload while scrolled deep,
  scroll-linked components remount reading progress as 1 and sit frozen at the end of their range.
  It looks identical to broken parallax and isn't.
- **The loader shows on every visit. Don't add a "seen it" flag.** And don't remove its two
  `setTimeout` failsafes — rAF and `onAnimationComplete` never fire in a hidden tab, so without
  them a page opened in a background tab stays behind the curtain forever.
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
