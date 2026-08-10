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

## Scope — four beats

```
01  Hero            ANTON      the whole rig, pointer-reactive   chaos
02  Services        ANTON      9 full-bleed parallax panels      cinematic
03  Where we work   serif      typographic index + cursor frame  editorial
04  Footer          serif      blue CTA block + colophon         the close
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

A **kinetic editorial index**, not a second cinematic sequence. Eight industries as a giant caps
serif list against hairline rules, with exactly one photograph on screen: a preview frame that
follows the cursor.

The point is the change of rhythm. Services is scroll-driven, image-first, nine frames at once;
this beat is pointer-driven, type-first, one frame. Run the same interaction twice in a row and the
second one reads as a template.

- **No pin, and the page now has none.** This scene was 190svh of `ScenePin` with every block
  scrubbed against scene progress. An eight-row index cannot live in a pin — the list needs more
  vertical room than a viewport, and a pin's premise is that the viewport does not move.
  `SceneTrack` / `ScenePin` / `SceneLayer` / `Bloom` are correct and unused; keep the motion rules
  below, they are what the next pinned scene will need.
- **Beat 03 is unlit now.** `Bloom` reads scene progress and sits at its floor outside a
  `SceneTrack`, so the light on the 98.5% figure went with the pin. Two unlit beats out of four is
  what lets the hero and the footer read as lit at all.
- **Three of eight rows link.** The corporate-events, live-action-events and conferences case-study
  archives are the only ones AVN publishes. No destination is invented for the other five, and the
  arrow appears **only** where there is one — otherwise the asymmetry reads as five broken rows
  rather than as art direction.
- **The motion budget is deliberately small.** Frame ±26/38px with the cursor, ±90px leaning toward
  the active row, image ±14/20px counter to the frame inside a 9% overhang (≈41/39px of margin at a
  46svh frame). A frame that keeps up with the pointer is a cursor decoration; **raise the overhang
  before raising the travel.**
- **One React state change per row, none per pointer move.** Cursor position lives in motion values
  end to end. `getBoundingClientRect` is never called: the pointer is normalised against the
  viewport (scroll-proof, no layout read) and the active row's offset is arithmetic off a uniform
  list.
- **All eight preview images are stacked and cross-faded, not one swapped `src`.** Swapping means
  the photograph begins loading at the moment it is asked to appear, so the first hover of every row
  is a blank frame.
- **Touch gets scroll activation, not a fake cursor.** `(hover: none)` — never a width query, which
  gets a narrow laptop window wrong in both directions. The frame goes `sticky` at the top of the
  index and the active row is whichever crosses a thin -48%/-48% band. Nothing expands; it is not an
  accordion.
- **Dimming bottoms out at 0.4.** `--ink` at 0.4 on `--ground-1` is ~3.7:1, which clears AA at this
  size. Lower stops being quieter and starts being unreadable.
- `.display-index` exists because every other display class carries -0.02em/-0.03em tracking, which
  is right for lowercase serif at headline size and closes caps into a wall.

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
