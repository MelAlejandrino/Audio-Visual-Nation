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
| **Anton** (`--font-condensed`) | The scream — hero, services rows, where-we-work and its captions, the figure |
| **Instrument Serif** (`--font-display`) | The voice — every deck (`.deck`), the close |
| Geist / Geist Mono | The machine layer |

A headline picks one or the other. Never both in the same block.

**Three registers, three jobs.** Anton shouts, the serif speaks, the mono layer reports. Every
masthead is `.scream-h2`; every sentence under a masthead is `.deck`; every label, coordinate,
caption-of-record and button is `.mono`. There is no fourth voice — the decks used to be set in
Geist Sans, which belonged to none of the three and is why the sans is now body default only.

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

**The curtain lifts itself, and it no longer lifts at all.** It counts, it lands,
it blacks out. Three states — *arming → standby → blackout* — and nothing to
press.

> **This was a gate, at the client's instruction it no longer is.** A
> `Click to Begin` control sat in the middle and waited for a tap, because a tap
> is a user gesture and a user gesture is the only thing that buys unmuted
> `play()`. The client asked for autoplay and a floating toggle instead. The trade
> that was made, stated in both directions: **the site no longer costs a tap to
> see** — which was a real conversion cost — and **the hero's sound is no longer
> deterministic**, because it now starts muted every time and waits for someone
> to press the toggle. The way back is `LAND_MS`: replace the `setTimeout(begin)`
> in `land()` with a control that calls `begin()` and the gesture returns.

**The desk is in standby.** The banner commercial carries its own
broadcast overlay — corner brackets, a lat/long readout, `CHANNELS 128 / 128`, a
UTC clock, a channel meter up the right edge, `STATUS LIVE`, big outlined
condensed type. The curtain wears the same instrument before the show, so the cut
into the footage is not a cut between two visual worlds: it is one readout going
live. Concretely, and all of it mirrored from the asset rather than invented:

- The **corner brackets** frame the same rectangle the video frames. They are
  the one element that survives the cut unchanged.
- The **counter is said twice** — `000`–`100` in Anton, and the same number as
  `CHANNELS 000 / 128` arming beneath it.
- The **UTC clock runs for real**, starting from a placeholder so the server and
  the first client render agree.
- `STATUS` reads **`Soundcheck` → `Standby` → `Live`**, and flips to signal-hot
  on the handover.
- The **meter idles on its own timers** (prime-ish periods so the bars never
  lock into step) and **leans toward the pointer's height** — the desk
  responding to the hand on it. On the handover every bar slams to full: master up.

**The wordmark is outlined, and the fill is the progress.** `AUDIO / VISUAL /
NATION` sits in the middle in stroked Anton with a filled copy behind the same
box, clipped left-to-right to the count — so the name inks itself in as the page
loads and is solid at `100`. **The stroke is what guarantees legibility** (15:1 on
ground); the fill only ever *adds*, so a stalled count reads as an outlined
wordmark rather than a missing one. That rule outlived the button it was written
for. The screen-blended `.gate-bloom` still tracks the pointer and still breathes
on its own timer, which is what keeps the panel alive on touch.

> **What went with the gate:** the radial `mask-image` that lit `Click to Begin`
> where the pointer fell, and the box-measuring it needed (`mask-image` resolves
> against the *element's* box, so a viewport pointer had to be rebased into the
> label's coordinates, measured on arm and on resize). One `clip-path` off a
> number the loader already has replaces all of it, and behaves identically on
> touch. `SoundRings` went too — an affordance around something you cannot press
> is decoration.

**The landing beat is `LAND_MS` (760ms)**, and it is what the tap used to occupy:
at `100` the brackets pull in, the fill completes, the count drops to HUD texture
at 16% and the meters slam. Then the blackout. Cutting straight from `099` to
black throws away the choreography in the last frame anyone watches.

**The dispatch stays synchronous** — `begin()` fires `avn:loaded` in one
statement, sets the attribute in the next. It no longer rides a user activation
(there is none), but it is still what cues the hero's entrance *and* its
playback, and both want to be running before the black has finished fading.

### The blackout — why nothing slides

The curtain used to slide away bottom-to-top over ~1.1s. **Against this footage
that was wrong**, and measurably so: the banner opens explosively, and a curtain
still travelling while the picture detonates reads as two things happening at
once rather than one thing starting.

**The footage names the correct transition.** Its first **320ms are pure black**
(YAVG 16.8 — limited-range black) before it ramps to ~100 over the following
0.7s. It already opens the way a show opens: out of darkness. So the curtain
stops lifting and goes dark instead, inside that window:

| ms from handover | What moves |
|---|---|
| 0 | `play()` from frame 0, muted — the picture is black |
| 0–120 | Blue panel dims out *behind* the black one |
| 0–140 | Content extinguishes: wordmark, brackets, meter slam to full and go |
| 140–320 | Black panel fades — **black over black, an invisible seam** |
| 320 | Curtain unmounted; the picture starts to come up |

**Black fading over black is why there is no join to see.** The blue panel has
to be gone *first*: it is only revealed as the front panel clears, so a slower
blue fade would flash a blue wash over the video at precisely the wrong moment.
Widen any of these numbers and the seam starts to show. Re-measure the opening
black window if the client ever supplies a new cut:

```bash
ffmpeg -i public/stock-media/banner/loop.mp4 -t 3 \
  -vf "signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null -
```

- **The counter is not pure theatre.** It eases 0 → 100 over 1.5s for the look,
  but landing is *additionally* gated on the window `load` event, so a slow
  connection genuinely waits. A 4s ceiling caps both.
- **The bottom-to-top reveal is gone with the slide.** It was there because a
  rising curtain uncovers the floor first; there is no longer a curtain in
  motion to have a direction.
- **Two failsafes, both load-bearing.** `requestAnimationFrame` does not run in a
  hidden tab, so a purely rAF-driven loader left in a background tab would never
  count out at all. A `setTimeout` goes **straight to `begin`** (it skips the
  landing beat on purpose — a curtain that stalls now traps the visitor behind an
  opaque panel with nothing to press), and a second one forces the unmount after
  lifting, because `onAnimationComplete` never fires while hidden either. Timers
  still fire when hidden; rAF does not. Do not remove either.
- **It is a `progressbar` the whole way through.** It used to drop the role on
  arming, because an armed curtain was a control and `aria-valuenow` would have
  announced a finished loading bar over the thing you needed to press. It reports
  progress until it leaves now, takes no focus, and never enters the tab order.
- **It never swallows the pointer.** `pointer-events-none` on the container; the
  front panel alone takes them, and only while it is opaque, because the spot and
  the meter lean need pointer moves.
- **`begin()` is guarded by a ref, not by `lifting`** — the timers that call it
  close over the first render's state.
- **The handoff is an attribute plus an event**, read through
  `useLoaded()` / `useSyncExternalStore`. It fires when the curtain *starts*
  lifting, so the hero rises into the gap rather than popping in after.
- Under `prefers-reduced-motion` it lands after 400ms, holds 200ms and cross-fades
  out instead of sliding.

The hero's floor furniture and its playback are gated on this. The video starts
at the curtain lift, not before: a title animation that plays out behind an
opaque loader is a title animation nobody saw.

### The hero

**The commercial is the composition.** `public/stock-media/banner/loop.mp4` —
AVN's own 48s editorial spot, 1920×1080, played full-bleed and ungraded. It
animates `AUDIO VISUAL NATION` in its own type and carries a sound design.
Around it: a marquee on the floor, and a bar of CTAs, metadata and a scroll cue
along the bottom. **The middle of the frame is empty by design.**

> **What the spot replaced, and why.** This scene used to build its own title: a
> 27vw CSS wordmark with a colour wave, dead centre, and an exploded contact
> sheet of six production stills swimming against the pointer at up to 68px of
> depth. All of it is gone. It existed to manufacture a title treatment the
> footage now delivers, and keeping it meant occluding the one asset we were
> asked to feature and dimming an edited spot by 62% to survive on top of it.
> The earlier cuts still hold for the same reason: beams, a cursor-following
> spot and two diagonal ribbons were each built and each cut because the video
> does the lighting and anything laid over it fights the footage. The marquee
> survives because it stays on the floor, clear of everything.

**Two scrims, two narrow bands, and nothing across the middle.** The old hero
dimmed the entire frame to 38% to protect type. These pay only for the top and
bottom and leave the middle ~54% of the picture untouched:

| Band | Paint | Protects |
|---|---|---|
| Top 16% | `from-ground/92 → /85 at 55% → transparent` | The nav, which is fully transparent at scrollY 0 |
| Bottom 30% | `from-ground/96 → /88 at 63% → transparent` | The CTA row and the metadata strip |

**The alphas are measured, not chosen.** Box-averaged over text-sized cells
across all 1199 frames, *both* bands peak at full white (Y=235, limited range) —
this is a bright spot top and bottom, median cell 161 top / 135 bottom. Worst
case, 11px `--ink-muted` (L=0.327) needs **0.83** ground behind it to clear
4.5:1; white `--ink` needs only 0.58. Every value above is the 0.83 plus margin,
which puts `--ink-muted` at ~4.9:1 and `--ink` at ~12.5:1 against a pure-white
frame. **Re-measure if either moves**, and measure the way this was measured:
peak-pixel luma is useless here (it hits 255 on nearly every frame), so average
into cells the size of a text run first. A single screenshot proves nothing
about a moving image.

```bash
ffmpeg -i public/stock-media/banner/loop.mp4 \
  -vf "crop=iw:ih*0.20:0:ih*0.80,scale=32:6:flags=area,signalstats,\
metadata=print:key=lavfi.signalstats.YMAX:file=-" -f null -
```

**This video is not decorative, which makes it the one exception on the site.**
Every other clip here is silent, `aria-hidden` and safe to fail. This one holds
the company name and the audio, so:

- The `h1` did not disappear with the CSS wordmark — it is `sr-only`, alongside
  `hero.lead`. That is the video's text alternative, which is why `banner.alt`
  is empty.
- `bg-ground` sits behind it and the poster (frame 1, effectively black —
  YAVG 0.9) covers the buffer gap, so the stage is still black if it never loads.
- Under `prefers-reduced-motion` it holds the poster: no playback, no audio.

**Sound: muted autoplay, and the toggle is the gesture.** The brief was autoplay
*with* sound and no browser permits that unprompted. The loader's `Click to Begin`
used to buy the activation to spend on it; with the gate gone there is none, so
`v.muted = true; v.play()` — every time, no attempt at sound, no fallback path.
An unmuted `play()` here would be rejected, silently, and on some browsers it
takes the playback down with it. **`muted` is set as a property, not a JSX
attribute** — React does not reliably reflect that one. Playback is still cued off
`avn:loaded` rather than the `autoPlay` attribute, so the first frame lands as the
blackout finishes.

**The toggle is a floating disc, and it is two different controls.** It is a real
`<button>` in the tab order, deliberately *outside* the `aria-hidden` spectacle
layer, and it is the only route to the audio *and* the only way to stop it — WCAG
1.4.2 wants a mechanism for anything over three seconds and this spot runs 48.

| | Muted | Playing |
|---|---|---|
| Fill | Solid `--signal-hot`, `--ground` type | `--ground/88`, `--ink` type, `--ink/40` ring |
| Gauge | Dark scale, dark level arc | `--ink/22` scale, `--signal-hot` level arc |
| Icon | Four bars dancing on prime-ish periods | Speaker, still |
| Motion | Swells and settles every 4s | None |
| Reads | `SOUND` / `Play` | `SOUND` / `Mute` |

**It is a gauge, not a button with a label on it.** Three passes were a pill or a
plain filled disc with two words in it, and each read as a cookie banner: generic
chrome dropped on a piece of film. The site already owns an instrument — the
banner overlays its own footage with a channel meter, the loader wears the same
one down its right edge — so the control *is* that meter bent into a circle: a
44-tick scale around the rim, a level arc rising and falling inside it, and
`SOUND` in the display face rather than 11px mono.

> Two SVG circles do all of it. The scale is a `stroke-dasharray` (1.3 on 5.12,
> which is 2πr ÷ 44), the level is one Motion-driven `pathLength`. They sit at
> different radii — 45 and 38 — because a dashed track and a `pathLength` arc both
> want the dash array and cannot share a circle. The level is a loop, not the
> audio's real amplitude: an `AnalyserNode` means an AudioContext, a graph and a
> rAF read per frame for a ring nobody is measuring.

**Same disc as `CrewDisc`** — `6.5rem`, `7.5rem` past `md`. Every edge on this
site is square, so a circle is the one shape that cannot be read as part of the
layout behind it, which is what anything floating over moving footage needs. The
two discs are a pair: same geometry, opposite paint.

**It minimises to a `3.5rem` badge, and that is a size control, never a dismiss.**
The badge keeps the gauge, drops the type, and is still the toggle — the WCAG
1.4.2 stop mechanism cannot be collapsed away. Accepting the pitch collapses it
automatically, once, **from the click handler and not from an effect watching
`muted`** (a setState in an effect body is a cascading render for something React
already knows). Nothing re-opens it: a widget that re-inflates itself behind your
back is the thing everyone hates about floating widgets. The size button sits on
the rim at 45%, not at the corner of the bounding box — the bounding box of a
circle is not where its edge is — and it is a *sibling* of the toggle, because a
button inside a button is invalid and the inner one wins clicks it should not get.

**Muted is a billboard, playing is furniture.** While muted this is not a state
indicator, it is the site's pitch for its own asset: an edited spot with a sound
design nobody hears unless the control shouts. The second it is pressed all of it
stops — **the loud state must never survive the click**, because there is nothing
left to advertise and the only remaining job is to be findable when someone wants
it off.

**It is inset from the corner, not pinned to it — 20% in from the bottom and the
right.** Pinned to a corner it reads as UI the page shipped with; placed inside
the frame it reads as part of the shot, and the lower-right quadrant is clear of
the nav, of the video's animated title (middle of the frame) and of the hero's
own disc (floor, centred). It is the one element allowed to intrude on the
composition, and being `fixed` it stays there through every scene.

> Four positions preceded it. The hero's floor strip (`--ink-muted` on 78%
> ground) vanished into the footage *and* scrolled away — **a stop mechanism that
> scrolls off screen is not a mechanism**. Then bottom-right hard against the
> edge, twice, quiet and then loud; then top-centre under the nav. The client
> called the corner and the current inset, and the reasoning above is the case for
> it, not a post-hoc defence of a placement nobody chose.

- **`--ground` on `--signal-hot` is 7.6:1**, which is why the loud state inverts
  to dark type. `--ink` on signal is 3.8:1 and fails — light type on that fill is
  the one move not available.
- **The cue is one word, and the word is a verb.** `Play` / `Mute`. Three words of
  11px mono is wider than this circle's chord at the height the cue sits, so
  `Tap to play` kept landing on the tick scale — and no amount of boxing the type
  fixes copy that is simply too long for the shape. The accessible name is
  `Sound: play` / `Sound: mute`: the visible words, in the visible order (WCAG
  2.5.3), naming the action rather than the state. There is no `aria-pressed`.
- **No rings, no bloom.** Both were built — three signal-hot rings leaving the
  capsule, and the loader's `.gate-bloom` breathing behind it — and both were cut.
  The capsule is already the only saturated fill on a near-black page; a halo
  added light to something that was not hard to see, and the rings read as a
  second control. **The fill is the loud part.**
- **The nudge is on a wrapper, the centring is on a second one.** `.press` is a
  transform on `:active` and `-translate-x-1/2` is a transform too — three
  transforms on one element means the scale eats the offset and the press stops
  registering.
- It renders **outside `SceneTrack`**, not inside the hero `<section>`. That
  section is `overflow-clip`, which in Chrome clips `position: fixed` descendants
  — nested inside it, the control stops floating the moment the hero scrolls away.

**The asset is transcoded, never shipped raw.** The client master is 92 MB at
15.9 Mbps — unshippable behind a loader with a 4s ceiling.
`scripts/optimize-banner-video.ps1` produces the 16.5 MB `+faststart` pair, and
the master lives in gitignored `stock-source/`. CRF 27 was measured, not
guessed: SSIM against the master is 0.9856 at 16.5 MB versus 0.9903 at 24.7 MB.
Five thousandths for a third of the bytes.

**Letterbox past 4:3, and the predicate is the aspect ratio, not a breakpoint.**
`object-cover` on a 16:9 clip shows a horizontal slice of (viewport ratio ÷ 16:9)
— 90% at 1440×900, 75% at 4:3, and **26% on a 390×844 phone**, which cuts the
animated title in half. Below 4:3 it letterboxes against `bg-ground` and reads
as a cinema frame.

The primary CTA is still magnetised through a padded hit area larger than the
button itself, so the magnet has somewhere to pull from.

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
  image at `100 + 2 × overhang` percent of panel height and translates `dy` *of
  its own height*, so travel in panel terms is `dy × (1 + 2 × overhang/100)` and
  has to stay under `overhang`. Services runs **overhang 52, dy 23%**: image
  204% tall, travel 46.9% of the panel each way, ~94% end to end. Measured on a
  540px band: image 1102px, overhang 281px each side, max travel 253px — **28px
  of margin.** Past that the crop exposes ground at the extremes. Vertical only;
  horizontal drift on a full-bleed panel has nowhere to hide.
- **THE CLIP IS ONLY HALF THE PARALLAX. The title counter-drifts.** Parallax is
  *relative* motion, and a single sliding image has nothing to be relative to —
  which is why every increase to `overhang` read as a smaller gain than the maths
  promised. The title block runs `Drift y={[80, -80]}`, travelling **up** as the
  clip travels **down**, so the differential the eye integrates is ~667px against
  the clip's 507px. Those 160px cost no crop, no pixels and no zoom, and they are
  what makes a panel read as a window with something behind it rather than a
  picture with a caption on it. **Reach for this before `overhang`.**
- **TRAVEL AND ZOOM ARE THE SAME KNOB.** The crop is `100vw` wide by
  `100 + 2 × overhang` percent of the panel tall, and the media fills it with
  `object-cover`. A 16:9 clip only has so much image hanging above and below that
  crop before cover has to scale up: on a 1440×900 window over a 60svh band that
  is 810px of clip in a 540px panel, so **±25% of the panel is the entire no-zoom
  budget.** No amount of cleverness extends it — it is set by the source's aspect
  ratio. Past 25:

  | overhang | crop zoom | frame visible | 1920×1080 source |
  |---|---|---|---|
  | 26 | ~1.02x | ~98% | downsamples |
  | **52** | **1.36x** | **74%** | ~1.02x, fine |
  | 60 | 1.47x | 68% | ~1.10x upscale |
  | 75 | 1.67x | 60% | ~1.25x upscale |

  The section runs 52 because distance is what this beat wants; the crop is the
  stated price, and 52 is also the last value before the clips start upscaling.
  The bill arrives on desktop first, and 16:10 laptops are the binding case (16:9
  windows have a ±33% budget).
- **Shrinking the panel to buy travel is off the table.** It does work — a shorter
  band leaves more of the un-zoomed clip outside the crop, so the budget goes from
  ±25% of the panel at 60svh to ±48% at 46svh, and the current travel would be
  free. It was tried and reverted: **the band height is the section's rhythm, not
  a tuning knob.** Buy travel with `overhang` and pay in crop, or with the title's
  counter-drift and pay nothing.
- **Rate is what reads as parallax, not distance — and `driftWindow` is the free
  knob.** Travel spread over the panel's whole crossing is ~1.5 screens of
  scroll, enough to dilute a large distance into a movement nobody notices.
  `driftWindow` narrows the scroll span the same travel is spent over, with no
  change to the crop and therefore no zoom. Measured on a 60svh band in a 900px
  viewport:

  | setting | travel each way | end to end | px of image per px scrolled | zoom |
  |---|---|---|---|---|
  | 22 / 13%, window 100 | 18.7% | 202px | ~0.14 | 1.0x |
  | 26 / 15%, window 80 | 22.8% | 246px | ~0.20 | ~1.02x |
  | 45 / 22%, window 80 | 41.8% | 452px | ~0.36 | 1.27x |
  | **52 / 23%, window 75** | **46.9%** | **507px** | **~0.42** | **1.36x** |
  | + title counter-drift | — | **667px differential** | **~0.55** | unchanged |

  **Further: raise `overhang`, pay in crop. Faster over the same distance: narrow
  `driftWindow`, free. More apparent motion at any distance: counter-drift another
  layer, free.**
- **The window is a weaker lever than it looks.** Crossing distance is
  `(window/100) × viewport + panel height`, and the panel term does not shrink:
  on a 60svh band in a 900px viewport, window 100 is 1440px and window 80 is
  1260px — **1.14x, not 1.4x.** Most of any rate gain still has to come from
  travel, which is what makes the zoom ceiling the binding constraint.
- **`driftWindow`'s floor is ~70.** Outside the window the drift is clamped, so
  the panel enters and leaves holding still. Below ~70 that freeze covers the
  first half of the panel's life on screen and reads as broken parallax rather
  than as a fast one.
- **The no-zoom ceiling at 60svh is ~0.21px per px** — overhang ≤26 and window
  ≥70 bound it, ~1.5x the original setting. Everything past that is bought with
  crop, at roughly 1.20x zoom per 0.05px/px, **or with panel height, which costs
  nothing but rhythm.**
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
- **The heading and the captions are both Anton.** The masthead is `.scream-h2`, the same class the
  Services and Get-started mastheads use, and the frame captions are `.display-index` — one display
  register for the beat rather than a serif caption under a condensed heading.
- `.display-index` keeps ~0 tracking because every other display class carries -0.02em/-0.03em, which
  is right for lowercase at headline size and closes caps into a wall. Its size is set by one
  string: "CORPORATE MEETINGS" (~8.3em in Anton) on one line inside a 34vw frame.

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
- **Stage 03 has its arena, and the gap that justified the stand-in never existed.** The finale used a
  camera operator shooting a speaker with a blurred audience because `docs/inventory.md` recorded that
  AVN publishes no crowd or LED-wall frame. It publishes one:
  `AdobeStock_610669679-scaled.jpeg` — packed hall, wide LED wall, movers cutting beams through haze,
  **2048×1148 and natively 16:9**, the largest and best-shaped asset on the site. It goes full-bleed
  with no upscale. It was invisible because that catalogue only covered the homepage and
  `/about-us/`, and the case-study pages were never scraped. **A scope note became a design
  constraint for four scenes.** One caveat that travels with it: it is licensed stock, not AVN's own
  work, so it carries no claim and must never be captioned as their event.
- **The stage colour is outside the palette on purpose.** The arena is magenta-and-cyan stage
  lighting, and the page is otherwise blue-only. The palette rule governs *design* chrome; a
  photograph of a lit show is the product. `graded-hot` leaves it at 0.95 saturation and it stays
  there — desaturating concert lighting to obey a token is the tail wagging the dog.
- **The foreground accent is a PAIR of solo portraits, one at each edge.** Stage 02 is "book a
  professional crew" over sixteen people at once; a single portrait beside that group reads as an
  unrelated inset. Two — the lighting tech `right-[6vw] w-[20vw]`, the camera operator
  `left-[6vw] w-[18vw]` — *bracket* the crew shot instead. They counter-move (one up, one down), each
  slides in from its own nearest frame edge, and they arrive as a sequence (0.46 and 0.50), so the
  pair has relative motion of its own rather than sliding as a block. Not a true mirror — equal sizes
  would read as a symmetrical device rather than as two people. Both clear before label 03 at 0.80,
  same invariant as everything else here. Desktop only: they are the layers to drop when there are
  fewer pixels.
- **The pair sits at `z-10`, above the type scrims, and that is the two-scrims rule not a
  convenience.** The left ramp runs to 0.76 at the frame edge — correct for the title in the
  bottom-left, and it would have painted the left portrait's inner third nearly black. A scrim that
  protects type and a scrim that dims a photograph are two scrims; raising the pair out of the first
  leaves it doing only the job it was measured for, and keeps both plates lit identically, which a
  pair has to be.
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
  shear 1°. `getStarted.timeline.check.mjs` asserts no handover falls under 15svh and that both holds
  still move.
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
- **The label break is the only hierarchy inside a stage title, and both lines are solid white.** Every
  label is [connective] / [two-word payload], so the eye lands on EVENT NEEDS / PROFESSIONAL CREW /
  SUCCESSFUL EVENT. A cut that set line one to 65% white to build hierarchy read as type that had
  failed to finish fading in — at this size anything less than opaque looks like a rendering fault, and
  the break already does the work. Break after a function word instead and you orphan a two-letter
  line at 120px of Anton, which reads as a mistake. (For the numbers that used to sit here, see the
  type-class note below.)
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
- **`.scream-stage`** is sized here, against "PROFESSIONAL CREW" (~7.1em of Anton). It is the only
  type class the stage labels use.
- **The stages carry no number, in any form.** Three were tried and all three are gone: a mono `01`
  eyebrow (the one piece of small furniture in a composition whose whole argument is scale), then the
  24rem cropped numeral behind the title, which was still the same fact told twice more — the deck
  already opens with "in 3 simple steps". `.scream-numeral` was deleted with it. **The `<ol>` is now
  the only thing conveying sequence**, so it is load-bearing markup rather than a container: a screen
  reader announces "list, 3 items, 1 …" and the design gets to drop the count. Don't swap it for divs.
  The type choreography lost its second object with the numeral, so a handover is now one title
  moving vertically instead of two objects crossing.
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

### The cursor

**The native arrow is retired.** `components/Cursor.tsx` replaces it with two layers, two jobs and
two blend modes:

| Layer | Blend | What it is |
|---|---|---|
| `.cursor-glow` | `screen` | A 121px radial of `--signal` that blooms to 275px and squashes toward its direction of travel — the blob |
| `.cursor-core` | `difference` | A 14px white dot that opens into a 78px ring and holds the `↗` — the pointer |

**SCREEN OVER WHITE IS WHITE, and that is why there are two layers.** The first cut was the glow
alone: the gate's follow spot, moved onto the page, obeying *a spot may only ever add light*. It
cannot be seen on the bright half of this site — adding light to a blown-out photograph adds
nothing, so the cursor vanished over the hero video, over the lighting panel, and over every pale
frame in where-we-work. **A light is the wrong instrument for the one element that has to be visible
on every ground.** `difference` inverts its backdrop instead, so the core is legible by
construction: black on a white photograph, white on the unlit stage. It fails only on an exact
mid-grey, which no single blend mode survives, and which is what the glow is there to cover.

The rule that survives intact is the one that mattered. The loader's fill may only add light
**because the legibility of the stroked wordmark depends on it** — it was the `Click to Begin` label
before that, and the rule outlived the button; nothing here does legibility work for any text.

- **The `↗` still only appears where there is somewhere to go.** Links and buttons get the glyph;
  headings, decks, `.display-index` captions and anything marked `data-cursor="wide"` open the ring
  and bloom the glow instead. An arrow on a masthead is an affordance that leads nowhere — the ring
  is what makes *every* hover answer without lying about it.
- **The glow's 55% is a measured ceiling, not a taste call.** Screen-blending signal onto
  `--signal-deep` — the footer CTA and where-we-work frame 08 — takes white on it from 8.7:1 to
  **4.63:1** at the glow's dead centre. That clears 4.5:1 with almost nothing spare, and **70% takes
  it to 4.20:1, which fails.** Radius is free and alpha is not, which is why "the cursor is too
  subtle" was answered by growing the glow and adding the core rather than by turning this number
  up. Re-measure before touching it; a dim state keyed off the blue grounds is the fix if it ever
  has to move.
- **The glow squashes and the core does not.** One is the blob, the other is the pointer, and a
  deforming ring reads as a rendering fault rather than as weight.
- **Dot and ring are one element at two border widths.** `box-sizing: border-box` means a 50px
  border on a 100px circle closes the hole completely, so there is no cross-fade between two shapes
  and the size change stays a compositor-only `scale`.
- **150ms, the `.press` rung.** The cursor takes the fastest number already on the interaction
  ladder rather than inventing one: 500ms is right for a page responding to you and wrong for the
  thing in your hand.
- **z 55/56: above the nav, below `.grain`.** Both layers are gradients on near-black, which is the
  entire reason the grain layer exists — sitting under it buys banding control for free. Below the
  loader at 100 too, so while the curtain is up its own follow spot is the cursor and there is never
  a second one.
- **Each blend goes on the translated element, its paint on a child.** Reversed, the blend is scoped
  to the transformed wrapper's own group rather than the page, and both layers go flat.
- **No `filter: blur()`, and this is the one place the `.bloom` recipe is not copied wholesale.**
  The radial's falloff is already soft; a blur on something that moves every frame is a repaint
  every frame.
- **Scale must apply before rotate**, hence the explicit `useMotionTemplate` rather than separate
  motion style props — the other order locks the ellipse to the X axis and the squash points the
  wrong way at every heading but zero.
- **`cursor: none` is unlayered CSS, and it has to be.** Cascade layers beat specificity, and
  Tailwind's `utilities` layer sorts after `components`, so a layered rule loses to the
  `cursor-pointer` utility on the loader's button — leaving a native arrow on the one control the
  whole load-in depends on. It is also gated on `.blob-cursor`, which the component adds on mount,
  so a JS failure leaves the arrow where it was rather than a page with no cursor at all.
- **Reduced motion keeps the native cursor.** This is the one place the *paint stays, movement goes*
  rule inverts, and the reason is that here the lag **is** the blob: held still it is not the same
  design quieter, it is a worse pointer. The component returns `null` and the media query never
  fires.
- **Nothing renders per frame.** The pointer writes to motion values; the only React state is the
  three-way mode, which changes on element boundaries, and re-setting it is a bailout.
- **One window-level listener pair, and the only one in the repo.** The four other pointer effects
  use React `onPointerMove` because they track inside a single element. A cursor cannot. This is not
  a scroll listener and the one-motion-system rule is untouched.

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
