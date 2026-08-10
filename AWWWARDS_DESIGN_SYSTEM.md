# AWWWARDS_DESIGN_SYSTEM.md

**A design-DNA extraction from the Barely Fairy storefront.**

This document is not a description of Barely Fairy. It is the reusable design language underneath it — typography philosophy, motion system, composition rules, scroll architecture, responsive choreography — written so that another project with entirely different content can adopt it.

Throughout, findings are marked:

- **Observed** — directly present in the implementation, with real values.
- **Inferred** — a principle derived from several observations, stated so it can be transferred.

Read §40 (Final Design DNA Summary) first for orientation, then §29 (Awwwards-Level Principles), §12–17 (motion), and §38 (AI Implementation Instructions). Everything else is reference depth.

---

## Table of contents

| § | Section |
|---|---------|
| 1 | Design Philosophy |
| 2 | Creative Direction |
| 3 | Visual Identity |
| 4 | Color System |
| 5 | Typography System |
| 6 | Layout Philosophy |
| 7 | Grid System |
| 8 | Spacing System |
| 9 | Full-Screen Section Philosophy |
| 10 | Composition Rules |
| 11 | Image & Media Direction |
| 12 | Motion Design Philosophy |
| 13 | Scroll Experience |
| 14 | Parallax System |
| 15 | Animation Choreography |
| 16 | Scroll Distance Philosophy |
| 17 | Section Transition System |
| 18 | Interaction Design |
| 19 | Micro-Interaction Philosophy |
| 20 | Navigation Design |
| 21 | Responsive Design Philosophy |
| 22 | Mobile Motion System |
| 23 | Responsive Breakpoints |
| 24 | Component Design Language |
| 25 | Border, Radius & Surface Language |
| 26 | Depth & Layering |
| 27 | Visual Hierarchy |
| 28 | Content Density |
| 29 | Awwwards-Level Design Principles |
| 30 | Anti-Patterns |
| 31 | Design Tokens |
| 32 | Motion Tokens |
| 33 | Animation Implementation Patterns |
| 34 | Performance Philosophy |
| 35 | Accessibility & Reduced Motion |
| 36 | Design Recipe |
| 37 | Applying This To A Different Website |
| 38 | AI Implementation Instructions |
| 39 | Design Quality Checklist |
| 40 | Final Design DNA Summary |

---

# 1. Design Philosophy

## 1.1 The one-sentence thesis

**Inferred.** The site is built on a single trade: it spends almost nothing on ornament and almost everything on *scale, timing, and restraint*. There are no shadows, no gradients (except functional image scrims), no rounded cards, no illustrations, no icon chrome, and exactly two accent colors. What remains — enormous editorial type, full-screen pinned scenes, and scroll-scrubbed motion — carries the entire impression. Premium feeling here is a **subtraction result**, not an addition result.

## 1.2 What makes it feel premium

**Observed.**

- Every viewport-filling section is a *pinned stage* (`position: sticky` inside a taller track) rather than a block that scrolls past. A section holds still while its contents assemble.
- Display type reaches `clamp(3rem, 12vw, 10rem)` — up to 160px — at `leading-[0.88]` and `tracking-[-0.03em]`.
- The background is warm parchment `#FCF9F4`, never neutral gray or white.
- All motion is spring-smoothed (`stiffness: 190, damping: 38, mass: 0.28`) and read from an inertial scroll position (Lenis, `duration: 0.9`), so nothing moves in a straight mechanical line.
- Radius caps at 4px. Borders are 1px and rationed. Exactly one element on the whole site carries a shadow (the back-to-top FAB).

**Inferred.** Premium reads as *control*. Three specific controls do the work:

1. **Nothing arrives instantly.** Motion is spring-damped and scroll-linked, so it always has weight and settle. Instant state changes read as cheap; overshoot reads as toy-like. Critically damped is the target.
2. **Nothing is decorated.** A surface either has a reason to be a different tone, or it is the same tone. A border either marks a real object, or it isn't drawn.
3. **The page never rushes.** Sections hold. The scroll timeline gives content room to arrive, be read, and depart.

## 1.3 What makes it feel Awwwards-level

**Observed.** Six mechanisms, all of them structural rather than cosmetic:

| Mechanism | Implementation |
|---|---|
| Pinned full-screen scenes with their own timeline | `<Scene length>` — a `height: N×100svh` track with a `sticky` stage inside |
| Scene-to-scene overlap handover | Sections pulled up by one stage height; a `<Curtain>` holds each at the fold then wipes it over the scene above |
| Scroll-scrubbed, fully reversible motion | Everything reads scroll progress; nothing plays once except the hero headline |
| Horizontal side-scroll shelf driven by vertical scroll | A measured 1px-scroll = 1px-travel row inside a pinned scene |
| Oversized decorative type drifting behind content at 5–7% opacity | `text-[20vw]`–`text-[30vw]` on a counter-directional `x` transform |
| Cursor-tracked image preview trailing the pointer on a spring | `useSpring` on pointer position, `stiffness: 220, damping: 28, mass: 0.5` |

**Inferred.** Award-level is not "more effects." It is **one coherent motion system applied everywhere, with no second system competing with it.** The codebase makes this explicit: Framer Motion owns everything scroll-linked; GSAP exists for exactly one effect (per-character split reveal) that Framer cannot do; a previously-existing GSAP horizontal-pin implementation was *removed* because it duplicated a capability the primary system already had. Duplication of mechanism is treated as the failure mode.

## 1.4 What makes it feel like a designer/developer personal brand

**Observed.**

- Copy is first-person and plain-spoken: *"Worked stitch by stitch, by me, after you ask for it."*
- Sections are numbered in mono eyebrows: `(01) — Barely Fairy, crochet studio`, `(02) — The studio`, through `(06) — Say hello`.
- A colophon `<dl>` of term/value pairs sits at the bottom of the hero: `Studio / Philippines`, `Method / Hand crochet`, `Batch / One`, `Orders / By message`.
- Machine data is set in mono with `tabular-nums`: prices, counts, catalogue numbers (`01`, `02`, …), page indicators (`03 / 07`).
- A running marquee ticker of category words, 42s linear infinite.

**Inferred.** Personal-brand character comes from **treating the site as a document with an author**, not a product page. Three transferable devices:

1. **Numbered sections** — implies an authored sequence, a table of contents, a point of view.
2. **A colophon / spec strip** — states the facts of production as metadata. On a portfolio this is `Role / Stack / Year / Client`.
3. **First-person voice in the actual UI copy**, including empty states and error states. The error state reads *"The catalogue didn't come back. Reload the page, or message me and I'll send you photos directly."*

## 1.5 What makes it feel custom rather than template-based

**Observed.**

- The catalogue grid deliberately breaks its own uniformity: the first card spans two columns and sets its title *over* the photograph, while the rest are borderless 2-up/3-up cards; in the free-scrolling variant, columns 2 and 3 get staggered tops (`md:mt-20`, `md:mt-10`).
- Second lines of display headings are indented into the whitespace: `pl-[8vw]`, `pl-[10vw]`.
- Italic is used as a *structural* accent on the second line of nearly every two-line heading, not as emphasis inside prose.
- Category filters are text links with a 1px underline on the active one — explicitly not chips, explicitly not a bordered control row.
- The hero is an asymmetric split: content constrained to `md:pr-[44%]`, image absolutely positioned at `w-[36%]` of the right edge, full stage height.

**Inferred.** Template-ness comes from **repetition without exception**. The rule this site follows: *every repeating structure earns one deliberate break.* A grid gets a lead cell. A heading gets an indented second line. A card row gets a terminal "see everything" slide with different internals. The break is what tells a visitor a person composed this.

## 1.6 How visual hierarchy is established

**Observed.** Hierarchy is carried by **size and typeface class**, never by weight:

- Display serif, 44–160px → the one thing you read first.
- Sans body, 16–18px, `leading-relaxed`, constrained to `max-w-md`/`max-w-xs` → the one thing you read second.
- Mono, 11px, `tracking-[0.05em]`, uppercase → metadata, read third and scanned rather than read.

The display face ships at weight 400 only and a font-weight utility is explicitly forbidden on it.

**Inferred.** **Weight is not a hierarchy tool in this system; scale and family are.** Three families with non-overlapping jobs create three unambiguous reading tiers, and the ratio between tiers is extreme (160px display vs 11px mono is ~14.5×). Extreme ratio is what makes hierarchy legible at a glance without any color coding.

## 1.7 How the design balances minimalism and experimentation

**Observed.** The palette, borders, radii, and shadows are near-ascetic. The *motion and composition* are maximal: seven overlapping pinned scenes on the home page, a scrubbed sideways shelf, drifting 30vw type, cursor-tracked previews, a pinned catalogue that walks row by row.

**Inferred.** The split is deliberate and is the most transferable single idea in this document:

> **Be minimal in the static layer. Be experimental in the temporal layer.**

Static minimalism is what makes the temporal experimentation legible — there is nothing else on screen competing with the movement. A site that is maximal in both layers reads as noise; a site minimal in both reads as a template.

## 1.8 How whitespace is used

**Observed.**

- Sections do not separate with rules. `border-t` between sections is explicitly avoided in favor of whitespace or a tonal band.
- The hero reserves 44% of its width for a 36% image — an 8% air gap by construction.
- Body copy is capped at `max-w-md` (28rem) or `max-w-xs` (20rem) even inside a `max-w-7xl` (80rem) container, leaving up to 60rem of deliberate emptiness on the line.
- Display headings sit at `leading-[0.88]`–`leading-[0.92]` — tighter than the glyph box — so the *block* of type is dense while the space around it is vast.

**Inferred.** Whitespace here is **the frame, not the padding.** The pattern is: dense object, enormous margin. A tightly-leaded 10rem headline occupying a third of the screen with two-thirds empty around it reads as composed; the same headline at `leading-normal` filling the screen reads as a wall. Compress the object, expand the surround.

## 1.9 How typography contributes to identity

**Observed.** Three families, one job each, no overlap:

| Family | Token | Role |
|---|---|---|
| Instrument Serif 400 (+italic) | `font-serif` | All display, all headline moments, product/project titles, prices as display |
| Geist | `font-sans` | Body, prose, buttons, everything conversational |
| Geist Mono | `font-mono` | Metadata, numbers, counts, categories, tags, pagination, eyebrows, tickers |

**Inferred.** The identity is a **three-voice system**: an editorial voice (serif), a human voice (sans), and a machine voice (mono). Every piece of text on the page belongs to exactly one voice, and the assignment is semantic — the question is never "what size" but "who is speaking." That decision rule survives a complete change of content and is the single most portable rule in this document.

## 1.10 How motion contributes to identity

**Observed.** Motion is **scrubbed**: scroll position determines visual state. Scrolling up reverses the composition exactly; stopping leaves it mid-state. The only exception on the entire site is the hero headline's per-character reveal, which plays once on load because nothing above the hero exists to scroll it into view.

**Inferred.** Scrubbed motion makes the page feel like an **instrument the visitor is playing**, not a video they are watching. The identity consequence is a sense of authorship transferred to the user: they control the pace, and the page responds continuously. Play-once entrance animations produce the opposite feeling — the page performs at you, once, and then is inert.

## 1.11 How composition contributes to identity

**Observed.** Layers are explicitly assigned depth roles inside each scene, and each role gets a different travel distance and direction. From the hero's own source comments: *"Slowest layer"* (image), *"Chrome: barely moves, fades earliest"*, *"Headline lags the page on the way out"*, *"Copy travels further and starts a beat later"*, *"Bottom colophon: the least movement of anything on screen."*

**Inferred.** Composition is treated as **staged depth, not stacked blocks.** Every full-screen scene is authored like a theatre set: background, midground, subject, foreground chrome — each with its own rate of travel. That is what produces perceived depth without any 3D, blur, or shadow.

## 1.12 How visual tension is created

**Observed.** Five recurring tension devices:

1. **Scale collision** — 11px mono metadata sitting directly beneath a 160px serif headline, no intermediate size.
2. **Counter-directional travel** — background type moves `x: [260, -260]` while foreground content moves `y: [90, 0]`; in `Process` the decorative type runs `x: [-200, 200]`, the opposite direction from the other scenes.
3. **Indented second lines** — `pl-[8vw]`/`pl-[10vw]` pushes the second line of a heading off the left margin, breaking the axis the first line established.
4. **Off-axis crops** — the hero image is a full-height 36% column, not a centered figure; product gallery plates alternate `aspect-[5/4]` and `aspect-[4/5]`.
5. **Type running off the edge** — decorative lines are `whitespace-nowrap` at 20–30vw inside `w-max`, so they exceed the viewport by design and are clipped.

**Inferred.** Tension = **two axes disagreeing at once.** Pick a dominant axis per scene, then have exactly one significant element defy it. Not all elements — one. Defiance everywhere is chaos; defiance once is composition.

## 1.13 How asymmetry is used

**Observed.**

- Hero: content left (`md:pr-[44%]`), image right (`w-[36%]`, absolute, full stage height).
- Product detail desktop: `grid-cols-12`, images `col-span-7`, sticky spec column `col-span-5`.
- Category rows: `w-8` number, `flex-1` title, right-aligned count, then a `shrink-0` arrow — four unequal columns.
- Catalogue grid: lead card `col-span-2` of a 2- or 3-column grid.
- CTA closing block: `md:flex-row md:items-end md:justify-between` — a `max-w-md` paragraph against a large serif link, aligned on their *baselines at the bottom*, not their tops.

**Inferred.** Asymmetry is applied at **container ratios, not at object rotation.** Nothing is tilted (except the cursor preview at `-2°`). The asymmetry lives in how space is divided: 7/5, 56/36, 1/flex/auto/auto. This is the *editorial* kind of asymmetry — the kind a magazine art director produces — rather than the *decorative* kind.

Also observed: `items-end` / `items-baseline` appear far more often than `items-center`. Alignment on baselines and bottom edges, across elements of very different sizes, is a signature of the system.

## 1.14 How visual rhythm is created

**Observed.**

- The `(01)`–`(06)` numbered eyebrows give the page a beat count.
- Tonal alternation across the home page: paper → near-black → photograph → paper → paper → light container → forest green.
- Every display heading follows the same two-line shape: line one on the margin, line two indented and italic.
- Product gallery plates alternate aspect ratios so the column has cadence instead of being a stack of clones.
- Stagger inside scenes is arithmetic: quote lines at `0.08 + i*0.09`, process steps at `0.26 + i*0.075`, category rows normalized against their own count.

**Inferred.** Rhythm comes from a **repeated motif with a varying parameter.** The motif is fixed (two-line heading, mono eyebrow, tonal band); the parameter varies (which surface, which indent, which stagger offset). That produces recognizability without monotony — the visitor learns the grammar in two sections and then reads the rest fluently.

## 1.15 How generic SaaS/portfolio aesthetics are avoided

**Observed prohibitions, enforced in the code and its comments:**

- No dark mode, no `dark:` variant — the palette is light-only by design.
- No shadows anywhere except the FAB.
- No gradients except functional image scrims.
- No pill shapes (`rounded-full` avoided); radius caps at 4px.
- No filter chips — the filters were explicitly de-chipped into text links because "a row of bordered rectangles is the control-panel look."
- No `border-t` between every section — "adding a rule between two sections is almost always the wrong fix."
- No 14px semibold sans titles — a product card title in `text-sm font-semibold` was explicitly identified as "the one place on this site where the identity disappeared and the page read as a list of search results."
- No `truncate` on titles — `line-clamp-2` instead, so a name wraps rather than being cut.
- No stat tiles, chart chrome, or cold gray surfaces.

**Inferred.** The generic look is a **collection of defaults**: gray surfaces, mid-weight sans for everything, rounded cards, chips, shadows, a rule between every section, and one-time fade-up-on-scroll. Every one of those is a default that was consciously overridden here. The transferable practice is to **enumerate your defaults and override each one on purpose** — that alone moves a site out of template territory.

---

# 2. Creative Direction

## 2.1 Overall aesthetic

**Observed.** Technical minimalism on an archival-paper base — the project's own design system calls this "Technical Minimalism" and "Subtle Brutalism," with the stated feel of *"working with high-end archival equipment: tactile through contrast and layout rather than physical metaphor."*

**Inferred.** The look is **editorial-brutalist**: the structural honesty and hard edges of brutalism, softened by warm paper tones and a high-contrast editorial serif. Not raw brutalism (no exposed system fonts, no unstyled borders, no aggressive grids), and not soft luxury (no cream-and-blush, no delicate hairline everything). It sits precisely between a design-studio index page and a printed catalogue.

## 2.2 Emotional feeling

**Observed.** The copy is warm and first-person; the structure is precise and measured. The intended reading, from the project's strategy doc: *"Considered, precise, quietly warm… everything measured, nothing shouting, the work itself carrying the personality."*

**Inferred.** The emotional target is **calm confidence**. The page never demands attention — no autoplay, no popups, no scroll-jacked hijack that takes control away, no urgency. It behaves as though it assumes you will look properly. That assumption is itself the flex.

## 2.3 Brand personality

**Observed.** Measured, first-person, unhurried. Anti-references named explicitly in the strategy: *no SaaS dashboard energy, no craft-fair clutter, no luxury-fashion distance.*

**Inferred.** The personality is an **author, not a company**. The third anti-reference is the important one for transfer: precision is used without coldness. Achieved by putting the precision in the *structure* (mono metadata, numbered sections, measured spacing) and the warmth in the *voice* (plain-spoken copy, first person, real sentences in error and empty states).

## 2.4 Visual mood

**Observed.**

- Base: warm parchment `#FCF9F4`.
- Contrast bands: near-black `#31302D`, forest green `#2E3E32`, and full-bleed photography.
- Photography graded `saturate-[0.94] contrast-[1.03]` — slightly desaturated, slightly punchier — so images sit *in* the paper palette rather than on top of it.
- Decorative type at 5–7% opacity.

**Inferred.** The mood is **quiet paper with hard punctuation.** Long stretches of parchment, then a near-black or forest-green scene that lands like a page turn. The mood depends on the intervals: if every section were toned, the punctuation would stop registering.

## 2.5 Level of experimentation

**Observed.** High, but concentrated in the scroll layer. The static layer is conservative to the point of asceticism. The one-off experimental flourishes are countable: per-character headline split, cursor-tracked preview, sideways shelf, marquee ticker, pinned row-walker.

**Inferred.** Experimentation is **rationed and placed**. Each experimental device appears exactly once, in the section where it means something. The per-character reveal happens on the site's first headline and nowhere else. The cursor preview happens on the category index, where previewing is the point. A device used everywhere becomes chrome; used once it becomes a moment.

## 2.6 Minimalism vs maximalism

| Layer | Position | Evidence |
|---|---|---|
| Color | Extreme minimalism | 1 base surface, 1 accent, 1 inverse; alpha for everything else |
| Ornament | Total minimalism | No shadows, gradients, blobs, illustration, icon chrome |
| Shape | Minimalism | 4px max radius, 1px borders, rationed |
| Typography scale | Maximalism | Up to 160px display; 30vw decorative |
| Motion | Maximalism | 7 stacked pinned scenes, scrubbed layered parallax throughout |
| Scroll length | Maximalism | ~15 viewport heights on the home page |

**Inferred.** This asymmetric position — ascetic statics, maximal temporals — is the core creative-direction decision, and the one most likely to be misapplied. Copying only the minimalism gives a dull site. Copying only the maximalism gives a noisy one.

## 2.7 Editorial influence

**Observed.** Numbered sections, mono eyebrows above headings, a pull-quote scene set as an actual `<blockquote>` at `clamp(1.75rem, 5.5vw, 4.25rem)`, a signature block with role (`Mary / Founder, maker, packer / Est. Philippines`), a colophon `<dl>`, catalogue numbers on every item, and a two-line indented display heading shape.

**Inferred.** The layout grammar is borrowed from **print catalogues and design annuals**: an item has a number, a name, and a spec line. A section has a number, a title, and a lead. That grammar transfers directly to a portfolio — a project *is* a catalogue entry.

## 2.8 Studio / design-agency influence

**Observed.** Full-screen pinned scenes, a horizontal "selected work" shelf, oversized ghost type behind content, a cursor-following image preview, a terminal "see everything" slide at the end of the shelf, and a green closing CTA band with a giant serif link.

**Inferred.** The *sequence* is agency-standard: intro → statement → image → selected work → capability index → process → contact. This document's transferable claim is not that sequence but the observation that **each of those beats gets a full pinned scene of its own** rather than a stacked block. Agency sites feel expensive because each beat gets a whole screen and a whole timeline.

## 2.9 Developer / technical influence

**Observed.**

- Mono `tabular-nums` for all numeric data; catalogue numbers zero-padded (`String(n).padStart(2, "0")`).
- A spec `<dl>` on the product page: `Family / Price / Lead time / Method`.
- A measured progress rule under the side-scroll shelf (`scaleX` driven by scene progress) and a segmented row readout (`Row 3 / 7` plus a set of 1px bars) in the pinned catalogue.
- Data readouts get 1px borders because they are "real objects"; decorative regions do not.

**Inferred.** The technical influence shows up as **instrumentation**: the page reports its own state in machine type. A position readout, a count, an index. This is the single cheapest way to make a site read as made by a developer — and it doubles as usability, because pinned scenes remove the scrollbar as a position cue.

## 2.10 Communicating personality without much content

**Observed.** The home page has roughly 150 words of prose in total. Personality is carried instead by: a numbered section grammar, a four-item colophon, a marquee of four words, first-person microcopy, a signature block, and italic accents.

**Inferred.** Personality per word is maximized by **making the metadata expressive**. Anyone can write a bio paragraph. What reads as designed is that the *labels* have voice: `Batch / One`, `Orders / By message`, `Founder, maker, packer`, `The lead piece`, `00 of many`. Transfer rule: spend the personality budget on labels, eyebrows, and empty states — the places most sites leave as defaults.

## Keywords

```text
Editorial
Typographic
Architectural
Scrubbed
Kinetic
Layered
Asymmetric
Archival
Restrained
Structural
Brutalist-adjacent
Cinematic
Measured
Instrumented
Full-bleed
Monospaced
High-contrast
Paper-toned
Authored
Unhurried
```

**Not** applicable, and deliberately so: glassy, neon, gradient, playful, rounded, dark-mode, dashboard, neumorphic, 3D.

---

# 3. Visual Identity

## 3.1 Primary visual characteristics

**Observed.**

1. **Warm parchment ground.** `#FCF9F4` on `body`, everywhere, with no dark mode.
2. **Oversized display serif.** Up to `10rem`/160px, `leading-[0.88]`, `tracking-[-0.03em]`, weight 400 only.
3. **Mono metadata at one fixed size.** `text-[11px] tracking-[0.05em] uppercase` — used identically in the navbar, hero eyebrow, colophon, catalogue numbers, filters, pager, footer, and every section label.
4. **Full-screen pinned scenes.** `height: calc(100svh - var(--nav-h))` stages inside `2×`–`6×` viewport tracks.
5. **Drifting ghost type.** Repeated phrases at `19vw`–`30vw`, opacity `0.05`–`0.07`, moving counter to the content.
6. **Photography with a dark scrim carrying white type.** `bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/25 via-45% to-transparent`.

## 3.2 Secondary visual characteristics

**Observed.**

- Italic display as a structural second-line accent (`Recent / *work*`, `No cart. / *Just a message.*`, `Come / *say hi*`, `Not seeing / *your piece?*`, `See the / *whole catalogue*`).
- Zero-padded catalogue numbers beside every item.
- 1px hairline rules that appear only above/below data readouts (`border-t` on the colophon, the spec strip, the process steps, the filter bar, the pager).
- `·` middot as the universal separator in tickers and metadata.
- Arrow glyphs in copy: `↓ Scroll`, `← Previous`, `Next →`, `← Or keep browsing the catalogue`.
- `ArrowUpRight` / `ArrowRight` / `ArrowUp` at `strokeWidth={1.5}` (or `1` at large sizes), 14–40px.

## 3.3 Visual motifs

**Observed, in order of recurrence:**

| Motif | Where |
|---|---|
| Two-line display heading, second line indented + italic | 6 sections |
| Mono eyebrow `(0N) — Label` above a heading | 6 sections |
| Repeated-phrase ghost type drifting horizontally | 6 scenes |
| Dark scrim + white overlaid title on a photograph | Hero image, full-bleed band, work slides, lead catalogue card |
| Zero-padded index number | Work slides, category rows, catalogue cards, process steps, pager, related rail |
| `term / value` metadata pairs in a `<dl>` | Hero colophon, CTA colophon, product spec strip |
| Marquee ticker between two hairlines | Hero, CTA banner |
| Underline that wipes on hover via `scaleX` + `origin-left` | Category rows, CTA links, hero secondary link |
| Diagonal arrow nudge on hover (`translate-x-1 -translate-y-1`) | Every outbound/detail link |

## 3.4 Repeated patterns

**Observed.** The masked-line reveal is the most-repeated composite in the system:

```tsx
<span className="block overflow-hidden pb-[0.14em]">
  <SceneLayer as="span" range={[a, b]} y={[N, 0]} className="block">
    Line
  </SceneLayer>
</span>
```

`overflow-hidden` on the outer span makes it a mask; `pb-[0.14em]` restores the descender room the clip would otherwise shear off; the inner layer translates from `N` to `0` across a slice of scene progress. **`N` must exceed the full line box including that padding** — otherwise the glyph tops peek above the mask and the type reads as sneaking rather than arriving. Observed values scale with the heading's largest clamp step: `y=[110,0]` at 5rem, `y=[140,0]` at 6rem, `y=[150,0]` at 6rem/0.92, `y=[190,0]` at 10rem.

## 3.5 Shapes

**Observed.** Rectangles, and effectively nothing else. Radius scale: `--radius-sm: 0.25rem` (4px) is the working value; `md` 6px, `lg`/`xl`/`2xl`/`3xl` all capped at 8–12px. Circles appear only as the 40×40px FAB — and even that is `rounded-sm`, i.e. a square with 4px corners. No pills, no blobs, no organic shapes, no clip-path polygons.

**Inferred.** The shape language is **"a rectangle, unless it must not be."** This is what keeps the composition reading as a grid of plates and columns, which is what makes the oversized type feel architectural rather than floaty.

## 3.6 Lines

**Observed.** Three distinct roles for a 1px line:

1. **Structural rule** — `border-outline-variant` (`#C3C8C1`) above or below a data block.
2. **Progress instrument** — `h-px bg-outline-variant` track with a `bg-primary` fill scaled by `scaleX`, under the shelf.
3. **Interaction affordance** — an absolutely-positioned `h-px w-full` span at `-bottom-1.5`/`-bottom-2`/`bottom-0`, animated with `scale-x-0 → scale-x-100` and `origin-left` on hover.

Also observed: `border-y` around the marquee tickers, `border-l` on the terminal shelf slide, and segmented `h-px` bars (`w-8` active / `w-4` inactive) as the pinned-row readout.

**Inferred.** The 1px line is the system's **only decorative primitive**, and it is reused as structure, as instrument, and as interaction. When a design has one primitive, using it three ways reads as vocabulary rather than repetition.

## 3.7 Borders

**Observed.** Rationed by rule: *"A border marks a real object (the hero maker's plate, a data readout) — not every section, card, and input."* Consequences visible in the code: product cards are borderless; category rows use only `border-b` as a list divider; sections separate with whitespace or a tonal band; the variants table gets a full `border` because it is a table; buttons and inputs get a border because they are objects.

## 3.8 Containers

**Observed.**

| Container | Width | Use |
|---|---|---|
| `max-w-7xl` | 80rem / 1280px | Every scene's inner column, the catalogue grid, product detail grid |
| `max-w-5xl` | 64rem / 1024px | The pull-quote scene, navbar, footer |
| `max-w-lg` | 32rem | Empty-state block |
| `max-w-md` | 28rem | Body copy in heroes and CTAs |
| `max-w-xs` | 20rem | Short section leads |
| Full bleed | — | Image bands, pinned stages, decorative type |

## 3.9 Image treatments

**Observed.** Five treatments, chosen by role:

1. **Grade** — `saturate-[0.94] contrast-[1.03]` on static images, to pull photography toward the paper palette. Explicitly *omitted* on the transformed shelf row, because a filter on a moving layer re-rasterizes every frame.
2. **Inset bleed + drift** — image layer at `absolute inset-x-0 -inset-y-[12%]` (or `-14%`) so a vertical translate never exposes a gap.
3. **Scrubbed scale** — `[zoom, 1, zoom]` across `[0, 0.5, 1]` of the crossing, default `zoom: 1.08`: zoomed on entry, settled at the midpoint, zoomed again on exit, so reversing rewinds.
4. **Scrim** — `bottom` (gradient) for captioned images, `full` (`bg-inverse-surface/45`) for text landing anywhere. Overlaid text always uses `text-inverse-on-surface`.
5. **Hover scale** — `scale-[1.04]` over `700ms` with `cubic-bezier(0.4,0,0.2,1)` inside an `overflow-hidden` frame.

## 3.10 Decorative elements

**Observed.** Exactly one class of decoration exists: **repeated-phrase display type**, `19vw`–`30vw`, `whitespace-nowrap`, inside `w-max`, at 5–7% opacity, `aria-hidden`, `select-none`, `pointer-events-none`, on a `z-0` layer with the content at `relative z-10`, and always inside an `overflow-hidden` parent when it drifts.

Phrases observed: `made by hand ·`, `stitch ·`, `crochet ·`, `made to order ·`, `every piece ·`, `one at a time ·`, and on the product page the product's own title.

**Inferred.** This is the system's one **atmospheric device**, and it works because it is (a) type, so it reinforces the typographic identity rather than introducing a new one; (b) semantic, so it says something; (c) nearly invisible, so it never competes; and (d) in motion, so it registers as depth rather than as a watermark.

## 3.11 Graphic devices

**Observed.** The marquee ticker (two identical tracks, each translating `-100%` of its own width over 42s linear infinite, so the seam is never visible), the segmented progress bar, the scaled progress rule, and the cursor-tracked preview plate (`22rem × 14rem`, `rotate: -2°` active / `-4°` idle, offset `-mt-[11rem] -ml-[7rem]` from the pointer).

## 3.12 Layering

**Observed z-index vocabulary**, consistent across every scene:

```text
z-0    decorative ghost type, background image layers
z-10   content column; scrim over a background image
z-20   type that must sit over a scrim (full-bleed word); cursor preview
z-30   reduced-motion sticky filter bar
z-50   navbar, back-to-top FAB
```

Plus a rule: decorative type uses `z-0` with content raised to `relative z-10`, never `-z-10` — a negative index escapes any ancestor that is not a stacking context.

## 3.13 Depth

**Observed.** Depth comes from four sources, none of which is a shadow: tonal surface steps, 1px borders, differential motion rate, and scrim gradients over photography.

## 3.14 Negative space

**Observed.** `max-w-md` copy inside `max-w-7xl` containers; `mb-20` between a heading block and a category index; `py-14` per category row on desktop; `gap-16` between the product image column and its spec column; `pb-32` under the product grid.

## 3.15 How the pieces combine

**Inferred.** The identity is a stack of four decisions, in dependency order:

1. **A warm, single-surface ground** removes color as a variable.
2. **A three-voice type system** makes hierarchy unambiguous without weight or color.
3. **Rationed structure (1px, 4px, no shadow)** keeps the static layer quiet enough that scale reads as intentional.
4. **A scrubbed, layered motion system** supplies all the richness the static layer refuses.

Remove any one and the others weaken: without (1) the type fights the palette; without (2) the scale reads as arbitrary; without (3) the composition reads as busy; without (4) it reads as an austere brochure.

---

# 4. Color System

## 4.1 The complete token set

**Observed.** All tokens are declared in the `@theme` block of `app/globals.css` (Tailwind v4), which means each is available as an ordinary utility (`bg-surface`, `text-on-surface-variant`, `border-outline-variant`). Values are literal hex — there is no runtime theming and no dark mode.

### Surfaces

```text
--color-surface                    #FCF9F4   page ground (archival paper)
--color-surface-bright             #FCF9F4   (same as surface)
--color-surface-dim                #DCDAD5
--color-surface-container-lowest   #FFFFFF   pure white — used only inside data tables
--color-surface-container-low      #F6F3EE   image placeholders, skeletons, tonal band
--color-surface-container          #F0EDE9   tag chips, hover fills
--color-surface-container-high     #EBE8E3   skeleton bars, related-card placeholder
--color-surface-container-highest  #E5E2DD
--color-surface-variant            #E5E2DD
```

### Ink

```text
--color-on-surface                 #1C1C19   primary text (near-black, warm)
--color-on-surface-variant         #434843   secondary text (warm gray-green)
--color-inverse-surface            #31302D   dark scene background, scrim source
--color-inverse-on-surface         #F3F0EB   text on dark
--color-outline                    #737873   hover border, stronger rule
--color-outline-variant            #C3C8C1   the standard 1px border (gray-green)
```

### Accent

```text
--color-primary                    #2E3E32   forest green — primary action, active state
--color-on-primary                 #FFFFFF
--color-primary-container          #455548   lighter green — hover fill, hover text
--color-on-primary-container       #B7C9B8
--color-inverse-primary            #B9CBBB   green accent on dark surfaces
--color-primary-fixed              #D5E7D6
--color-primary-fixed-dim          #B9CBBB
```

### Secondary / tertiary / error

```text
--color-secondary                  #5F5E5A
--color-secondary-container        #E2DFDA
--color-on-secondary-container     #63635F
--color-tertiary                   #4B3437
--color-tertiary-container         #644A4E
--color-on-tertiary-container      #DEBBC0
--color-error                      #BA1A1A
--color-error-container            #FFDAD6
--color-on-error-container         #93000A
```

**Observed.** `secondary` and `tertiary` are declared but essentially unused in the rendered UI. `error-container` / `on-error-container` appear once, on the catalogue's error box.

### Aliases

The shadcn semantic names are aliased onto the same values so the UI primitives stay consistent: `--color-background: #FCF9F4`, `--color-foreground: #1C1C19`, `--color-muted: #F0EDE9`, `--color-muted-foreground: #434843`, `--color-border: #C3C8C1`, `--color-input: #C3C8C1`, `--color-ring: #455548`, `--color-card: #FFFFFF`, `--color-destructive: #BA1A1A`.

## 4.2 The practical palette

**Inferred.** Despite ~40 declared tokens, the site renders from **nine** colors. This is the palette to transfer:

```text
Ground            #FCF9F4   warm paper
Ground step       #F6F3EE   one tonal step, for bands and placeholders
Ink               #1C1C19   headings, primary text
Ink muted         #434843   body, metadata
Rule              #C3C8C1   1px borders
Accent            #2E3E32   primary action, active state, progress fill
Accent light      #455548   hover fill, hover text
Inverse ground    #31302D   dark scene, scrim source
Inverse ink       #F3F0EB   text on dark
```

## 4.3 Alpha usage

**Observed.** Transparency, not additional hues, produces every intermediate value:

| Alpha | Purpose |
|---|---|
| `text-on-surface/[0.05]` | Ghost type on paper (products masthead, index, process, product detail) |
| `text-on-surface/[0.07]` | Ghost type, slightly stronger (categories) |
| `text-inverse-on-surface/[0.07]` | Ghost type on the dark scene |
| `text-on-primary/[0.06]` | Ghost type on the green scene |
| `text-inverse-on-surface/85` | The full-bleed word, sitting over a photograph |
| `from-inverse-surface/80 via-inverse-surface/25 via-45% to-transparent` | Bottom scrim on captioned images |
| `bg-inverse-surface/45` | Even scrim, for text landing anywhere |
| `text-inverse-on-surface/75` | Secondary metadata over an image |
| `text-inverse-on-surface/50` | Tertiary metadata on the dark scene |
| `border-inverse-on-surface/20` | Hairline on the dark scene |
| `text-on-primary/70` | Body copy on the green scene |
| `text-on-primary/60` | Eyebrow on the green scene |
| `text-on-primary/50` | Ticker and colophon terms on green |
| `border-on-primary/15` | Hairline on green |
| `text-on-surface-variant/70` | `<dt>` terms in metadata pairs; filter legends |
| `text-on-surface-variant/60` | Page-of-total suffix; input placeholder |
| `bg-surface/90` + `backdrop-blur-sm` | The navbar |

**Inferred.** The rule: **derive every tint from the same ink or accent by alpha, never by introducing a new hue.** This is what keeps a nine-color palette from ever looking flat *or* incoherent, and it means a dark scene and a light scene use the same construction logic, mirrored.

## 4.4 Gradients

**Observed.** Exactly one gradient shape exists, and it is functional:

```css
bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/25 via-45% to-transparent
```

Used on the hero image caption strip (`h-40`), the full-bleed band (full inset), work slides, and the lead catalogue card. There are no background gradients, no gradient text, no gradient borders, no mesh gradients.

**Inferred.** A gradient is permitted **only to guarantee text contrast over an unpredictable photograph.** The hero comment makes the reasoning explicit: a scrim rather than `mix-blend-mode`, because a scrim is deterministic against any image. Transfer rule: if a gradient is not solving a legibility problem, it does not ship.

## 4.5 How contrast is used

**Observed.**

- Body text `#434843` on `#FCF9F4` ≈ 8.2:1.
- Headings `#1C1C19` on `#FCF9F4` ≈ 15.8:1.
- Inverse `#F3F0EB` on `#31302D` ≈ 11.5:1.
- White on green `#2E3E32` ≈ 10.8:1.
- Ghost type at 5–7% is `aria-hidden` and carries no meaning, so it is exempt.
- Stated target: WCAG 2.1 AA — body ≥ 4.5:1, large text ≥ 3:1.

**Inferred.** Contrast is used at **two extremes and nothing in between.** Text is either near-maximum contrast (readable) or near-zero (atmospheric). There is no mid-contrast gray text anywhere. That is why the page reads as crisp despite being low-color: every piece of type is either fully committed or fully decorative.

## 4.6 When accents appear

**Observed.** Forest green appears in exactly six situations:

1. Primary button fill (`bg-primary`, hover `bg-primary-container`).
2. Active filter (text + 1px underline).
3. Hover text color on links and card titles (`primary-container`).
4. Process step numbers.
5. Progress fills (shelf rule, pinned-row active segment).
6. One full-scene background (`bg-primary`) as the closing band — plus `::selection`.

On `bg-primary`, the relationship inverts: the accent becomes the ground, white and `inverse-primary` become the ink.

**Inferred.** The accent is a **state marker, not a brand wash.** It says *this is actionable, this is selected, this is where you are*. Because it never appears decoratively, its appearance always carries information. This is the most disciplined thing in the color system and the easiest to break by accident.

## 4.7 Is color intentionally restrained?

**Observed and stated:** *"The work is the color. The palette is deliberately quiet so product photography carries the visual weight."*

**Inferred.** The restraint is a **content-serving decision** and transfers with a substitution: on a portfolio the "work" is screenshots, demos, case-study imagery, or code. The palette's job is to be a gallery wall. If the content has no imagery at all, the palette's job becomes making the *typography* the color — which is exactly what the type-only scenes here (quote, process, closing band) already demonstrate.

## 4.8 How color contributes to the premium aesthetic

**Inferred.** Three ways:

1. **Warmth over neutrality.** `#FCF9F4` reads as paper; `#FAFAFA` reads as a default. The warm shift is nearly free and is the highest-leverage color decision in the system.
2. **No pure black, no pure white in the ink.** `#1C1C19` and `#F3F0EB` are both tinted.
3. **Scarcity of accent.** One green, appearing rarely, reads as expensive. Three brand colors appearing constantly read as a template.

---

# 5. Typography System

## 5.1 Fonts

**Observed** — declared in `app/layout.tsx` via `next/font/google`, exposed as CSS variables, mapped in `@theme`.

| Role | Family | Weights | Variable | Utility | Fallback |
|---|---|---|---|---|---|
| Display | **Instrument Serif** | 400 only, normal + italic | `--font-display` | `font-serif` | `ui-serif, Georgia, serif` |
| UI / body | **Geist** | variable | `--font-geist` | `font-sans` | `ui-sans-serif, system-ui, sans-serif` |
| Machine data | **Geist Mono** | variable | `--font-geist-mono` | `font-mono` | `ui-monospace, monospace` |

All three load with `display: "swap"`.

### The hard rule on the display face

**Observed, enforced by comments in three separate files:** never apply a font-weight utility to `font-serif`. Instrument Serif ships at 400 only; `font-semibold` triggers synthetic bold and destroys the stroke contrast that makes the face work.

**Inferred.** This constraint is *load-bearing for the identity*, not a technical footnote. It forces hierarchy to come from size, which produces the extreme scale ratios that make the page read as designed. A weight-capable display face invites you to solve hierarchy with `font-bold` and lose the effect.

**Observed** drop-in swap candidates named in the code: **Bodoni Moda**, **Playfair Display**. The substitution rule is *high-contrast editorial serif*, not *any serif*.

## 5.2 Typography hierarchy

Every value below is observed. Sizes are `clamp()`, so "mobile" and "desktop" are the clamp bounds and the middle term is the fluid one.

### Display / Hero

```text
Family:        Instrument Serif (font-serif)
Weight:        400 (never overridden)
Size, base:    clamp(3.25rem, min(13vw, 16svh), 12rem)    → 52px … 192px
Size, md+:     clamp(3rem,    min(10.5vw, 15svh), 9rem)   → 48px … 144px
Line height:   0.88
Tracking:      -0.03em
Transform:     none
Max width:     bounded by md:pr-[44%] on the content column
Alignment:     left; second line indented pl-[8vw] (md:pl-[10vw])
```

**Inferred.** The `min(13vw, 16svh)` construction is specific and reusable: a width-only clamp overflows a short landscape window. Constraining display type by **both axes** is what lets one rule fill a phone and a laptop.

### Page masthead (catalogue index, project/product detail)

```text
Size:          clamp(2.75rem, 10vw, 8rem)     → 44px … 128px
Line height:   0.88
Tracking:      -0.03em
Transform:     capitalize (when rendering a slug)
```

### Closing statement — largest type on the site

```text
Size:          clamp(3rem, 12vw, 10rem)       → 48px … 160px
Line height:   0.88
Tracking:      -0.03em
Reveal offset: y=[190, 0]  (must clear its own mask at the 10rem step)
```

### Section headings (H2)

| Section | Size | Line height |
|---|---|---|
| Categories | `clamp(2.5rem, 8vw, 6rem)` → 40…96px | `0.9` |
| Process | `clamp(2.25rem, 7vw, 5rem)` → 36…80px | `0.9` |
| Selected work | `clamp(2.25rem, 6.5vw, 5rem)` → 36…80px | `0.9` |
| Catalogue outro | `clamp(2.5rem, 9vw, 6rem)` → 40…96px | `0.92` |

All `tracking-[-0.03em]`, weight 400, left-aligned, second line indented and italic.

### Pull quote

```text
Family:        font-serif
Size:          clamp(1.75rem, 5.5vw, 4.25rem)   → 28px … 68px
Line height:   1.12          ← the loosest display leading on the site
Tracking:      -0.02em
Container:     max-w-5xl (64rem)
Structure:     four hand-broken lines + a two-line italic coda
```

**Inferred.** Quote type is leaded *looser* (1.12) than headline type (0.88) because it must be read as sentences, not scanned as a title. **Leading is a function of reading mode, not of size.**

### Item / project titles

| Context | Size | Line height | Tracking |
|---|---|---|---|
| Shelf slide (over image) | `clamp(1.75rem, 3.4vw, 3.25rem)` | `0.95` | `-0.03em` |
| Terminal shelf slide | `clamp(2rem, 4.5vw, 4rem)` | `0.92` | `-0.03em` |
| Lead grid card | `clamp(1.75rem, 4vw, 3rem)` | `1.02` | `-0.02em` |
| Index row | `clamp(1.75rem, 5.5vw, 4.25rem)` | `1` | `-0.02em` |
| Grid card / rail card | `text-lg md:text-xl` (18/20px) | `1.15` | `-0.01em` |
| Process step | `text-2xl md:text-3xl` (24/30px) | `tight` | `-0.01em` |

**Inferred.** Tracking follows a gradient: `-0.03em` at display sizes, `-0.02em` at mid, `-0.01em` at small, `0` at body, `+0.05em` at mono metadata. **Tracking is inversely proportional to size and crosses zero into positive for small caps.** Applied consistently enough to be a token (§31).

### A number promoted to display

```text
Family:        font-serif
Size:          clamp(2rem, 4vw, 3rem)   → 32px … 48px
Line height:   1
Tracking:      -0.02em
```

**Inferred.** Setting a figure in display serif says *this number is the point of this panel*. On a portfolio the equivalents are a year, a metric, a version, or a count.

### Decorative / ghost type

```text
Family:        font-serif
Size:          19vw – 30vw
               (masthead 22vw · index 20vw · quote scene 26vw · full-bleed 19vw ·
                categories 30vw → md:16vw · process 22vw · outro 20vw · detail 20vw)
Line height:   1 or 1.15
Opacity:       0.05 – 0.07   (0.85 for the full-bleed word, which is foreground)
Whitespace:    nowrap, inside w-max
Attributes:    aria-hidden, select-none, pointer-events-none
```

**Inferred.** Below ~5% it is invisible in practice; above ~8% it competes. `0.05–0.07` is the working band. Note that categories *reduces* 30vw → 16vw at `md` — the only decorative size that shrinks on larger screens, because 30vw of a desktop viewport would swamp the section.

### Body text

```text
Family:        font-sans (Geist)
Size:          text-base (16px); md:text-lg (18px) in the hero only;
               text-sm (14px) for step bodies and card descriptions
Line height:   leading-relaxed (1.625)
Tracking:      0
Color:         text-on-surface-variant  (#434843)
Max width:     max-w-md (28rem) typical · max-w-xs (20rem) short leads ·
               max-w-lg (32rem) empty state
Alignment:     left, always
```

### Mono metadata — the system's most-used single style

```text
Family:        font-mono (Geist Mono)
Size:          text-[11px]         ← one fixed size, not a scale
Tracking:      0.05em
Transform:     uppercase
Color:         text-on-surface-variant, or an alpha of the local ink
Numerals:      tabular-nums wherever a number appears
```

**Observed.** This exact combination appears in the navbar, hero eyebrow, hero colophon, hero ticker, all six section eyebrows, work-slide numbers and categories, terminal-slide count, index-row counts, process step numbers, filter legends and options, the result count, the pager, the row readout, the product spec strip, tags, the image-rail caption, the closing colophon, and the footer. It is effectively the site's fourth structural element after surface, rule, and display type.

**Inferred.** A **single fixed metadata size used everywhere without variation** is disproportionately powerful: it creates an instantly recognizable machine layer that reads as one continuous system across completely different page types. Do not build a scale for it — one size, one tracking, one transform.

A legacy `SectionLabel` component exists at `text-xs tracking-[0.02em]` (12px / +0.02em) from the base design system; the site converged on the inline 11px/+0.05em style instead. Worth carrying as a note: **when a component and the actual usage diverge, the usage is the design.**

### Navigation

```text
Brand:   font-serif text-lg (18px) tracking-[-0.01em] text-on-surface
Links:   font-mono text-[11px] tracking-[0.05em] uppercase
Meta:    same, at text-on-surface-variant, hidden below sm
```

### Buttons

```text
Primary:    font-sans text-sm font-medium · px-6 py-3 · rounded-sm ·
            bg-primary text-on-primary
Utility:    font-mono text-[11px] tracking-[0.05em] uppercase ·
            px-5 py-2.5 · 1px border
Text link:  font-mono text-[11px] tracking-[0.05em] uppercase + animated 1px rule
Big link:   font-serif text-2xl md:text-4xl tracking-[-0.01em] + animated rule
```

**Inferred.** There are **four button registers distinguished by typeface rather than by fill**: a solid sans button for the primary action, a bordered mono button for utility, an underlined mono link for tertiary navigation, and a large serif link for a closing call to action. The serif CTA is the interesting one — it treats the call to action as a headline rather than a control, which is why the closing scenes read as statements instead of forms.

### Captions

```text
Over an image:  font-mono text-[11px] tracking-[0.05em] uppercase
                text-inverse-on-surface (or /75 for secondary)
Rail hint:      "Swipe · 03 views" — mono, tabular-nums
```

## 5.3 Typographic philosophy

**Inferred**, each point traceable to the observations above:

1. **Type is the primary visual object.** Headlines occupy 30–60% of a viewport and are composed — indents, italics, masked reveals — the way an image would be.
2. **Hierarchy is scale + family, never weight.** Enforced by a 400-only display face.
3. **Line breaks are authored.** The quote is an array of hand-broken strings; headings are two deliberate lines. Nothing important is left to reflow.
4. **Display type is set tighter than its glyph box.** `leading-[0.88]`–`0.92`; the resulting ascender/descender overlap makes a heading read as architecture.
5. **Reading type is set loose and narrow.** `leading-relaxed` at `max-w-md`.
6. **Tracking is negative at scale, positive at small caps.** `-0.03em` → `+0.05em`.
7. **Uppercase is reserved for the machine voice.** No uppercase headings anywhere, which keeps uppercase meaningful as a *metadata* signal.
8. **Italic is structural, not emphatic.** It marks a heading's second line or a quote's accent phrase — never a word inside a sentence.
9. **Numbers are tabular and usually zero-padded.** `tabular-nums`, `padStart(2, "0")`.
10. **Adjacent tiers contrast extremely.** 11px mono directly under 160px serif, nothing in between. The *absence* of intermediate sizes is deliberate; a full 8-step scale would soften every relationship.

---

# 6. Layout Philosophy

## 6.1 The two-layer model

**Observed.** Every scene is built the same way: a **full-bleed stage** (backgrounds, decorative type, images — edge to edge) containing a **constrained content column** (`max-w-7xl mx-auto`, `px-6`).

```tsx
<Scene stageClassName="flex items-center bg-surface px-6">
  <div className="pointer-events-none absolute inset-0 z-0">{/* full bleed */}</div>
  <div className="relative z-10 mx-auto w-full max-w-7xl">{/* constrained */}</div>
</Scene>
```

**Inferred.** This is the layout's core grammar: **atmosphere is full-bleed, content is measured.** The tension between an unbounded background and a precisely bounded foreground is a large part of why the page reads as designed rather than as a document.

## 6.2 Container widths

**Observed.**

| Width | Value | Where |
|---|---|---|
| `max-w-7xl` | 1280px | All scene content columns, catalogue grid, product grid |
| `max-w-5xl` | 1024px | Pull quote, navbar, footer |
| `max-w-lg` | 512px | Empty state |
| `max-w-md` | 448px | Body copy |
| `max-w-xs` | 320px | Short section leads |

**Inferred.** Three tiers with a purpose each: **1280 for composition, 1024 for a single sustained statement, ~450 for reading.** Narrowing the quote scene to `max-w-5xl` while every other scene uses `max-w-7xl` is a deliberate register shift — that scene is a piece of writing, so it gets a book measure.

## 6.3 Horizontal margins

**Observed.** `px-6` (24px) is the universal page gutter, on mobile and desktop alike, with two exceptions:

- The side-scroll shelf uses `px-6 md:px-[4vw]` and `gap-6 md:gap-[3vw]` — viewport-proportional on desktop.
- Mobile image rails use `-mx-6` to bleed, then `px-6 scroll-px-6` internally so the first slide lands back on the gutter line.

**Inferred.** A constant gutter at every breakpoint is a quiet premium signal: the page's left edge never moves. Only the shelf — which is *about* horizontal space — switches to proportional gutters, because there the relationship to viewport width is the subject.

## 6.4 Column structure

**Observed.** No global grid framework. Grids are declared locally per context:

```text
Catalogue:        grid-cols-2 gap-x-6 gap-y-10  →  md:grid-cols-3 gap-x-10 gap-y-14
Lead card:        col-span-2
Product detail:   grid-cols-12 gap-16 · images col-span-7 · spec col-span-5
Process steps:    grid-cols-1 gap-y-10  →  md:grid-cols-3 gap-x-12
Hero:             grid-rows-[auto_1fr_auto] · content md:pr-[44%] · image w-[36%]
Index rows:       flex — w-8 / flex-1 / auto / shrink-0
Shelf:            flex · slides w-[78vw] → md:w-[42vw] · terminal slide md:w-[30vw]
Related rail:     flex · w-[72vw] → sm:w-[38vw] → md:w-[22vw]
Image rail:       flex · w-[86vw]
```

**Inferred.** The layout is **composition-first, not grid-first.** A 12-column grid appears exactly once, for the one genuinely two-column page. Everywhere else the structure is expressed as ratios and flex behavior chosen for that specific composition. This is why no two sections look alike despite sharing a vocabulary.

## 6.5 Alignment rules

**Observed.**

- Left alignment, essentially always. No centered text blocks in any content area (`items-center` appears only on the footer's mobile stack and inside small icon/button boxes).
- `items-baseline` is the dominant cross-axis alignment for mixed-size rows: hero chrome row, colophon pairs, index rows, filter rows, pager, spec strip, CTA link + arrow.
- `items-end` for blocks of different heights sharing a bottom edge: the categories heading row, the CTA body row, and the products masthead stage.
- `items-stretch` on the shelf, so every slide fills the stage height.

**Inferred.** **Baseline and bottom-edge alignment across unequal sizes is a signature move.** Center-aligning a 68px serif against an 11px mono label produces a floating, unresolved relationship; baseline-aligning them produces a typeset line. Wherever two elements of very different size sit side by side, align their baselines.

## 6.6 Asymmetry

Covered in §1.13. Layout-specific note: **asymmetry is always expressed as a ratio of the container, never as an offset of an element** — `pr-[44%]` + `w-[36%]`, `col-span-7` + `col-span-5`. That means it holds at every viewport width without adjustment.

## 6.7 Vertical rhythm

**Observed.** Two rhythm systems coexist, by context.

**Inside a pinned scene** — viewport-relative, so the composition fits the stage at any height:

```text
pt-[5svh] pb-[3svh]   hero stage padding
gap-y-[3svh]          hero row gap
mt-[3svh]             hero copy spacing
pt-[6svh] pb-[3svh]   shelf heading block
```

**In normal flow** — fixed rem multiples of 4px:

```text
py-24 (96px)   standard section padding
py-20 (80px)   tonal band section
pb-32 (128px)  product grid bottom
mb-20 (80px)   heading → index
mb-16 (64px)   heading → step grid
mt-12 / mb-12  (48px) block separation
mt-10 / mb-10  (40px) block separation
mt-8  / mb-8   (32px) heading → copy, copy → actions
py-14 (56px)   index row, desktop
py-8  (32px)   index row, mobile
```

**Inferred.** This split is important and transferable: **a pinned scene must be measured in `svh`, because it has a fixed height and its contents must fit; flowing content must be measured in rem, because it has a fixed reading rhythm and unbounded height.** Using rem inside a stage causes overflow on short viewports; using `svh` in flow makes spacing jump between devices.

Note `svh` (small viewport height) rather than `vh` throughout — that is what keeps mobile browser toolbars from breaking the stage height.

## 6.8 Overlapping elements

**Observed.** The home page's defining layout mechanic:

```tsx
<main className="[&>*:not(:first-child)]:-mt-[calc(100svh_-_var(--nav-h))]">
```

Every section after the first is pulled up by exactly one stage height. Combined with a `Scene` of length `L` pinning for `(L-1)` screens, each section's top edge sits exactly `(L-1)` screens below the fold and reaches the top precisely as the scene above completes. The products page does the same with explicit per-section wrappers (`relative z-10 -mt-[calc(100svh - var(--nav-h))]`).

Three invariants follow, all load-bearing:

1. **Every curtained-over scene needs `length >= 2`** — below that, the next section starts above the fold and covers the stage from frame one.
2. **Every stage needs an opaque background** — it paints over a live section, and at equal z-index later siblings win.
3. **Each overlap must be wrapped in `<Curtain>`** — otherwise the rising section covers the one above it *linearly across the whole scene*, wiping content that is still arriving.

Also observed: the overlapping wrapper needs `relative` plus a z-index, or an unpositioned block paints *under* the stage above it. And the opaque background must go on the inner stage, not on the wrapper — the wrapper holds the layout slot while the inner element translates, so a background out there would sit still while the content slid over it.

## 6.9 Absolute positioning

**Observed.** Used for four specific jobs, never for general layout:

1. **Decorative layers** — `absolute inset-0` or `inset-x-0` with `top-[16%] / top-[30%] / top-[38%] / bottom-[6%] / bottom-4`, always `pointer-events-none z-0`.
2. **Image bleed** — `absolute inset-x-0 -inset-y-[12%]` (or `-14%`) so a vertical translate never exposes a gap.
3. **Scrims** — `absolute inset-0`, or `inset-x-0 bottom-0 h-40`.
4. **Overlaid captions and animated rules** — `absolute inset-x-0 bottom-0 p-6 md:p-8`; 1px rules at `-bottom-1.5`, `-bottom-2`, `bottom-0`.

## 6.10 Full-bleed content

**Observed.** Stages, background images, decorative type, and scrims are full-bleed. Mobile rails bleed via `-mx-6`. The full-bleed image band is a whole scene with no content column at all — an image, a scrim, and one drifting word.

**Inferred.** A full-bleed image band with a single word across it is the cheapest high-impact scene in the system: one image, no copy, tonal contrast, and pacing for the middle of a long page. It is also the only *unnumbered* section on the home page — it is punctuation, not a chapter.

## 6.11 Content density

Covered in §28. Layout-level statement: **density varies by scene on purpose.** The quote scene holds ~30 words on a full screen; the pinned catalogue holds up to 9 cards plus filters, a count, a pager and a row readout on one screen. Both are correct for their job.

## 6.12 Empty space

**Inferred.** Empty space is generated by three mechanisms, none of which is "add padding":

1. **A narrow measure inside a wide container** (`max-w-md` in `max-w-7xl`) — horizontal air.
2. **A reserved column** (`md:pr-[44%]` for a `w-[36%]` image) — a structural gap.
3. **Tight leading on large type** — air *around* the type block rather than inside it.

---

# 7. Grid System

## 7.1 Is there a grid?

**Observed.** There is no site-wide column grid. There is a **container + local-grid** system: one constrained width (`max-w-7xl`), one gutter (`px-6`), and per-context grid or flex declarations.

**Inferred.** This is a deliberate position and it is why the sections read as composed rather than laid out. A global 12-column grid encourages every section to be a row of equal cells — precisely the template look the brief rejects. The discipline that replaces it: **a constant outer container and constant gutter**, so everything aligns on the same left and right edges even when internal structure differs completely.

## 7.2 The catalogue grid (the one repeating grid)

**Observed.**

```text
Mobile  (<768px):  grid-cols-2   gap-x-6  (24px)  gap-y-10 (40px)
Desktop (≥768px):  grid-cols-3   gap-x-10 (40px)  gap-y-14 (56px)
Lead cell:         col-span-2 at both breakpoints
Page size:         9 items
```

Two escape mechanisms exist for this grid:

1. **The lead cell** — the first card spans two columns and switches to an overlaid-title treatment with a `16/11` crop on desktop.
2. **Staggered column tops** (free-scrolling / reduced-motion variant only):

```js
function offset(i) {
  return cn(i % 3 === 1 && "md:mt-20",   // +80px
            i % 3 === 2 && "md:mt-10");  // +40px
}
```

Applied only from the third card onward, and **only** in the non-pinned layout — the pinned row-walker needs aligned row tops to advance cleanly.

**Inferred.** The stagger is the single most effective anti-template device available to a card grid. Column offsets of `0 / 80 / 40px` read as an editorial index; flush tops read as search results. The trade-off is explicit and worth knowing: **staggered columns are incompatible with any row-quantized scroll mechanic.** Choose one.

## 7.3 The 12-column grid

**Observed.** Exactly one usage — the product detail page on desktop:

```text
grid-cols-12 gap-16 (64px)
  images:  col-span-7   (58.3%)
  spec:    col-span-5   (41.7%)  → contains a sticky panel
```

**Inferred.** 7/5 rather than 8/4 or 6/6. A near-golden asymmetric split reads as considered; 6/6 reads as a default and 8/4 reads as a sidebar. When you need a two-column page, **pick an asymmetric ratio close to but not exactly 60/40.**

## 7.4 The step grid

**Observed.** `grid-cols-1 gap-y-10` → `md:grid-cols-3 gap-x-12`. Each cell is `border-t` + `pt-5`, with a mono number, a serif title, and a `text-sm` body. Cells arrive at staggered scroll ranges *and* travel different distances (`y = 70 + i*30`).

**Inferred.** Three equal cells are fine *when the content is genuinely parallel* (steps 01/02/03) — the parallelism is the point. Equal cells become a template smell only when the content is not parallel. The stagger in both time and distance is what keeps even a symmetric grid from arriving as one flat block.

## 7.5 Horizontal rails (the non-grid)

**Observed.** Four rails, all `flex` with fixed-vw slides:

| Rail | Slide width | Gap | Snap | Mechanism |
|---|---|---|---|---|
| Selected work shelf | `w-[78vw] md:w-[42vw]` | `gap-6 md:gap-[3vw]` | `snap-center` | Scroll-scrubbed `x` inside a pinned scene |
| Terminal shelf slide | `w-[78vw] md:w-[30vw]` | — | `snap-center` | Same; `border-l` instead of an image |
| Related items | `w-[72vw] sm:w-[38vw] md:w-[22vw]` | `gap-4 md:gap-8` | `snap-start` | Native `overflow-x-auto` |
| Image rail (mobile) | `w-[86vw]` | `gap-3` | `snap-start` | Native `overflow-x-auto` |

Two details that keep rails from looking broken, both observed with explanatory comments:

- **`scroll-px-6`** — snap positions ignore container padding, so without it the first snapped card sits flush against the viewport edge instead of on the gutter line, and the first and last cards look sliced.
- **Slides are less than full width** (`86vw`, `78vw`, `72vw`) so the next slide peeks. That peek is the only affordance saying there is more.

**Inferred.** A rail's slide width is an **affordance decision, not a layout decision.** Full-width slides remove the only signal that the rail scrolls. The observed band is 72–86vw on phones — enough for a two-line serif title, with a visible sliver remaining.

## 7.6 Grid escape summary

**Observed** ways elements leave the grid:

1. Decorative type at `20vw`+ inside `w-max`, `whitespace-nowrap` — overflows the viewport by design, clipped by an `overflow-hidden` parent or `body { overflow-x: clip }`.
2. Images inset to `-inset-y-[12%]` / `-14%` — larger than their own frame.
3. Rails bleeding past the gutter via `-mx-6`.
4. The absolute hero image, outside the content column entirely.
5. The lead catalogue card spanning two cells.
6. Indented heading lines (`pl-[8vw]`, `pl-[10vw]`) pushed off the content column's left edge.
7. Sections pulled up by a full stage height.

**Inferred.** **Escapes happen in the atmospheric layer or the composition layer — never in the reading layer.** Body copy, metadata, and controls stay inside the column, always. That is what keeps the page navigable while looking unruly.

## 7.7 Overflow discipline

**Observed.**

- `body { overflow-x: clip }` — the global backstop. `clip`, not `hidden`, because `hidden` would create a scroll container and break the sticky navbar.
- Every drifting decorative layer sits inside an `overflow-hidden` parent.
- Every `Scene` stage is `overflow-hidden`.
- `Drift` carries an explicit contract: **must** be placed inside an `overflow-hidden` parent.
- `.no-scrollbar` hides scrollbars on rails without hiding the fact that they scroll — the cut-off slide does that job.

---

# 8. Spacing System

## 8.1 The base unit

**Observed.** Everything resolves to a multiple of 4px. Tailwind's default scale is used unmodified: `p-6` = 24px, `py-24` = 96px, and so on.

## 8.2 Recurring values as a conceptual scale

**Inferred from observed frequency.** The implementation has no spacing tokens beyond Tailwind's scale, but usage clusters tightly into seven steps:

```text
XS    4–8px      gap-1.5 / gap-2        tag rows, segment bars, icon gaps
SM    12–16px    gap-3 / gap-4 / mt-4   card internals, metadata rows, rail gaps
MD    20–24px    px-6 / py-5 / gap-6    page gutter, row padding, grid column gap
LG    32–40px    mt-8 / mb-10 / gap-10  heading→copy, copy→actions, grid row gap
XL    48–64px    mt-12 / mb-16 / gap-16 block separation, two-column page gap
2XL   80–96px    mb-20 / py-24          heading→index, standard section padding
3XL   128px      pb-32                  page-bottom breathing room
```

## 8.3 Section spacing

**Observed.**

```text
Pinned scene:        no section padding — the stage owns it
                     (px-6 plus pt-[5svh]/pb-[3svh], or py-16, pb-8, pb-16)
Flowing section:     py-24 px-6            (96px / 24px)
Tonal band section:  py-20                 (80px)
Product grid bottom: pb-32                 (128px)
Footer:              py-12 px-6            (48px / 24px)
Navbar:              h-[3.75rem] (60px), items centered
```

**Inferred.** `py-24` is the standard, but **pinned scenes use no section padding at all** — vertical placement comes from the stage's flex alignment (`items-center`, `items-end`, `justify-between`, `justify-center`). A category difference worth internalizing: **in flow you pad; in a stage you align.**

## 8.4 Heading → body spacing

**Observed.**

```text
Eyebrow → heading:   mb-6 (24px) or mb-8 (32px)
Heading → body:      mt-8 (32px)
Heading → block:     mb-16 (64px)
Heading → index:     mb-20 (80px)
Heading → CTA row:   mt-10 (40px) / mt-12 (48px)
Body → actions:      mt-8 (32px)
Label → value:       mb-2 / mb-3 (8/12px)
```

**Inferred.** The heading→content gap scales with the heading's rendered size: a 96px heading gets 80px beneath it, a 48px heading gets 32px. **Roughly, the gap under a heading is 0.7–0.8× its size.** That ratio keeps a 160px headline from looking crowded and a 24px one from looking orphaned.

## 8.5 Image → text spacing

```text
Card image → title:       pt-4  (16px)
Gallery plate → plate:    gap-6 (24px)
Image column → spec col:  gap-16 (64px)
Rail → caption:           mt-3  (12px)
Overlaid caption inset:   p-6 md:p-8 (24/32px)
Number → title (rows):    gap-6 md:gap-12 (24/48px)
```

## 8.6 Grid gaps

```text
Catalogue:      gap-x-6  gap-y-10   →  md:gap-x-10  gap-y-14
Process:        gap-y-10            →  md:gap-x-12
Product page:   gap-16
Shelf:          gap-6               →  md:gap-[3vw]
Related rail:   gap-4               →  md:gap-8
Image rail:     gap-3
Metadata rows:  gap-x-5 / 6 / 8 / 10 with gap-y-2 / gap-y-3
```

**Inferred.** Row gaps are consistently **larger than column gaps** in the card grid (40 vs 24 mobile, 56 vs 40 desktop). This is a real typographic decision: a taller row gap groups each row as a horizontal band and stops the grid reading as an undifferentiated field.

## 8.7 Padding inside components

```text
Button (primary):   px-6 py-3     (24/12px)
Button (utility):   px-5 py-2.5   (20/10px)
Input:              px-3, h-9     (12px / 36px tall) → px-[11px] on focus
Tag:                px-2 py-1     (8/4px)
Table row:          px-4 py-3     (16/12px)
Overlaid caption:   p-6 md:p-8    (24/32px)
Index row:          py-8 md:py-14 (32/56px)
Data block:         pt-4 / pt-5   (16/20px) below a border-t
Filter bar:         pb-5          (20px) above its border-b
```

**Inferred.** The focus-state padding compensation (`px-3` → `px-[11px]` as the border goes 1px → 2px; `pl-9` → `focus-visible:pl-[35px]` on the search field) is characteristic: **state changes must not reflow layout.**

## 8.8 Mobile vs desktop spacing

**Observed.** Internal gaps scale at `md` by roughly 1.3–1.8×; the frame does not scale at all:

```text
Grid column gap:   24 → 40px
Grid row gap:      40 → 56px
Index row:         32 → 56px
Overlaid caption:  24 → 32px
Related rail gap:  16 → 32px
Page gutter:       24 → 24px   (unchanged)
Section padding:   96 → 96px   (unchanged)
```

**Inferred.** **The gutter and the section rhythm do not change; only the internal gaps do.** That is why mobile reads as the same design rather than a compressed one — the page's outer frame is identical and only the density inside it relaxes.

## 8.9 Viewport-relative spacing

**Observed.** Inside pinned stages: `pt-[5svh]`, `pb-[3svh]`, `gap-y-[3svh]`, `mt-[3svh]`, `pt-[6svh]`. On the shelf: `md:px-[4vw]`, `md:gap-[3vw]`, `md:pl-[3vw]`. In headings: `pl-[8vw]`, `pl-[10vw]`, `md:ml-[10vw]`.

**Inferred.** Two distinct uses. `svh` spacing keeps a fixed-height composition fitting its stage. `vw` spacing keeps a *typographic indent* proportional to type that is itself sized in `vw` — an indent in rem would visually vanish next to a 12vw headline on a wide screen.

---

# 9. Full-Screen Section Philosophy

## 9.1 The stage definition

**Observed.** A full-screen section is not `h-screen`. It is a two-part construction:

```tsx
<section style={{ height: `${length * 100}svh` }} className="relative">
  <div className="sticky top-[var(--nav-h)] h-[calc(100svh_-_var(--nav-h))] overflow-hidden">
    {/* the stage */}
  </div>
</section>
```

- The **track** is `N × 100svh` tall and is what the scroll consumes.
- The **stage** is exactly one viewport minus the navbar, and it is `sticky`, so it holds still while the track scrolls past.
- `--nav-h: 3.75rem` (60px) is the single source of truth for that subtraction; the navbar sets its height from it and every stage subtracts it.

**Inferred.** This is the most important structural idea in the entire system. A section is a **stage plus a timeline**, not a box of content. The stage's height is fixed and known; the timeline's length is a tuning parameter. Everything else in the motion system depends on this separation.

## 9.2 Which sections behave as full-screen scenes

**Observed.**

| Scene | `length` | Stage layout | Surface |
|---|---|---|---|
| Hero | 2.5 | `grid grid-rows-[auto_1fr_auto]` | paper |
| Studio note (quote) | 2.5 | `flex items-center` | `bg-inverse-surface` (near-black) |
| Full-bleed band | 2.5 | `relative` (image only) | photograph |
| Selected work shelf | **measured**, 2.5–6 | `flex flex-col` | paper |
| Categories index | 2.5 | `flex items-center` | paper |
| Process | 2.5 | `flex items-center` | `bg-surface-container-low` |
| CTA banner | 2, `handover={false}` | `flex flex-col justify-between` | `bg-primary` (green) |
| Products masthead | 2.5 | `flex items-end` | paper |
| Products index | **measured**, 2–6 | `flex flex-col` | paper |
| Catalogue outro | 2, `handover={false}` | `flex flex-col justify-center` | `bg-primary` |

**Observed.** The product detail page uses **no pinned scenes at all** — it is four sections in normal flow using element-crossing primitives instead. That is a deliberate register difference: a detail page is for reading, and pinning fights reading.

**Inferred.** Pinned scenes are for **narrative and browsing**; normal flow is for **reading and comparing**. Do not pin a page whose job is to be read carefully. This is one of the most practical transfer rules in the document.

## 9.3 Approximate viewport relationship

**Observed.** `length` is the track height in viewport heights, and a scene pins for `(length − 1)` screens of scroll:

```text
length 2      → pinned for 1.0 screen of scroll
length 2.5    → pinned for 1.5 screens   (the standard)
length 6      → pinned for 5.0 screens   (the cap)
```

Total home page scroll: seven sections at length 2–6, overlapping by one stage each — roughly 12–15 viewport heights.

## 9.4 How content is vertically positioned

**Observed.** Never with margins — always with the stage's own flex or grid alignment:

```text
flex items-center                   quote, categories, process    → centered statement
flex items-end                      products masthead             → content sits on the floor
flex flex-col justify-between       CTA banner                    → eyebrow top, colophon bottom
flex flex-col justify-center        catalogue outro               → centered block
flex flex-col                       shelf, products index         → heading then a flexing body
grid grid-rows-[auto_1fr_auto]      hero                          → chrome / body / colophon
```

**Inferred.** The vertical-positioning vocabulary is small and expressive: **top-anchored chrome, a flexing middle, bottom-anchored metadata** is the hero pattern, and it is reusable for any scene that needs to feel like a designed page rather than a centered slide. Centering everything is the default that makes full-screen sections look like a slideshow.

Note the pattern `flex-1 min-h-0` on any middle region that must shrink — that is what stops a tall composition from overflowing a short stage.

## 9.5 How sections transition into each other

Covered fully in §17. In brief: sections overlap by exactly one stage height, and each overlap is wrapped in a `Curtain` that holds the incoming section at the fold until the outgoing scene's composition is finished, then wipes it up over the remaining `1 − hold` of a viewport height.

## 9.6 How visual composition is maintained

**Observed.** Four rules keep a pinned stage composed rather than crowded:

1. **The stage is `overflow-hidden`**, so anything oversized crops cleanly at the stage edge.
2. **Decorative layers are absolutely positioned at percentage offsets** (`top-[16%]`, `top-[38%]`, `bottom-[6%]`), so they hold their relationship to the stage at any height.
3. **Spacing inside the stage is `svh`-based**, so the composition scales with the stage.
4. **Layer ranges are written against the composition, not the track** — `Scene` reserves the handover tail itself and publishes progress that reaches 1 where the wipe begins, so no layer's range has to know the handover exists.

Point 4 is the subtle one, and it is what makes the system authorable: **you write ranges from 0 to 1 as if the scene were the whole story, and the framework handles the exit.**

## 9.7 How full-screen composition differs from a traditional section

| | Traditional section | Scene |
|---|---|---|
| Height | Content-driven, `py-24` | Exactly one viewport minus nav |
| Scroll relationship | Scrolls past at page speed | Holds still while a track scrolls |
| Animation timeline | The element's viewport crossing | An explicit `length`, tunable |
| Vertical layout | Margins and padding | Flex/grid alignment inside a fixed box |
| Exit | Scrolls off the top | Covered by the next scene's wipe |
| Content volume | However much there is | However much fits, by design |

**Inferred.** The principle:

> **A section is a scene, not a container.** A container holds content and is as tall as it needs to be. A scene has a fixed frame, a cast of layers with assigned depths, an entrance, a hold, and an exit — and the amount of content is constrained by the frame rather than the frame by the content.

The practical consequence is that **content must be edited to fit the stage.** The quote scene is four lines because four lines is what composes on one screen. This is the opposite of the usual web assumption, and it is the discipline that produces the look.

## 9.8 When *not* to use a scene

**Observed** decisions from the implementation:

- The product detail page: normal flow, because it is for reading.
- The related-items rail: native scroll-snap, because *"this is a footer aside and hijacking scroll for it would be out of proportion."*
- Under `prefers-reduced-motion`: no pins at all; every scene degrades to flowing content.
- `handover={false}` on the last scene of a page, because reserving a handover tail that never comes leaves most of a screen of dead scroll where the composition sits finished — which reads as the end of the page and made the footer go unnoticed.

**Inferred.** A scene costs the visitor scroll distance, so it must return narrative value. Asides, secondary rails, and reading-oriented pages don't earn one.

---

# 10. Composition Rules

## 10.1 Centered vs asymmetric

**Observed.** No content block is horizontally centered anywhere on the site. Text is left-aligned; blocks are placed by ratio. The only centered things are: the navbar/footer inner rows (`justify-between` inside a centered container), the footer's mobile stack, and icon glyphs inside their boxes.

**Rule.** Centered text is not part of this language. If a scene needs to feel balanced, balance it by *mass* — a large left block against a small right block aligned on a shared bottom edge — not by centering.

## 10.2 Edge alignment

**Observed.**

- Everything aligns on the `px-6` gutter or the `max-w-7xl` column edges — the page's left edge never moves.
- Decorative and image layers align to the *stage* edges (`inset-0`, `inset-x-0`, `right-0`), not the column.
- The hero image is flush to the right viewport edge, full stage height.
- The full-bleed word aligns to `bottom-[6%]` of the stage.
- Overlaid captions align to the bottom-left inside their image frame at `p-6 md:p-8`.

**Rule.** **Two alignment systems, and never mix them within one element:** content aligns to the column, atmosphere aligns to the viewport.

## 10.3 Overlapping elements

**Observed.** Four kinds of overlap:

1. **Section-over-section** — the stage-height overlap plus `Curtain` (§17).
2. **Type-over-type** — decorative ghost type at `z-0` behind content at `relative z-10`.
3. **Type-over-image** — titles and captions inside a scrim, over a photograph.
4. **Element-over-element** — the cursor preview at `z-20` floating over the index rows, offset `-mt-[11rem] -ml-[7rem]` from the pointer.

**Rule.** Overlap is used to create **depth**, never to save space. Every overlap has a scrim, an opacity reduction, or a z-index separation that guarantees legibility.

## 10.4 Elements extending beyond containers

**Observed.** See §7.6. The specific values: decorative type at 19–30vw inside `w-max`; images inset `-12%`/`-14%` vertically; rails bleeding `-mx-6`; heading lines indented `8–10vw`.

**Rule.** An element may exceed its container **only if it is (a) decorative and clipped, or (b) an image layer whose overflow is the mechanism** (bleed for parallax travel).

## 10.5 Large objects

**Observed.** Exactly one dominant object per scene:

| Scene | The large object |
|---|---|
| Hero | The headline (up to 144px) plus the 36% image column |
| Quote | The four-line quote |
| Full-bleed | The photograph |
| Shelf | The row of slides |
| Categories | The index list |
| Process | The heading, then three cells |
| CTA / outro | The two-line statement (up to 160px) |

**Rule.** **One dominant object per screen.** Two competing large objects is the most common way a full-screen scene fails.

## 10.6 Small details

**Observed.** Every scene carries at least one small detail as counterweight to its large object: a mono eyebrow, a zero-padded number, a colophon, a count, a progress rule, a ticker.

**Rule.** **Pair every large object with a small readout.** The scale collision (§1.12) is the composition. A large object alone reads as a splash screen; a large object with an 11px mono index reads as a catalogue page.

## 10.7 Visual anchors and focal points

**Observed order of attention within a scene:** the display heading (size), then either an image or the indented italic second line (contrast/motion), then the mono eyebrow (position, top-left), then body copy, then metadata.

**Observed mechanism.** Motion is used as a focus tool: in every scene, the *last* thing to arrive is a small block (signature, colophon, ticker) — so attention resolves downward and finishes on the metadata, which is where the action link usually is.

**Rule.** **Arrival order is attention order.** Choreograph it deliberately (§15).

## 10.8 Negative space as composition

**Observed.** The hero reserves 44% width for a 36% image; body copy is `max-w-md` inside `max-w-7xl`; `mb-20` between heading and index.

**Rule.** Reserve space by *ratio*, at the container level, so it survives every viewport. Reserved space is part of the composition, not leftover.

## 10.9 Balance

**Observed.** Balance is achieved by **mass against baseline**, not by symmetry: the categories heading row is a large heading left, a `max-w-xs` paragraph right, both `items-end`. The CTA row is a `max-w-md` paragraph left, a large serif link right, both `md:items-end`.

**Rule.** When two blocks of unequal weight share a row, align them on their bottom edge and let the size difference stand. Do not equalize them.

## 10.10 Tension

Covered in §1.12. The five devices, as a checklist: scale collision, counter-directional travel, indented second lines, off-axis crops, type running off the edge. **Use one or two per scene, never all five.**

## 10.11 Scale contrast

**Observed ratios within a single scene:** 160px display against 11px mono ≈ 14.5:1; 96px heading against 16px body = 6:1; 30vw decorative type against 11px metadata ≈ 40:1 at typical widths.

**Rule.** Aim for **at least 5:1 between the largest and smallest type in any one composition**, with no intermediate sizes bridging them.

## 10.12 Layering and foreground/background relationships

**Observed.** Every scene is authored in the same four bands:

```text
BACKGROUND    surface tone, or a full-bleed image          z-0    slowest / largest travel
ATMOSPHERE    ghost type, scrims                           z-0/10  counter-directional
SUBJECT       the display heading, the images, the list     z-10   medium travel
CHROME        eyebrow, colophon, counts, progress           z-10   least travel
```

**Rule.** Assign every element in a new scene to one of these four bands before writing any motion. The band determines its travel distance, direction, and arrival order. This single classification is the most portable thing in §§10–15.

## 10.13 Reusing these rules on different content

**Inferred mapping** for a developer portfolio:

| This site | A portfolio |
|---|---|
| Hero: name + latest piece image | Name/role + latest project shot |
| Quote scene: origin story | Positioning statement or philosophy |
| Full-bleed band: product photo + word | A hero screenshot, a terminal, a diagram + one word |
| Shelf: recent pieces | Selected projects, side-scrolled |
| Categories index: kinds of thing | Capabilities, stacks, or services as an index |
| Process: 01/02/03 | How you work, or an engagement model |
| CTA band: message me | Contact |
| Catalogue: filterable grid | All projects / writing archive |
| Detail page: product | Case study |

The **structures** transfer; the **content** is replaced. §37 covers this in full.

---

# 11. Image & Media Direction

## 11.1 Aspect ratios

**Observed.** Six ratios, each with a purpose:

```text
4/5    (0.8)   the default portrait plate — grid cards, gallery plates,
                related cards, mobile rails, skeletons
5/4    (1.25)  alternating landscape plate in the desktop gallery,
                used to give the column rhythm
16/11  (1.45)  the lead catalogue card on desktop
w-[36%] × full stage height — the hero image column (~1:3 tall)
Full stage    the full-bleed band
Stage-height-driven (min-h-0 flex-1) — shelf slides on the pinned stage
```

**Inferred.** `4/5` as the house ratio is a deliberate choice: portrait crops are taller than the browser expects, which pushes the grid toward an editorial page and away from a gallery of thumbnails. The `5/4` alternation in a stacked column exists purely to prevent "a stack of clones."

**Rule.** Pick one house ratio, then break it exactly twice — once for a hero/lead item, once as an alternating rhythm.

## 11.2 Full-bleed vs contained

**Observed.**

- Contained: grid cards, gallery plates, related cards — inside the `max-w-7xl` column.
- Full-bleed: the image band scene, and the hero's right-edge column.
- Bleeding but contained: mobile rails, via `-mx-6`.

## 11.3 Cropping and object-fit

**Observed.** Every image is `next/image` with `fill` + `object-cover` inside a `relative overflow-hidden` frame with an explicit aspect ratio or flex height. There is no `object-contain` anywhere and no `background-image`.

**Inferred.** `fill` + `object-cover` + a fixed frame means **the layout dictates the crop, not the asset.** That is what allows an arbitrary Sanity/CMS image to drop into any composition without breaking it — a requirement for any content-driven portfolio.

## 11.4 Border radius on media

**Observed.** `rounded-sm` (4px) on contained plates and cards; **no radius** on full-bleed images, the hero column, or shelf slides.

**Inferred.** Radius marks a *plate* — a discrete object sitting on the page. A full-bleed image is not an object, it is the page, so it has no corners.

## 11.5 Image grading

**Observed.** `object-cover saturate-[0.94] contrast-[1.03]` on static images — hero, full-bleed band, related cards, and the `ParallaxImage` primitive.

**Observed exception, with a stated reason:** the grade is *omitted* on shelf slides because those ride a transformed row, and a filter on a moving layer re-rasterizes it every frame.

**Inferred.** A slight desaturation plus slight contrast lift is a cheap, high-value treatment: it pulls arbitrary photography toward the palette instead of letting it sit on top as raw color. **But filters and transforms don't mix** — grade static images, leave moving ones alone.

## 11.6 Masking and clip-path

**Observed.** There is **no `clip-path` anywhere.** All masking is `overflow-hidden` on a parent:

- Type masks: `<span className="block overflow-hidden pb-[0.14em]">` around a translating line. The `pb-[0.14em]` is essential — it restores the descender room the clip would otherwise shear off. The GSAP split-line mask uses the same 0.14em via `.split-line-mask`.
- Image frames: `relative overflow-hidden` with an inner layer inset `-12%`/`-14%`.
- Stages: `overflow-hidden` on every sticky stage.

**Inferred.** `overflow-hidden` + a translate is the system's universal reveal mechanism. It is cheap, GPU-friendly, and reversible. **Prefer it over `clip-path`** — clip-path animation is more expensive and does not compose with transforms as predictably.

## 11.7 Image scaling

**Observed.**

| Context | Scale behavior |
|---|---|
| `ParallaxImage` | `[zoom, 1, zoom]` across crossing progress `[0, 0.5, 1]`; default `zoom: 1.08` |
| Hero image | `scale: [1.1, 1]` across scene progress — zooms out as the scene plays |
| Full-bleed band | `scale: [1.18, 1]` — the largest scale move on the site |
| Hover (cards, slides) | `scale-[1.04]` over `700ms`, CSS transition |
| Cursor preview | `scale: 0.94 → 1` on activation |

**Inferred.** Scale is always **toward 1 as the element resolves.** Nothing scales up past 1 on scroll. The zoom-out-to-settle motion reads as the image "arriving" and coming to rest; zoom-in-past-1 reads as a Ken Burns slideshow.

The `[zoom, 1, zoom]` triple is worth noting: zoomed on entry, settled at the midpoint, zoomed again on exit. That is what makes the parallax image **reversible** — scrolling back up rewinds it rather than holding it at rest.

## 11.8 Parallax on images

**Observed** (`ParallaxImage`):

```text
Inner layer:  absolute inset-x-0 -inset-y-[12%]     ← the bleed that travel eats into
Travel:       y from -shift% to +shift% of its own height
shift default: 8, hard-capped at 9 (below the 12% bleed, so a gap can never appear)
shift used:    4 (lead card) · 5 (grid card) · 6 (gallery plate)
Mobile:       × 0.55
Spring:       stiffness 190, damping 38, mass 0.28
```

**Inferred.** The relationship `shift < bleed` is a hard invariant. **Always give a parallaxing image more bleed than it can travel.** The 12%/9% pairing gives 3 points of safety margin.

## 11.9 Image reveal

**Observed.** Images do not fade in. They are present and their *frame* is present; what animates is drift and scale. The only opacity animation on an image is the cursor-preview crossfade.

**Inferred.** This is deliberate and worth copying: **fading images in is the single most generic scroll effect on the web.** Moving and settling them instead achieves presence without the cliché — and it means a slow connection shows a real layout rather than a blank box waiting to fade.

## 11.10 Hover effects on media

**Observed.**

```text
Trigger:   pointer enters the card link (group/work, group/lead, group/rel, group)
Response:  image scale-[1.04]
Duration:  700ms
Easing:    cubic-bezier(0.4, 0, 0.2, 1)
Frame:     overflow-hidden, so the image grows into its own crop
Companion: the arrow glyph nudges translate-x-1 -translate-y-1 over 500ms
Companion: the title shifts to text-primary-container
```

**Inferred.** The 700ms image scale against a 500ms arrow nudge is intentional: **the large element moves slower than the small one.** That mass relationship is the same principle as the parallax hierarchy, applied to hover.

## 11.11 Image transitions

**Observed.** The category cursor preview mounts every image once and crossfades by opacity (`0.35s`, `cubic-bezier(0.4,0,0.2,1)`), rather than mounting/unmounting through `AnimatePresence` — the comment states that keying a presence transition on the active category made row-to-row moves overlap an exit and an enter, which read as a flicker.

**Inferred.** For a preview that switches rapidly between a known, small set, **mount all and crossfade opacity.** Enter/exit transitions are for elements that genuinely appear and disappear.

## 11.12 Scrim / overlay behavior

**Observed.** Two scrim modes on the `ParallaxImage` primitive, plus hand-rolled equivalents:

```text
bottom:  bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/25 via-45% to-transparent
full:    bg-inverse-surface/45
```

Text on either must use `text-inverse-on-surface`, because the scrim is built from `inverse-surface` — so the pair is the same one the dark scene uses and contrast holds regardless of the photograph. Scrims are always `aria-hidden` and `pointer-events-none`.

**Inferred.** Deriving the scrim from a *palette token* rather than from `black/50` is what makes overlaid text feel like part of the design system rather than a fix. It also means one token change re-tunes every scrim on the site.

## 11.13 Loading and placeholders

**Observed.** Every image frame has a `bg-surface-container-low` (or `-high`) background, so an unloaded image is a tonal plate rather than a hole. Skeletons mirror the real card's geometry exactly — `aspect-[4/5]` plate, `h-4 w-2/3` title bar, `h-3 w-1/3` price bar — so nothing jumps when content lands. Skeleton pulses carry `motion-reduce:animate-none`.

**Inferred.** **A placeholder must have the geometry of the thing it replaces.** This is a layout-stability decision that reads as polish.

## 11.14 Media philosophy summary

**Inferred.**

1. **The layout crops the image, not the reverse.** `fill` + `object-cover` + a fixed frame, always.
2. **Portrait by default (4/5).** Taller than expected reads as editorial.
3. **Grade static images toward the palette; never grade a moving one.**
4. **Images move and settle; they do not fade in.**
5. **Overlaid text always gets a token-derived scrim, never a guess.**
6. **Bleed exceeds travel, always.**
7. **Full-bleed media has no radius; contained plates get 4px.**

---

# 12. Motion Design Philosophy

## 12.1 The central rule

**Observed**, stated in the motion module's own header: *"Everything here is scrubbed: the current scroll position determines the current visual state, so scrolling up reverses the composition exactly and stopping leaves it where you left it. Nothing in this file plays once."*

**Inferred.** This is the system's defining decision. Motion is a **function of scroll position**, not a function of time triggered by scroll position. The difference is total: a triggered animation is a performance that happens *at* you; a scrubbed animation is a state you *control*.

## 12.2 The one exception, and why it exists

**Observed.** Exactly one animation on the site plays once: the hero headline's per-character reveal (GSAP SplitText). The reason, stated in the code: nothing sits above a page's first section to scroll it into view, so a scrubbed *arrival* there means landing on an empty screen.

The generalized rule that follows, also stated in the code:

> **A hero arrives on load, and departs on scroll.**

The arrival is CSS (`animate-rise`, staggered with `[animation-delay:*]`); the departure is a scrubbed `SceneLayer`. Everything below the fold arrives scrubbed.

**Inferred.** The rule for any new page: **exactly one play-once moment, at the top, and nowhere else.** A play-once reveal below the fold is either missed entirely or fires at the wrong time; a scrubbed reveal above the fold shows an empty screen.

## 12.3 Motion is layered

**Observed.** Every scene assigns different travel to different layers. Full inventory in §14. The pattern in the hero, with the code's own labels:

```text
image      y [0, -70]  scale [1.1, 1]   "Slowest layer"
chrome     y [0, -28]  opacity [1, 0]   "barely moves, fades earliest"
headline   y [0, 120]  opacity [1, 0]   "lags the page on the way out"
copy       y [0, 70]   opacity [1, 0]   "travels further and starts a beat later"
colophon   y [0, -16]  opacity [1, 0]   "the least movement of anything on screen"
```

Note that the image and chrome move **up** while the headline and copy move **down** — the composition splits apart as it departs rather than sliding off as a block.

**Inferred.** **Differential travel is what creates depth.** Uniform travel — everything moving `y: 40 → 0` together — is the generic scroll effect and produces no depth at all.

## 12.4 Motion creates depth, not decoration

**Observed.** There is no motion whose only purpose is to be seen: every animation either (a) reveals content, (b) establishes depth via differential rate, (c) reports state (progress bars, row readout), or (d) responds to input (hover, focus).

**Inferred.** Test for any new animation: *which of those four is it?* If none, it does not ship.

## 12.5 Motion is spring-smoothed, never eased-to-time

**Observed.** Every scroll-linked transform passes through a spring before being applied:

```js
const SPRING = { stiffness: 190, damping: 38, mass: 0.28 }
```

With a comment: *"Tight enough that the mapping reads as direct control, soft enough to absorb wheel jitter. Not a bounce — critically damped by eye."*

The cursor preview uses a looser spring — `{ stiffness: 220, damping: 28, mass: 0.5 }` — deliberately, so the plate *trails* the pointer: *"the lag is what makes it feel physical."*

**Inferred.** Two spring registers, and the distinction is meaningful:

- **Control spring** (tight, high damping) for anything mapped to scroll — the user must feel they are driving it.
- **Trail spring** (looser, lower damping) for anything following the pointer — the lag is the effect.

Opacity is deliberately **not** springed anywhere (`useTransform` only), because a springed opacity reads as a flicker on fast scroll.

## 12.6 Motion is subtle in distance, dramatic in composition

**Observed.** Individual travel distances are modest — 16px to 190px. What reads as dramatic is the *composition* of many modest moves across a long timeline plus full-stage-height section wipes.

**Inferred.** **Drama comes from choreography and duration, not from distance.** A 500px translate on one element is a gimmick; 60px on six elements at six different rates and start times is a scene.

## 12.7 Smooth scrolling as the substrate

**Observed.** Lenis is mounted once in the root layout:

```js
new Lenis({
  duration: 0.9,
  wheelMultiplier: 1.7,      // "One wheel notch should cover real ground"
  touchMultiplier: 1.6,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),  // exponential settle
  syncTouch: false,          // native touch inertia already feels right
  anchors: { offset: -80 },
})
```

Consequences the code makes explicit:

- `html { scroll-behavior: auto }` — CSS smooth-scroll would fight Lenis's rAF loop.
- Imperative scrolling goes through a `scrollToTop()` helper, not `window.scrollTo`; the instance lives on `window.__lenis`.
- Lenis is **not started at all** under `prefers-reduced-motion`.
- History `scrollRestoration` is set to `manual` and every route change resets to 0.
- GSAP's ScrollTrigger is bridged to Lenis's scroll event (`lenis.on("scroll", ScrollTrigger.update)`) so two rAF loops can't read the position a frame apart.

**Inferred.** Inertial scrolling is not a decoration here — it is the substrate that makes scroll-linked motion feel expensive. Because Framer reads the same eased position the user sees, every transform inherits the easing. Note the `wheelMultiplier: 1.7`: a long page needs a faster wheel, or the length becomes a chore. **If you lengthen the page, raise the multiplier.**

## 12.8 One motion system, one exception

**Observed.** Framer Motion owns everything scroll-linked, with `useScroll` running one shared rAF loop, so there is never more than one scroll listener. GSAP exists for exactly one effect (SplitText per-character reveal) and its module header states the scope explicitly. A prior GSAP `HorizontalTrack` (ScrollTrigger `pin: true` + scrubbed timeline) was **removed** because ScrollTrigger's pin injects a spacer and rewrites layout around it, and its scrub easing stacked on Lenis's — the section lagged. The same choreography now runs on the site's own `Scene`.

**Inferred.** The rule, stated in the code: **never pin with ScrollTrigger; pin with CSS sticky.** And more generally: two ways to do the same thing is the failure mode. A second animation library is justified only for a capability the first genuinely lacks.

## 12.9 Easing vocabulary

**Observed.**

```text
[0.4, 0, 0.2, 1]                 the standard curve — every CSS transition,
                                  every Framer transition, animate-rise
easeInOutCubic                    Curtain's release (no velocity jump at the hold,
                                  soft landing at the top)
linear                            Curtain's hold segment (it is cancelling linear
                                  motion, so it must be linear)
power3.out                        GSAP character reveal
1.001 - 2^(-10t)                  Lenis's scroll settle
linear infinite                   the marquee (42s)
spring 190/38/0.28                every scroll-linked transform
spring 220/28/0.5                 the cursor-trailing preview
```

**Inferred.** **One curve for almost everything.** `cubic-bezier(0.4, 0, 0.2, 1)` appears on every hover, every fade, every entrance. Variation is reserved for the two cases where physics differs: a compressed release (cubic in-out) and a continuous loop (linear).

## 12.10 Motion respects the tab order

**Observed.** `opacity: 0` does not remove an element from the tab order, so `SceneLayer` and `ScrubIn` both drive `visibility` off the same motion value:

```js
const mv = useTransform(mo, (v) => (v < 0.02 ? "hidden" : "visible"));
```

The side-scroll shelf goes further: because the row is transformed, the browser cannot scroll a focused off-stage slide into view, so a `focusin` handler maps the slide's `offsetLeft` back onto page scroll and drives Lenis there.

**Inferred.** In a scroll-driven design, **keyboard focus and scroll position are coupled and must be reconciled explicitly.** This is the accessibility cost of pinned and transformed content, and it is non-optional (WCAG 2.4.11).

## 12.11 Motion philosophy, condensed

1. Scroll position determines visual state. Scrubbed, always.
2. One play-once moment per site, at the very top.
3. Every layer gets its own rate and direction.
4. Depth comes from differential travel, not from shadows or 3D.
5. Every transform is spring-smoothed; opacity is not.
6. One easing curve unless physics demands otherwise.
7. One animation library; a second only for a genuinely missing capability.
8. Distances stay modest; timelines get long.
9. Pin with CSS sticky, never with a scroll library.
10. Motion must not strand keyboard focus.

---

# 13. Scroll Experience

## 13.1 The contract

```text
Scroll Down
    ↓
Animation progresses forward

Stop
    ↓
Animation stays exactly where it is

Scroll Up
    ↓
Animation reverses, frame for frame
```

**Observed.** This holds for every animation on the site except the hero headline's per-character reveal. It is enforced structurally: transforms are `useTransform(scrollProgress, …)`, so there is no timeline, no `play()`, no `once: true`, and no state to get stuck in.

**Inferred.** Reversibility is not a nice-to-have — it is what makes the page feel like a physical object. A page that only animates forward feels broken the first time a visitor scrolls back up, and visitors scroll back up constantly.

## 13.2 The two progress sources

**Observed.** Every scroll-linked value derives from one of exactly two measurements.

**(A) Scene progress — for content inside a pinned stage.**

```js
useScroll({ target: trackRef, offset: ["start start", "end end"] })
// 0 when the track's top reaches the viewport top
// 1 when the track's bottom reaches the viewport bottom
```

**(B) Crossing progress — for content in normal flow.**

```js
useScroll({ target: ref, offset: ["start end", "end start"] })
// 0 when the element's top touches the viewport bottom
// 1 when its bottom leaves the viewport top
```

**Observed hard constraint, stated in three files:** element-crossing primitives (`ScrubIn`, `ScrubLine`, `Parallax`, `Drift`, `ParallaxImage`) **do not work inside a pinned `Scene`.** Their progress advances only while the element crosses the viewport, and that stops the instant the stage pins — a reveal caught mid-way stays there permanently. Inside a `Scene`, use `SceneLayer` (or read `useSceneProgress()` directly).

**Inferred.** This is the single most important implementation rule in the entire motion system, and the one an AI is most likely to violate. **Pinned content and flowing content need different progress sources, and mixing them produces content that is permanently half-revealed.**

## 13.3 Scrubbing: how progress maps to a transform

**Observed** (`SceneLayer`):

```js
// 1. remap this layer's slice of scene progress to 0→1, clamped
const p = useTransform(source, range, [0, 1], { clamp: true });

// 2. map 0→1 onto the transform, damping px distances on mobile
const my = useSpring(useTransform(p, [0, 1], [y[0] * f, y[1] * f]), SPRING);
```

`clamp: true` matters: a layer **holds its end state** for the rest of the scene rather than overshooting past it.

**Inferred.** The `range` parameter is the choreography instrument. Because each layer declares its own slice of the same 0→1 clock, a scene's timing is readable as a list of intervals — which is exactly how a storyboard is written.

## 13.4 Animation start and end points

**Observed** ranges, grouped by role:

```text
Eyebrows / labels     [0, 0.12] – [0, 0.2]      first, fast
Heading line 1        [0.03, 0.15] – [0.06, 0.3]
Heading line 2        [0.06, 0.18] – [0.14, 0.4]  overlaps line 1 by ~50%
Lead paragraph        [0.09, 0.2] – [0.34, 0.62]
List/grid items       [0.2, 0.4] … [0.5, 0.7]    staggered, normalized by count
Signature / colophon  [0.58, 0.86] – [0.6, 1]     last
Departures (hero)     [0, 0.8] – [0, 1]           whole-scene, no start delay
Background drift      [0, 1]                      always the full scene
```

**Inferred.** Three timing bands: **chrome resolves in the first 20%, the subject in the middle 40%, supporting content in the last 40%.** Background drift always spans the whole scene, so it is the only continuous motion — everything else has a start and a finish.

## 13.5 The completion deadline

**Observed.** Anything that plays in a scene **must be finished before the next section's `Curtain` starts its wipe.** That is why staggers are normalized against item count instead of running off the end:

```js
// Categories: rows must all be in by 0.7
const ROWS_DONE_BY = 0.7, ROW_START = 0.2, ROW_REVEAL = 0.2;
const step = (ROWS_DONE_BY - ROW_REVEAL - ROW_START) / (categories.length - 1);
```

With a comment recording the bug this fixed: six categories used to push the last row's arrival past 0.99, where it was still fading in as the next section slid over it.

**Inferred.** **A stagger with a fixed per-item increment is a bug waiting for more content.** Normalize any stagger against the actual item count and a stated deadline. This is the single most common failure in data-driven scroll choreography.

## 13.6 Scene-relative vs page-relative

**Observed.** `Scene` reserves the handover tail itself:

```js
const contentEnd = handover ? Math.max(0.05, 1 - (1 - CURTAIN_HOLD) / (length - 1)) : 1;
const progress = useTransform(scrollYProgress, [0, contentEnd], [0, 1]);
```

At `length: 2.5` and `CURTAIN_HOLD: 0.2`, `contentEnd ≈ 0.467` — so the published progress reaches 1 slightly before the halfway point of the raw track, and the remaining track is the wipe runway.

**Inferred.** This is elegant and worth copying wholesale: **the framework, not the author, accounts for the exit.** Every layer range is written 0→1 against the *composition*, and no layer needs to know a handover exists. Without this, every range in every scene would need hand-adjusting whenever a length changed.

## 13.7 Scroll direction

**Observed.** Vertical scroll is the only input. It drives:

- Vertical composition (all scenes).
- **Horizontal travel** — the shelf's `x: [0, -travel]`, and every decorative layer's `x`.
- Scale, rotation (only the cursor preview), and opacity.
- Section wipes.

**Inferred.** Turning vertical scroll into horizontal travel is one of the highest-impact moves available, precisely because it breaks the axis the visitor expects. Note the reduced-motion fallback: under `prefers-reduced-motion` the shelf becomes a native swipe carousel — **the horizontal *content* survives; only the hijacking is dropped.**

## 13.8 Scroll distance per scene

**Observed.**

```text
Fixed scenes:      length 2 – 2.5  →  1 to 1.5 screens of pin
Shelf (measured):  length = min(6, max(2.5, 1 + track / vh))
                   where track = (row scrollWidth - viewport width) + 0.8 × vh
                   → 1px of page scroll = 1px of sideways travel
Index (computed):  length = min(6, max(2, 1 + (rows - 1) × 0.9 + 0.8))
                   → ~0.9 screens of scroll per row of cards
Cap:               6 viewport heights, so long content can't hold the page hostage
```

**Inferred.** **Measure travel; don't guess it.** A hand-kept formula drifts the moment padding, gaps, or card heights change. Both measured scenes use a `ResizeObserver` plus a `resize` listener — the observer catches content/width changes, the listener catches a viewport that only got *shorter* (which changes track length but not content size).

The 1:1 pace rule is the other half: a pixel of page scroll equals a pixel of sideways travel, so the pace feels the same whether there are three items or ten. Past the cap, the row simply moves faster than the scroll.

## 13.9 Scene transitions

Covered in §17.

## 13.10 Parallax depth

Covered in §14.

## 13.11 Position feedback

**Observed.** Pinning removes the scrollbar as a position cue, so pinned scenes report their own progress:

- **Shelf** — a full-width 1px rule at `bottom-6` (`inset-x-6 md:inset-x-[4vw]`) with a `bg-primary` fill driven by `scaleX: progress`, `origin-left`. The comment states the reason: *"Without a readout the section reads as 'the page froze'."*
- **Pinned index** — a mono readout `Row 3 / 7` plus a segmented bar of `h-px` spans, active `w-8 bg-primary`, inactive `w-4 bg-outline-variant`, transitioning over 500ms. It re-renders only when the row index actually changes, not per frame (`useMotionValueEvent` + a guarded `setState`).

**Inferred.** **Any scene that pins for more than about one screen owes the visitor a progress readout.** It is both a usability requirement and, in this design language, a characterful detail — the instrumentation *is* the aesthetic.

## 13.12 Scroll reset and restoration

**Observed.** `history.scrollRestoration = "manual"`, and every pathname change scrolls Lenis (or the window) to 0 immediately. Because both the browser and Lenis keep their own position, both must be told.

**Inferred.** With a scene-based page, landing mid-composition after a back-navigation is disorienting — the visitor arrives inside a half-assembled scene with no context. Reset to top on navigation.

---

# 14. Parallax System

## 14.1 The layer hierarchy

**Inferred from the observed distances below.** Five bands, described by *relative* rate rather than absolute value:

```text
BACKGROUND IMAGE     ═══════════  largest travel, slowest perceived  (70–140px equiv.)
DECORATIVE TYPE      ═════════    large travel, counter-directional  (200–320px on x)
SUBJECT / IMAGES     ══════       medium travel                      (60–190px)
BODY / SUPPORTING    ════         moderate travel                    (40–70px)
CHROME / METADATA    ══           least travel                       (16–30px)
```

The relationship, stated as the system's rule:

```text
Background      = largest travel, reads as slowest and furthest
Decoration      = large travel, opposite direction, reads as another plane
Images          = medium
Typography      = medium (reveals) or small (drift)
Chrome/metadata = smallest — closest to the viewer, nearly fixed
```

**Inferred.** The perceptual trick: an element that moves *more* than the page reads as far away when it also scales, and an element that moves *less* than the page reads as attached to the glass. The chrome barely moving is what anchors the whole scene.

## 14.2 Background layer

**Movement intensity: largest.**

**Observed.**

```text
Hero image:        y [0, -70]    scale [1.1, 1]     inner layer inset -12%
Full-bleed band:   y [-70, 70]   scale [1.18, 1]    inner layer inset -14%
ParallaxImage:     y [-shift%, +shift%]  scale [zoom, 1, zoom]  inset -12%
                   shift 4–6 in use, default 8, hard cap 9; zoom default 1.08
```

**Inferred.** Background images travel the most *and* scale, which is what produces the strongest depth read. The full-bleed band's `[-70, +70]` (a full 140px sweep, plus an 18% scale change) is the most aggressive move on the site — appropriate, because that scene has no other content to compete with.

## 14.3 Decorative layer

**Movement intensity: large, and always on the opposite axis.**

**Observed** — every decorative layer moves on `x` only, and directions alternate between scenes:

```text
Quote scene:        x [ 260, -260]   26vw   opacity 0.07   (leftward)
Full-bleed word:    x [ 320, -320]   19vw   opacity 0.85   (leftward, foreground)
Categories:         x [ 240, -240]   30vw → md:16vw, 0.07  (leftward)
Process:            x [-200,  200]   22vw   opacity 0.05   (RIGHTWARD — the outlier)
Products masthead:  x [ 240, -240]   22vw   opacity 0.05
Products index:     x [ 200, -200]   20vw   opacity 0.05
Catalogue outro:    x [ 200, -200]   20vw   opacity 0.06
Product detail:     Drift distance -160     20vw   opacity 0.05
```

Every one spans the full `[0, 1]` of its scene — decorative drift has no start or end, it is continuous.

**Inferred.** Three rules:

1. **Decoration moves horizontally while content moves vertically.** Perpendicular motion reads as a separate plane far more strongly than same-axis parallax.
2. **Reverse the direction on at least one scene.** The rightward-drifting `Process` scene prevents the device from becoming a tic.
3. **Decoration is the only continuous motion.** Everything else resolves; the drift never does.

## 14.4 Image layer

**Movement intensity: medium.**

Covered in §11.8. Key invariant: `shift` (max 9%) < bleed (12%), so a gap can never appear. Grid card 5%, lead card 4%, gallery plate 6%.

## 14.5 Typography layer

**Movement intensity: medium on reveal, subtle on drift.**

**Observed.** Display type does not parallax in the usual sense — it *reveals* out of a mask, and the offset is sized to the type:

```text
y [110, 0]   for clamp(…, 5rem)    at leading 0.9
y [140, 0]   for clamp(…, 6rem)    at leading 0.9
y [150, 0]   for clamp(…, 6rem)    at leading 0.92
y [190, 0]   for clamp(…, 10rem)   at leading 0.88
y [ 90, 0]   for clamp(…, 4.25rem) quote lines
y [100, 0]   for clamp(…, 5rem)    process heading
```

**Observed rule, with the bug it came from:** the offset must clear the *whole* mask — line box plus the `0.14em` descender padding. `clamp(3rem, 12vw, 10rem)` at `leading-[0.88]` is ~163px at its cap, so `y=[130, 0]` left the glyph tops showing inside the mask and the type read as "sneaking up rather than arriving." **Size the offset against the largest clamp value, not the smallest.**

Masked lines carry **no opacity pair** — the mask is the only thing hiding them.

**Inferred.** Offset ≈ 1.1–1.2 × the rendered line box at the clamp's upper bound. Under-shooting is a visible, subtle bug that is easy to ship.

## 14.6 Main content layer

**Movement intensity: moderate.**

**Observed.**

```text
Body copy:     y [40, 0] – y [70, 0]     with opacity [0, 1]
List rows:     y [64, 0]                 with opacity [0, 1]
Grid cards:    y [48, 0]  (ScrubIn default)
Step cells:    y [70 + i×30, 0]          ← distance grows with index
Signatures:    y [50, 0] – y [60, 0]
```

**Inferred.** The `70 + i×30` pattern in the step grid is worth extracting: **later siblings travel further as well as starting later.** Stagger in one dimension (time) reads as a queue; stagger in two (time and distance) reads as a fan.

## 14.7 Chrome layer

**Movement intensity: least.**

**Observed.**

```text
Hero eyebrow:      y [0, -28]   over range [0, 0.85]
Hero colophon:     y [0, -16]   over range [0, 0.8]   ← smallest move on the site
Masthead eyebrow:  y [0, -28]
Masthead copy:     y [0,  18]
Section eyebrows:  y [30, 0] – y [40, 0]
```

**Inferred.** The 16px colophon move is deliberate and important: **something on screen must be nearly still**, or the whole composition feels unmoored. The near-static element is the reference point that makes everything else read as moving in depth.

## 14.8 Counter-directional travel

**Observed.** Within a single scene, layers move in opposite directions:

```text
Hero departure:  image ↑ (-70)   chrome ↑ (-28)   headline ↓ (+120)   copy ↓ (+70)   colophon ↑ (-16)
Masthead:        eyebrow ↑ (-28)                  heading ↓ (+40)     copy ↓ (+18)
Full-bleed:      image ↓ (+70 from -70)           word ← (x 320 → -320)
```

**Inferred.** **Counter-directional travel is what makes a composition come apart rather than slide away.** It is also the cheapest way to make a departure feel authored: two elements leaving in opposite directions read as choreography; ten elements leaving upward read as a page scrolling.

## 14.9 Transform inventory

| Property | Where used | Mobile damped? |
|---|---|---|
| `y` (px) | every layer; reveals and departures | **Yes** — ×0.55 |
| `x` (px) | decorative drift; the shelf row | **Yes** — ×0.55 |
| `scale` | images only: `[1.1, 1]`, `[1.18, 1]`, `[zoom, 1, zoom]` | No — viewport-independent |
| `rotate` | the cursor preview only (`-4°` → `-2°`) | No — viewport-independent |
| `opacity` | reveals and departures; **never on a masked line** | No |
| `visibility` | derived from opacity (`< 0.02 → hidden`) for tab-order safety | No |
| `scaleX` | progress rules, hover underlines | No |

**Observed.** Percentage-based `y` is used in two places specifically: `ScrubLine` (`115% → 0%`) and `ParallaxImage` (`-shift% → +shift%`), because both need to be relative to their own box rather than to a fixed pixel amount.

## 14.10 Progress mapping summary

```text
Page scroll
   │
   ├─ Lenis (inertial, duration 0.9, exponential settle)
   │     └─ emits real scroll events
   │
   ├─ Framer useScroll (one shared rAF loop for the whole page)
   │     ├─ Scene track      ["start start", "end end"]  → 0→1, remapped by contentEnd
   │     │     └─ SceneLayer: slice → clamp → ×mobile factor → spring → transform
   │     └─ Element crossing ["start end", "end start"]   → 0→1
   │           └─ Parallax / Drift / ParallaxImage / ScrubIn / ScrubLine
   │
   └─ ScrollTrigger (bridged to Lenis) — the single SplitText reveal only
```

## 14.11 Rules that are easy to get wrong

**Observed**, each recorded in the code as a fixed bug:

1. **Never transform the element a `useScroll` target is measured on.** Framer reads it with `getBoundingClientRect`, which includes the transform, so progress feeds back into itself — it shows up as a flickering, juddering seam. Keep the ref on a static outer element and put the transform on a child.
2. **Element-crossing primitives freeze inside a pinned stage.** Use `SceneLayer`.
3. **`aria-hidden` on a custom component is silently dropped** — hyphenated JSX attributes are exempt from excess-property checks, so it compiles and does nothing. Put it on the rendered element inside.
4. **Decorative type uses `z-0` plus `relative z-10` on the content, never `-z-10`** — a negative index escapes an ancestor that isn't a stacking context.
5. **Never put a CSS entrance animation on a layer that drives opacity from a motion value.** A CSS animation outranks inline styles and the `both` fill keeps outranking it after it ends — the layer would never fade out again. Put it on the content inside.
6. **Don't add responsive variants at the call site** — mobile damping is inside the primitives.
7. **A masked line's offset must clear its own mask** (§14.5).
8. **Give a parallaxing image more bleed than it can travel** (§11.8).

---

# 15. Animation Choreography

## 15.1 The universal arrival order

**Inferred from all ten scenes.** Every scene follows the same sequence, with only the interval values changing:

```text
1. EYEBROW        (0 → ~0.15)      small, fast, short travel (30–40px)
2. HEADING L1     (~0.04 → ~0.30)  masked reveal, large travel
3. HEADING L2     (~0.10 → ~0.40)  overlapping L1 by roughly half
4. LEAD COPY      (~0.09 → ~0.62)  medium travel + opacity
5. CONTENT ITEMS  (~0.20 → ~0.70)  staggered, normalized by count
6. FOOTER BLOCK   (~0.58 → ~1.00)  signature, colophon, or ticker
```

Meanwhile, and independent of all of it: **background drift runs `[0, 1]` continuously.**

**Rule.** This sequence is content-agnostic. Any scene in any project can be choreographed by assigning its elements to these six slots.

## 15.2 Which elements begin first

**Observed.** The mono eyebrow, always. Ranges `[0, 0.12]`, `[0, 0.14]`, `[0, 0.15]`, `[0, 0.18]`, `[0, 0.2]`.

**Inferred.** Leading with the *smallest* element is counterintuitive and correct: it labels the scene before the scene exists. The visitor reads "(04) — What I make" and then the heading arrives to answer it.

## 15.3 Which elements follow

**Observed.** Heading lines, overlapping deliberately:

```text
Categories:   L1 [0.03, 0.15]   L2 [0.06, 0.18]    → 60% overlap
Process:      L1 [0.05, 0.25]   L2 [0.12, 0.32]    → 65% overlap
Shelf:        L1 [0.04, 0.30]   L2 [0.10, 0.40]    → 77% overlap
CTA:          L1 [0.06, 0.30]   L2 [0.14, 0.38]    → 67% overlap
Outro:        L1 [0.04, 0.30]   L2 [0.12, 0.40]    → 69% overlap
```

**Inferred.** **Heading lines overlap by 60–75%, never sequentially.** Sequential lines read as a typewriter; heavily overlapped lines read as one gesture with internal delay. The second line is always still arriving as the first settles.

## 15.4 Which elements move slowly, quickly, and not at all

**Observed.**

| | Range width | Travel | Reads as |
|---|---|---|---|
| Eyebrow | 0.12–0.20 (narrow) | 30–40px | quick, light |
| Heading line | 0.12–0.28 | 90–190px | deliberate, weighty |
| Body copy | 0.11–0.28 | 40–70px | measured |
| List item | 0.20 | 64px | consistent, rhythmic |
| Colophon | 0.20–0.40 (wide) | 16–60px | slow, settling |
| Background | 1.00 (whole scene) | 200–320px | continuous, distant |
| **Static** | — | — | anchor |

**Observed static-by-design elements:** the shelf's heading is deliberately *not* revealed on its own scene progress in one respect — the section's own comment explains that anything revealed on scene progress is invisible during the wipe, so *"the heading is deliberately static for this reason."* The navbar never moves. The pinned filter bar and pager never move.

**Inferred.** **Every scene needs at least one element that does not move.** Without an anchor, motion has nothing to be measured against and the scene reads as drifting rather than composing.

## 15.5 How motion creates hierarchy

**Inferred.** Three mechanisms:

1. **Order = importance.** The first thing to arrive after the label is the most important thing.
2. **Travel = weight.** A 190px reveal reads as heavier than a 30px one, independent of size.
3. **Range width = deliberateness.** A wide range (slow resolve) reads as more considered than a narrow one.

Consequence: motion can *promote* an element without changing its size. The signature block in the quote scene is small type, but it arrives last across a wide range `[0.6, 1]`, which gives it the weight of a conclusion.

## 15.6 How elements enter and leave the viewport

**Observed.** Three distinct entrance mechanisms, chosen by context:

| Mechanism | Where | Reversible |
|---|---|---|
| `SceneLayer` on scene progress | inside pinned stages | Yes |
| `ScrubIn` / `ScrubLine` on element crossing | flowing content | Yes |
| `animate-rise` CSS (0.7s, `both` fill) | the hero only, on load | No — plays once |
| GSAP SplitText per-character | the hero headline only | No — plays once |

And exits: **content does not animate out.** Only the hero explicitly departs (opacity → 0). Every other scene is *covered* by the next one's wipe.

**Inferred.** This is an important economy: **the wipe is the exit.** Animating a scene out *and* wiping over it double-spends the same scroll distance and leaves a blank stage crossing the screen. The masthead in the products page originally carried `opacity: [1, 0]` and was fully gone ~56svh in, so scrolling back up showed a blank stage — the fix was to remove the fade and let the cover be the exit, leaving only a slow parallax drift.

## 15.7 The load-time sequence (the one timed choreography)

**Observed.** The hero's arrival is a hand-authored CSS stagger, read top-to-bottom in the source:

```text
 80ms   eyebrow left            animate-rise
140ms   eyebrow right           animate-rise
150ms   headline line 1         GSAP SplitText, per-character, stagger 0.016s
160ms   (masthead h1 on the catalogue page)
280ms   headline line 2         GSAP SplitText
420ms   (masthead copy)
460ms   body paragraph          animate-rise
580ms   button + secondary link animate-rise
660ms   marquee ticker          animate-rise
740ms   colophon                animate-rise
```

`animate-rise` itself: `0.7s cubic-bezier(0.4, 0, 0.2, 1) both`, from `opacity: 0` and `translateY(1.25rem)`.

**Inferred.** ~80ms between adjacent elements, ~120–160ms across a group boundary. Total sequence ≈ 1.45s to the last element's start. **Under 1.5s total** — long enough to read as choreographed, short enough that a visitor who scrolls immediately doesn't fight it.

Note the interleaving: the headline's per-character reveal starts at 150ms and runs ~0.85s, so the body copy at 460ms lands *during* it rather than after. Overlapping groups is what keeps a 1.5s sequence from feeling slow.

## 15.8 Stagger patterns

**Observed** four distinct stagger strategies:

```text
Fixed increment, small set:   quote lines      range [0.08 + i×0.09, 0.28 + i×0.09]
Fixed increment + distance:   process steps    range [0.26 + i×0.075, …], y [70 + i×30, 0]
Normalized by count:          category rows    step = (0.7 - 0.2 - 0.2) / (n - 1)
Index modulo, capped:         grid cards       start = min(0.06 × (i % 3), 0.3)
```

**Inferred.** The choice depends on whether the count is known:

- **Known and small** (3 steps, 4 quote lines) → fixed increment is fine and reads better.
- **Data-driven and variable** (categories, products) → normalize against count and a deadline, or use `index % columns` so the stagger repeats per row instead of growing unbounded.

The `i % 3` pattern in the grid is worth noting: cards stagger *across a row* and the pattern resets each row, which reads as a wave rather than as an ever-slower cascade.

## 15.9 How sections transition

Covered in §17.

## 15.10 Timing relationships, condensed

```text
Eyebrow starts at 0                    ── the label precedes the content
Heading L1 starts ~0.04                ── almost immediately after
Heading L2 overlaps L1 by 60–75%       ── one gesture, not two
Copy starts as the heading resolves    ── ~0.09–0.34
Items stagger, all done by ~0.70       ── before the next Curtain's hold
Footer block finishes by ~1.00         ── the scene's conclusion
Background drifts across all of it     ── the only continuous motion
One element never moves                ── the anchor
```

---

# 16. Scroll Distance Philosophy

## 16.1 The principle

> **More scroll distance must buy more time to experience the animation — never more empty space.**

**Observed.** This is achieved structurally rather than by discipline. A `Scene` of `length: 2.5` is 250svh tall, but only 100svh of it is ever visible: the stage is `sticky` and holds. The extra 150svh is **pure timeline** — scroll budget with no layout cost.

**Inferred.** This is the mechanical answer to "how do you make a site feel long and rich without padding it out." A conventional page trades scroll distance for whitespace one-for-one. A pinned scene decouples them completely: distance becomes duration.

## 16.2 Why each section has enough range

**Observed** track allocations:

```text
length 2.0   → 1.0 screen of pin     — closing scenes (no handover to reserve)
length 2.5   → 1.5 screens of pin    — the standard, all fixed home scenes
             of which:  ~0.47 of published progress is composition
                        the remainder is the handover runway
length 2–6   → measured              — the shelf and the index
```

**Inferred.** `2.5` is the tuned default because it must carry two things: a full composition (eyebrow → heading → copy → items → colophon) *and* a full stage-height wipe. Below 2 the arithmetic breaks (the next section starts above the fold). At exactly 2, the composition gets ~1 screen and the wipe gets the rest — workable only for a scene with little to assemble, which is exactly why the two closing scenes use it *with* `handover={false}`.

## 16.3 How scroll distance is used for animation

**Observed.** A scene's published progress is divided among layers by `range`. At `length: 2.5`, roughly:

```text
Raw track:            250svh
Stage (visible):      100svh, held still
Composition window:   ~0.467 of the track ≈ 70svh of scroll
Handover runway:      0.8 × 100svh = 80svh of scroll
```

So a standard scene spends ~70svh of scroll assembling and ~80svh handing over.

**Inferred.** Roughly **half the scroll budget of a scene goes to the transition into the next one.** That is a large allocation, and it is why the page feels continuous: the joins are not free.

## 16.4 How a scene stays full-screen while having a long timeline

**Observed.** The mechanism, restated because it is the crux:

```text
<section height: 250svh>            ← consumes scroll
  <div sticky top:nav h:100svh-nav> ← never taller than the viewport
```

The stage's height is fixed at one viewport minus the nav. The section's height is the *timeline*. They are independent numbers.

**Inferred.** The two numbers should be reasoned about separately: **"what fits on screen" is a composition question; "how long does it take" is a pacing question.** Conflating them is what produces either cramped scenes or empty ones.

## 16.5 How scroll distance differs from empty whitespace

| | Empty whitespace | Pinned timeline |
|---|---|---|
| What the visitor sees while scrolling | Nothing | A composition assembling |
| What the distance buys | Separation | Duration |
| Reversibility | N/A | Scrolling back rewinds it |
| Cost if overdone | Reads as broken/unfinished | Reads as slow |
| How to tune | Reduce padding | Reduce `length` |

**Observed** failure case from the implementation, worth quoting as evidence: the home CTA scene originally had `handover` on with nothing stacked after it, so it reserved a wipe runway it never used — *"most of a screen of scrolling where the composition just sat there finished. That dead scroll read as the end of the page, so the footer went unnoticed."* The fix was `handover={false}` and a shorter track.

**Inferred.** **Reserved-but-unused scroll is indistinguishable from empty space, and it is worse than empty space, because the visitor concludes the page has ended.** Every screen of scroll must have something changing on it.

## 16.6 Caps, and why they exist

**Observed.** Both measured scenes cap at `length: 6`:

```js
length: Math.min(6, Math.max(2.5, 1 + track / vh))   // shelf
// "Capped at 6 screens so a long catalogue can't hold the page hostage;
//  past that the row just moves faster than the scroll."
```

**Inferred.** A 1:1 scroll-to-travel mapping is ideal but must be bounded. Past the cap, break the 1:1 relationship rather than the page. **Prefer a faster-than-scroll section over an endless one.**

## 16.7 How long should an animation feel?

**Inferred** from the observed values:

```text
A scene's composition:     ~0.7 screens of scroll   (~70svh)
A single reveal:           0.12–0.28 of scene progress ≈ 8–20svh of scroll
A section handover:        0.8 screens of scroll     (~80svh)
The load-time hero stagger: ~1.45s wall-clock
A hover response:          200–700ms
A total page:              12–15 screens (home), 6–10 (catalogue)
```

**Rule of thumb.** If a visitor scrolls at a normal pace, a scene should take **2–4 seconds to compose**. Less and the choreography is missed; more and it reads as a chore. Tune by adjusting `length`, not by adjusting ranges.

## 16.8 The compensating input change

**Observed.** `wheelMultiplier: 1.7` on Lenis, with the comment: *"One wheel notch should cover real ground — the page is long by design and 1.0 made it a chore to get through."*

**Inferred.** **A long page requires a faster wheel.** These two decisions are coupled: if you add scenes or raise lengths, raise the multiplier. Shipping a 15-screen page at default wheel speed is the most common way a scene-based design gets called "slow."

---

# 17. Section Transition System

## 17.1 The mechanism

**Observed.** Three parts, all required together:

**1. The overlap.** Every section after the first is pulled up by exactly one stage height:

```css
[&>*:not(:first-child)]:-mt-[calc(100svh_-_var(--nav-h))]
```

**2. The arithmetic.** A `Scene` of length `L` pins for `(L − 1)` screens. Pulling the next section up by one stage height puts its top edge exactly `(L − 1)` screens below the fold — so it reaches the top precisely as the scene above ends.

**3. The Curtain.** Left in flow, the incoming section would rise *linearly across the whole scene above it* — half the screen covered at halfway through — wiping content still arriving. `Curtain` decouples travel from scroll:

```js
// 0 → 1 as this section's top travels from the fold to the viewport top
useScroll({ target: ref, offset: ["start end", "start start"] })

// Cancel the natural rise up to `hold`, then release it
const y = useTransform(scrollYProgress, [0, hold, 1], [0, hold * vh, 0],
                       { ease: [linear, easeInOutCubic] });
```

## 17.2 The two numbers, and why they move together

**Observed.**

```js
export const CURTAIN_HOLD = 0.2;
```

- `hold` (0.2) sets **when** the wipe starts in the section's own fold-to-top travel — so the runway is `(1 − hold)` = 0.8 of a viewport height for a full stage height of travel, i.e. `1 / (1 − hold)` = **1.25× scroll speed**.
- `length` (2.5) splits the track between composition and handover.

**Observed guidance in the code:** raising the hold makes the wipe faster *and* frees track for the composition; the fix for "too aggressive" is a lower hold **plus** more length, never the hold alone. At 4× the wipe reads as the section being thrown at you no matter how it is eased.

**Inferred.** Keep the wipe multiplier at or below ~1.5×. Two coupled dials, and adjusting one without the other trades one problem for another.

## 17.3 Easing the release

**Observed.** The transform uses two different eases across its two segments:

```text
[0, hold]     linear         — it is cancelling linear motion, so it must be linear
[hold, 1]     easeInOutCubic — no velocity jump at the hold, soft landing at the top
```

**Inferred.** This is a genuinely subtle point: a linear ramp on the release *steps from a standstill to several times scroll speed in one frame*, which reads as the section being flung. The ease-in-out is what makes a 1.25× compression feel intentional.

## 17.4 The composition-before-wipe rule

**Observed**, stated in the home page's own comments: *"A section has to be composed before it wipes in. Its own scene progress does not start until it has landed at the top, so anything revealed on that progress is invisible for the entire wipe — what crosses the screen is a blank stage, and it reads as a big empty gap between the two sections. The wipe is the entrance."*

Consequences:

- The shelf's heading is deliberately **static** rather than revealed on scene progress.
- Any layer whose range starts at 0 with `opacity: [0, 1]` will be invisible during its own arrival.

**Inferred.** **The wipe is the entrance.** Do not also animate content in at the start of a scene, or the visitor watches an empty rectangle slide up. Content that must be visible during the arrival has to be static or already resolved.

## 17.5 What each scene must provide

**Observed** three invariants for a stacked scene:

1. `length >= 2` (2.5 in practice).
2. An **opaque background** on the stage — it paints over a live section, and at equal z-index later siblings win.
3. A `relative` wrapper with a z-index, and the background on the *inner* stage rather than the wrapper — the wrapper holds the layout slot while the inner element translates, so a background out there would sit still while the content slid over it.

## 17.6 What transitions are used

**Observed** across the whole site:

| Transition | Mechanism | Where |
|---|---|---|
| Stage-height wipe | `Curtain` over an overlapped section | Every home section join; the catalogue's two joins |
| Tonal change | The incoming stage's own background | paper → near-black → image → paper → light → green |
| Departure drift | Counter-directional `y` on the outgoing layers | Hero only |
| Image band as a join | A full-bleed scene between two content scenes | Home, between the quote and the shelf |
| Plain flow | `border-t` + `py-24`, or a tonal band | Product detail page only |

**Inferred.** The image band deserves a callout as a transition device: a full-bleed photograph with one word across it, sitting between two type-heavy scenes, functions as a **palate cleanser**. It is unnumbered in the section sequence precisely because it is punctuation rather than content.

## 17.7 Background transitions

**Observed.** Backgrounds do not cross-fade. Each stage is opaque and the new one is simply revealed by the wipe — so the tonal change happens *as the wipe crosses the screen*, edge-wise, in 0.8 of a viewport height.

**Inferred.** This is better than a cross-fade for two reasons: it is free (no extra element, no opacity animation on a full-screen surface), and it reads as a *page turn* rather than a dissolve — which matches the editorial register.

## 17.8 Making transitions feel continuous rather than blocky

**Inferred checklist**, all derived from the implementation:

1. **Overlap sections; never butt them.** The join should be a cover, not a boundary.
2. **Hold the incoming section until the outgoing composition is finished.**
3. **Ease the release.** No velocity jumps.
4. **Let the incoming stage's background be the tonal change.** No fades.
5. **Don't animate content in during a wipe.** The wipe is the entrance.
6. **Make sure the outgoing scene actually finished.** Normalize staggers against the hold deadline.
7. **Give the outgoing scene a drift, not a fade** — if it fades, scrolling back up reveals a blank stage.
8. **Turn the handover reservation off on the last scene**, or the page appears to end early.
9. **Never `border-t` between two scenes.** A rule announces a boundary, which is the opposite of what a handover is for.

## 17.9 The reduced-motion transition

**Observed.** Under `prefers-reduced-motion`, `Curtain` renders as a plain `<div>` — no measurement, no transform. `Scene` still renders (the sticky stage is harmless), but every `SceneLayer` inside renders as static, fully-visible markup. The catalogue additionally swaps its pinned index for a normal-flow section with a sticky filter bar.

**Inferred.** The transition system degrades to **plain stacked sections**, which is exactly right: the sections still overlap in the DOM but nothing translates, so the page reads as a conventional long-scroll layout with all content present. **Nothing is lost except the motion.**

---

# 18. Interaction Design

Every interaction below is documented as: **Trigger → Visual response → Motion → Duration → Easing.** All values are observed.

## 18.1 Index row (the richest interaction on the site)

```text
Trigger:   pointer enter / keyboard focus on the row link
Response:  (a) the title slides right and turns green
           (b) an arrow glyph fades in and slides to its resting position
           (c) a 1px rule wipes across the full row width
           (d) a cursor-tracked image preview appears and follows the pointer
Motion:    (a) translate-x-4 (16px) + color → primary-container
           (b) opacity 0→1, translate-x -2 → 0 (8px)
           (c) scaleX 0 → 1, origin-left
           (d) opacity 0→1, scale 0.94→1, rotate -4° → -2°, position springed
Duration:  (a) 500ms   (b) 500ms   (c) 700ms   (d) 400ms + spring
Easing:    (a)(b)(c) cubic-bezier(0.4, 0, 0.2, 1)
           (d) cubic-bezier(0.4, 0, 0.2, 1) for the plate;
               spring {220, 28, 0.5} for the position
```

**Observed detail.** The rule (c) is *slower* than the title (a) — 700 vs 500ms — so the underline is still drawing after the title has settled. And the preview plate teleports its spring to the pointer on first move (`px.jump(nx)`), because otherwise the first hover flies the plate in from the section's top-left corner.

**Inferred.** Four simultaneous responses at three different durations is what makes a hover feel designed rather than switched. The staggering is not random: **large elements slower, small elements faster, the decorative rule slowest.**

## 18.2 Image card hover

```text
Trigger:   pointer enter on the card link (group)
Response:  image scales inside its own crop; title turns green;
           arrow glyph fades in and nudges diagonally
Motion:    scale-[1.04] · color → primary-container ·
           opacity 0→1 with translate-x-1 -translate-y-1
Duration:  700ms (image) · default ~150ms (color) · 500ms (arrow)
Easing:    cubic-bezier(0.4, 0, 0.2, 1)
Frame:     overflow-hidden, so the image grows into its crop
```

## 18.3 Diagonal arrow nudge (the site's universal outbound signal)

```text
Trigger:   pointer enter on any link containing an ArrowUpRight
Response:  the arrow moves up and to the right, toward its own direction
Motion:    translate-x-1 (4px) + -translate-y-1 (4px)
Duration:  500ms
Easing:    cubic-bezier(0.4, 0, 0.2, 1)
Icon:      lucide, strokeWidth 1.5 (or 1 at 24px+), 14–40px
```

**Observed.** Used on: work slides, the terminal shelf slide, catalogue cards, the lead card, both CTA links, the empty-state custom-order link. The back link inverts it: `ArrowLeft` with `-translate-x-1` only.

**Inferred.** **One gesture, used everywhere, meaning "this goes somewhere else."** A 4px move at 500ms is deliberately slow for its size — a fast 4px move is a twitch; a slow one is a lean.

## 18.4 Underline wipe (two variants)

**Variant A — draw in (the default):**

```text
Trigger:   pointer enter
Response:  a 1px rule draws left-to-right beneath the text
Motion:    scaleX 0 → 1, origin-left
Duration:  700ms
Easing:    cubic-bezier(0.4, 0, 0.2, 1)
Markup:    absolute -bottom-2 left-0 h-px w-full bg-current
```

**Variant B — wipe out (used once, on the hero's secondary link):**

```text
Trigger:   pointer enter
Response:  an existing rule retracts to the left
Motion:    scaleX 1 → 0, origin-right → origin-left on hover
Duration:  500ms
Markup:    absolute -bottom-1.5 left-0 h-px w-full origin-right bg-current
```

**Inferred.** Variant B is a nice inversion: the link is underlined at rest and the underline *leaves* on hover. Using it exactly once, on a secondary link next to a primary button, distinguishes the two without adding a new visual style.

## 18.5 Buttons

```text
PRIMARY
Trigger:   pointer enter → press
Response:  background lightens → the button shrinks slightly
Motion:    bg-primary → bg-primary-container ; active:scale-[0.98]
Duration:  default transition-colors (~150ms)
Easing:    cubic-bezier(0.4, 0, 0.2, 1)

UTILITY (pagination)
Response:  border-outline-variant → border-outline ;
           background → surface-container-low
Disabled:  pointer-events-none, opacity-35

FOCUS (all buttons via the UI primitive)
Response:  focus-visible:ring-2 ring-ring ring-offset-2 ring-offset-surface
```

**Inferred.** There is no hover *lift* and no shadow on press — the feedback is a tonal shift plus a 2% scale-down. `active:scale-[0.98]` appears on every primary action and is the system's entire tactile vocabulary. A downward press is honest; an upward lift is the shadow-based idiom this system rejects.

## 18.6 Inputs

```text
Trigger:   focus
Response:  the border thickens and turns green — with no layout shift
Motion:    border 1px → 2px, border-outline-variant → border-primary-container
           padding compensates: px-3 → px-[11px]; pl-9 → focus-visible:pl-[35px]
Duration:  transition-colors
Invalid:   aria-invalid:border-error
Disabled:  opacity-60, cursor-not-allowed
Rest:      bg-surface-container-low (one tonal step, not white)
```

**Inferred.** Thickening a border on focus rather than adding a ring or a glow is entirely consistent with the depth-is-structural rule — and compensating the padding by exactly 1px is the detail that makes it usable. **A focus state that reflows text is worse than no focus state.**

## 18.7 Filters

```text
Trigger:   click
Response:  the option becomes green with a 1px rule beneath it;
           the URL updates; the count re-announces
Motion:    border-transparent → border-primary, text → text-primary
Duration:  transition-colors
State:     aria-pressed on every option
Hover:     text-on-surface-variant → text-on-surface
```

**Observed.** Category selection is written to the URL (`router.replace('/products?category=slug', { scroll: false })`), so a filtered view is linkable and survives the back button. Clicking the active category clears it. `scroll: false` prevents the route change from jumping the page.

**Inferred.** **A filtered view is a place, so it should have an address.** This is a UX decision that reads as quality, and `scroll: false` is the detail that keeps it from fighting a scroll-driven layout.

## 18.8 Search

```text
Trigger:   keystroke
Response:  results update after a pause
Motion:    400ms debounce on the text field only — price bands are
           discrete clicks and fire immediately
Feedback:  the count line switches to "Counting", then the result,
           inside aria-live="polite"
```

**Inferred.** Debouncing only the keystroke input, and *not* discrete controls, is the correct granularity — a 400ms wait after a click is pure latency. Announcing the result count via `aria-live` means a screen-reader user hears the outcome of a filter change rather than silence.

## 18.9 Scroll indicators

```text
Hero:        "↓ Scroll" — static text in the colophon
Shelf:       1px rule, bg-primary fill, scaleX = scene progress, origin-left
Pinned index: "Row 3 / 7" + segmented bars
             active w-8 bg-primary / inactive w-4 bg-outline-variant, 500ms
Image rail:  "Swipe · 03 views" — mono caption below the rail
Rails:       the next slide peeking past the edge
```

**Inferred.** Every place the normal scroll affordance is altered gets an explicit replacement cue. Four different mechanics, four different cues — none of them a generic "scroll down" chevron animation.

## 18.10 Back to top

```text
Trigger:   window.scrollY > 600
Response:  a 40×40px green button appears bottom-right
Motion:    opacity 0→1, y 8→0 (enter); reversed on exit
Duration:  200ms
Easing:    cubic-bezier(0.4, 0, 0.2, 1)
Click:     Lenis scrollTo(0, { duration: 1.4 }) — or native smooth as a fallback
Style:     rounded-sm, shadow-sm  ← the ONLY shadow on the site
Reduced:   initial/exit set to false/undefined, so it simply appears
```

**Inferred.** The 1.4s scroll-to-top is deliberately long — it re-plays the page in reverse rather than teleporting, which is coherent with a scrubbed design. And it is the one element allowed a shadow *because it genuinely floats off the structural grid*; the exception is scoped by a stated reason rather than by taste.

## 18.11 Keyboard interaction

**Observed.**

- Every hover state has a `focus` equivalent where it conveys information (index rows use `onFocus` alongside `onMouseEnter` to drive the preview).
- `focus-visible:ring-2` on UI primitives, with `ring-offset-surface`.
- `visibility: hidden` on any layer whose opacity is below 0.02, so un-revealed content is not tabbable.
- The shelf maps a focused off-stage slide's `offsetLeft` back onto page scroll and drives Lenis there, because a transformed row cannot be scrolled into view by the browser.
- Anchor links go through Lenis with `anchors: { offset: -80 }` so a target does not land under the sticky navbar.

## 18.12 Micro-interaction: the ticker

```text
Trigger:   none — continuous
Motion:    two identical tracks each translateX(0) → translateX(-100%)
Duration:  42s
Easing:    linear infinite
Reduced:   motion-reduce:animate-none
A11y:      the duplicate track is aria-hidden
```

**Inferred.** The two-identical-tracks technique (each translating -100% of *its own* width, in lockstep) is why the seam is never visible. 42s is slow enough to read as ambient rather than as a marquee — a fast ticker is a 1998 idiom; a very slow one is atmosphere.

---

# 19. Micro-Interaction Philosophy

## 19.1 The principles

**Inferred**, each with observed evidence:

**1. Nothing that can be interacted with is completely static at rest.**
Every link has at least a color transition; most have two or three simultaneous responses.

**2. Responses are compound, not singular.**
The index row fires four responses at three durations. A single-property hover reads as a default; three coordinated properties read as designed.

**3. Duration is proportional to the size of the thing moving.**
Image scale 700ms · underline draw 700ms · title shift 500ms · arrow nudge 500ms · color ~150ms · FAB entrance 200ms.

**4. Motion direction reinforces meaning.**
`ArrowUpRight` nudges up-and-right (leaving). `ArrowLeft` nudges left (returning). The row title shifts right, in the direction the arrow points. The button presses *down* (`scale-[0.98]`).

**5. Interactions never move layout.**
Padding compensation on input focus. Arrows reserve their space and animate opacity + a small translate rather than appearing from nothing. Cards scale their *image inside a fixed frame*, never the card.

**6. Small details reward exploration but never gate it.**
The cursor preview is desktop-only and `aria-hidden` — it is a reward for having a pointer, not information. The marquee is decorative. The row readout is helpful but the pager works without it.

**7. Every hover has a focus equivalent where it carries information.**

**8. The accent color is the state signal.**
Hover and active states resolve to `primary-container` or `primary`. No hover state introduces a color that is not already in the palette.

## 19.2 What is deliberately absent

**Observed.** No custom cursor. No magnetic buttons. No cursor-follow blob or spotlight. No hover sound. No tilt/3D card effects. No `hover:-translate-y` lift on cards. No skeleton shimmer sweep (a plain `animate-pulse`, disabled under reduced motion). No page-transition overlay. No scroll-progress bar at the top of the window. No parallax on the mouse position (only on scroll — with one exception, the category preview, which is a preview rather than an effect).

**Inferred.** The absence list is as characteristic as the presence list. Each of those is a common "award-site" flourish, and each one competes with the scroll choreography for the visitor's attention. **The scroll is the interaction; pointer effects are limited to one per page at most.**

## 19.3 Reward hierarchy

```text
Always visible          →  the composition, the type, the images
On scroll               →  the whole motion system (the primary reward)
On hover (pointer only) →  card scale, row shift, underline, preview plate
On focus                →  the same, minus the decorative preview
On click                →  a 2% press, then navigation
Never                   →  anything required to understand the page
```

---

# 20. Navigation Design

## 20.1 Structure

**Observed.** Minimal to the point of being a statement:

```tsx
<header className="sticky top-0 z-50 h-[var(--nav-h)] w-full
                   border-b border-outline-variant bg-surface/90 backdrop-blur-sm">
  <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6">
    <Link href="/" className="font-serif text-lg tracking-[-0.01em]">Barely Fairy</Link>
    <nav className="flex items-center gap-6">
      <span className="hidden font-mono text-[11px] … sm:inline">Handmade / PH</span>
      <Link href="/products" className="font-mono text-[11px] …">Catalog</Link>
    </nav>
  </div>
</header>
```

**Total:** one wordmark, one contextual label, one link. There is no menu, no hamburger, no overlay, no dropdown.

**Inferred.** A two-item navigation is only possible because the *page* does the navigating — the shelf ends in a "see everything" slide, category rows link to filtered views, the closing band links out, and the detail page offers related items and a route back. **When the content is a navigable path, the chrome doesn't need to be a map.** This is a strong, transferable decision for a portfolio: `[name] … [work]` and let the page carry the rest.

## 20.2 Position and dimensions

```text
Position:   sticky top-0, z-50
Height:     var(--nav-h) = 3.75rem = 60px
Container:  max-w-5xl (narrower than the max-w-7xl scene columns)
Gutter:     px-6
Background: bg-surface/90 + backdrop-blur-sm
Border:     border-b border-outline-variant
```

**Observed.** `--nav-h` is declared once in `:root` and is the single source of truth: the navbar sets its height from it, every stage subtracts it (`h-[calc(100svh - var(--nav-h))]`), every sticky element offsets by it (`top-[var(--nav-h)]`), and the product page's sticky panel adds to it (`top-[calc(var(--nav-h) + 3rem)]`).

**Inferred.** In a scene-based design, **the navbar height is a layout constant that everything else depends on.** It must be a variable, not a repeated number. A hardcoded `top-16` somewhere will silently break stage heights.

## 20.3 Typography

```text
Wordmark:  font-serif text-lg (18px) tracking-[-0.01em] text-on-surface
Links:     font-mono text-[11px] tracking-[0.05em] uppercase text-on-surface
Context:   font-mono text-[11px] … text-on-surface-variant, hidden below sm
```

**Inferred.** The wordmark in display serif and the links in mono is a miniature of the whole type system — the navbar states the three-voice grammar in 60px of height. **Never set a wordmark in the same face as the nav links**; the contrast is what makes the bar read as designed.

## 20.4 Scroll behavior

**Observed.** The navbar is `sticky` and **never changes** — it does not hide on scroll down, does not shrink, does not gain a shadow, does not swap background. `bg-surface/90` + `backdrop-blur-sm` is constant.

**Inferred.** This is deliberate and correct for this system: the page beneath it is in constant, elaborate motion, so **the navbar's job is to be the one fixed reference.** A navbar that also animates competes with the content and removes the anchor. (It is also the reason `body { overflow-x: clip }` rather than `hidden` — `hidden` would create a scroll container and break the stickiness.)

## 20.5 Hover and active states

```text
Nav link hover:   text-on-surface → text-primary-container (transition-colors)
Wordmark:         no hover state
Context label:    not a link
Active page:      not indicated  ← observed absence
```

**Inferred.** With two destinations, an active indicator is arguably unnecessary — but on a portfolio with 4–6 nav items it would be needed, and the system already has the vocabulary for it: **the filter pattern** (green text plus a 1px underline, `aria-pressed`/`aria-current`). Reuse that rather than inventing a nav-specific style.

## 20.6 Mobile behavior

**Observed.** Identical, minus one element: the contextual label is `hidden … sm:inline`. There is no hamburger and no mobile menu — with two items there is nothing to collapse.

**Inferred.** **A hamburger is a symptom of too many top-level destinations.** If the design can get to two or three, the mobile nav problem disappears entirely — which also removes an overlay, a focus trap, a body-scroll lock, and an open/close animation, none of which this system has to own.

## 20.7 In-page navigation

**Observed.**

- Anchors: `href="#work"` / `href="#make"`, with `scroll-mt-20` on the targets and Lenis handling the scroll at `anchors: { offset: -80 }`.
- The shelf's terminal slide links to the full catalogue.
- Index rows link to pre-filtered catalogue views.
- The detail page offers a back link, a related rail, and a "keep browsing" link.
- Back-to-top FAB above 600px of scroll.

**Inferred.** **Every terminal position in the page offers at least one forward path.** The empty state offers a custom-order link; the error state offers a reload and a direct contact; the last catalogue page ends in a green band with a CTA rather than in a disabled "Next" button. That last one is called out in the code as the reason the closing band exists — *"it ended on pagination, so the last thing a visitor who found nothing saw was a disabled Next button."*

## 20.8 Navigation philosophy

**Inferred.**

1. **The chrome is a wordmark and a destination. The page is the navigation.**
2. **The navbar is the one thing that never moves.**
3. **Its height is a global constant every stage depends on.**
4. **It states the type system in miniature** — serif mark, mono links.
5. **No dead ends.** Every terminal state has an exit.
6. **No hamburger, because there is nothing to hide.**

---

# 21. Responsive Design Philosophy

## 21.1 The position

> **Same design language, same motion choreography, adapted responsively.**

**Observed.** This is enforced in code rather than in convention: the motion primitives contain the mobile adaptation internally (`MOBILE_SCALE = 0.55`), and the code carries an explicit instruction — *"Don't add responsive variants at the call site."* Every scene's `range` values, layer order, direction, and stagger are identical on a phone and a desktop. Only pixel distances change, and they change inside the primitive.

**Inferred.** This is the correct architecture for the philosophy: if mobile adaptation lives at the call site, it will drift, and the choreography will diverge between breakpoints. **Put the responsive damping in the motion primitive, and the choreography cannot diverge.**

## 21.2 What remains consistent

**Observed.** Across every breakpoint:

- The palette, all of it.
- The three-voice type system, and every `clamp()`'s shape.
- `px-6` page gutter.
- `py-24` section rhythm.
- Every `Scene` `length` (the pinned timeline is identical).
- Every `SceneLayer` `range` — arrival order and timing.
- Layer direction and counter-directional relationships.
- Scale, rotate, and opacity values (viewport-independent by design).
- The 4px radius cap, 1px borders, no shadows.
- Left alignment, baseline alignment.
- Section numbering, mono metadata, tickers, colophons.
- All progress readouts.

## 21.3 What scales

**Observed.**

```text
Display type      via clamp() — 52→192px hero, 44→128px masthead, 48→160px CTA
Decorative type   vw units, so it scales inherently (one exception: 30vw → md:16vw)
Body type         16px, → md:text-lg (18px) in the hero only
Internal gaps     grid 24→40px, rows 32→56px, captions 24→32px, rails 16→32px
Icon sizes        14→16px small, 24→40px large (h-6 md:h-8, h-7 md:h-10)
Motion distances  × 0.55 below md
Slide widths      78vw → 42vw; 72vw → 38vw → 22vw; 86vw (mobile only)
```

## 21.4 What moves or gets repositioned

**Observed.** Only where a layout is genuinely impossible, and always as a *reordering* rather than a collapse:

| Element | Below `md` | From `md` |
|---|---|---|
| Hero image column | not rendered (`hidden md:block`) | absolute right, `w-[36%]`, full height |
| Hero content | full width | `md:pr-[44%]`, copy `md:ml-[10vw]` |
| Product detail | reordered: price → image rail → details | `grid-cols-12`, images 7 / sticky spec 5 |
| Product gallery | swipe rail, `86vw` slides | stacked plates, alternating crops |
| Catalogue grid | 2 columns | 3 columns |
| Hero ticker | hidden | `lg:flex` |
| Colophon border | `border-t pt-4` | `lg:border-t-0 lg:pt-0` |
| Filter bar | stacked column | `lg:flex-row`, search `lg:w-56` |
| Spec strip "Price" | hidden (the serif price is adjacent) | shown |
| Nav context label | hidden | `sm:inline` |

**Inferred.** Two patterns worth extracting.

**(a) Reorder, don't collapse.** The product page is explicit about why: collapsing the desktop grid put the entire image stack between the title and the price. So mobile gets a *different order* — price directly under the masthead, then the rail, then the details. **A collapsed grid is not automatically a good mobile layout; ask what the mobile reading order should be.**

**(b) Suppress duplicates that only made sense in two columns.** The spec strip's "Price" row is hidden on mobile because the serif price is the very next thing on the page, and stating it twice a few lines apart reads as a mistake.

## 21.5 How typography scales

**Observed.** Entirely through `clamp(min, fluid, max)`, so there is **no breakpoint-based type switching** for display sizes. Two refinements:

- The hero clamps against *both* axes: `min(13vw, 16svh)`, so a short landscape window doesn't overflow.
- The hero has a genuine `md:` override (`clamp(3rem, min(10.5vw, 15svh), 9rem)`) — smaller at desktop than the mobile rule would give, because at desktop it shares the stage with the image column.

**Inferred.** `clamp()` handles ~95% of responsive type. Add a `md:` override only when the *composition* changes (a column appears), not to fix a size.

## 21.6 How spacing changes

Covered in §8.8. The one-line statement: **the frame is constant, the internal gaps relax by 1.3–1.8× at `md`.**

## 21.7 How images adapt

**Observed.**

```text
Aspect:      4/5 everywhere; the lead card switches to md:aspect-[16/11]
Sizes attr:  explicit per context —
             "40vw" hero · "100vw" band · "(max-width: 768px) 78vw, 42vw" shelf ·
             "(max-width: 768px) 50vw, 33vw" card · "58vw" gallery · "86vw" rail ·
             "(max-width: 640px) 72vw, (max-width: 768px) 38vw, 22vw" related
Layout:      stacked plates (desktop) ↔ swipe rail (mobile)
Parallax:    same shift value, damped ×0.55
Priority:    only the hero image and the first gallery plate
```

**Inferred.** Every `<Image>` carries a hand-written `sizes` matching its actual rendered width at each breakpoint. That is unglamorous and is the difference between a fast site and a slow one — a wrong `sizes` on a full-bleed image downloads several times more bytes than needed.

## 21.8 How parallax intensity adapts

Covered fully in §22. Summary: **all pixel distances ×0.55 below 768px; nothing else changes.**

## 21.9 How the same animation concepts are preserved

**Observed.** The clearest evidence is the side-scroll shelf. It once degraded to a native swipe carousel below `md`, on the reasoning that turning vertical scroll sideways fights the gesture a phone already has. That was **reversed deliberately**: phones now get the same scrubbed pinned shelf as desktop. The native carousel survives only under `prefers-reduced-motion` — because that setting is specifically about not taking the scroller over.

**Inferred.** The distinction is precise and worth stating as a rule:

> **Small screen is not a reason to remove motion. Stated user preference is.**

`prefers-reduced-motion` is the switch for reducing motion. A breakpoint is a switch for *sizing* motion.

## 21.10 Responsive philosophy, condensed

1. Same choreography at every width; only distances scale.
2. The damping lives in the primitives, never at the call site.
3. `clamp()` for type; breakpoints only when the composition changes.
4. The frame (gutter, section rhythm) never changes.
5. Reorder for mobile; don't just collapse.
6. Suppress information that was only non-redundant in two columns.
7. Hand-write `sizes` for every image.
8. A breakpoint sizes motion; only a user preference removes it.

---

# 22. Mobile Motion System

## 22.1 The mechanism

**Observed.**

```js
/** Phones keep every movement, at a little over half the travel. */
const MOBILE_SCALE = 0.55;

// Inside every primitive:
const desktop = useDesktop();            // matchMedia("(min-width: 768px)")
const f = desktop ? 1 : MOBILE_SCALE;

useTransform(p, [0, 1], [y[0] * f, y[1] * f])
```

`useDesktop()` starts `false`, so SSR and phones agree on the calmer value and there is no hydration jump.

## 22.2 The concept

```text
Desktop motion concept
        ↓
Same mobile motion concept          ← identical layers, order, ranges, directions
        ↓
Responsive movement distance        ← × 0.55 on px transforms only
```

## 22.3 Concrete before/after

**Observed** values, with the mobile equivalents computed at ×0.55:

| Element | Desktop | Mobile |
|---|---|---|
| Hero image departure | `y −70px` | `y −38.5px` |
| Hero headline departure | `y +120px` | `y +66px` |
| Hero copy departure | `y +70px` | `y +38.5px` |
| Hero colophon departure | `y −16px` | `y −8.8px` |
| CTA heading reveal | `y 190 → 0` | `y 104.5 → 0` |
| Categories heading reveal | `y 140 → 0` | `y 77 → 0` |
| Quote line reveal | `y 90 → 0` | `y 49.5 → 0` |
| Index row reveal | `y 64 → 0` | `y 35.2 → 0` |
| Grid card reveal (`ScrubIn`) | `y 48 → 0` | `y 26.4 → 0` |
| Process step 3 | `y 130 → 0` | `y 71.5 → 0` |
| Decorative drift (quote) | `x 260 → −260` | `x 143 → −143` |
| Decorative drift (categories) | `x 240 → −240` | `x 132 → −132` |
| `Parallax` default | `±60px` | `±33px` |
| `Drift` default | `±120px` | `±66px` |
| `ParallaxImage` shift 5 | `±5%` | `±2.75%` |

## 22.4 What is NOT damped, and why

**Observed.** `scale`, `rotate`, and `opacity` pass through unmodified, with the stated reason: *"Scale/rotate/opacity are viewport-independent and are not damped, so the motion reads identically, just sized to the screen."*

**Inferred.** This is exactly right and easy to get wrong. A 1.08× zoom is 8% of whatever the element is — it is already proportional. Damping it would make mobile images move *less than proportionally*, and the parallax would read as flat rather than as scaled. **Damp absolute units; leave relative units alone.**

Also not damped: percentage-based translations (`ScrubLine`'s `115% → 0%`) — already relative to the element's own box.

## 22.5 What else changes on mobile

**Observed.**

| | Below `md` | From `md` |
|---|---|---|
| Grid columns in the pinned index | 2 | 3 |
| Shelf slide width | `78vw` | `42vw` |
| Cursor-tracked preview | **not rendered** (`desktop && !shouldReduceMotion`) | rendered |
| Hero image + its parallax | not rendered | rendered |
| Staggered column tops | not applied (`md:mt-*`) | applied |
| Measured scene lengths | recomputed for the narrower viewport | — |

**Inferred.** The only motion *removed* on mobile is the cursor preview — and it is removed because **a phone has no cursor**, not because phones can't handle it. That is the correct reason to drop an effect. Everything else scales.

## 22.6 Why 0.55 and not 0.5 or 1.0

**Inferred.** The value is a judgement, and the reasoning is recoverable from the constraint: mobile viewports are roughly half the height of desktop ones, so an undamped 190px reveal would occupy a much larger fraction of the screen and read as violent. But damping to a strict proportion (~0.5) makes small moves (a 16px colophon drift → 8px) disappear entirely. `0.55` keeps the smallest moves perceptible while pulling the largest ones into proportion. **Slightly more than proportional, so that the quietest layers survive.**

## 22.7 Mobile-specific motion additions

**Observed.** Native scroll-snap rails on mobile — the product gallery (`86vw`, `snap-start`) and the related-items rail. These use momentum scrolling and CSS snap rather than any JS motion.

**Inferred.** Where a phone's own gesture vocabulary already does the job well, use it. Swipe-with-snap on an image gallery is better than any scripted alternative, and it costs nothing. Two supporting details, both observed: `scroll-px-6` so the first slide lands on the gutter line, and slides under 100vw so the next one peeks.

## 22.8 Mobile performance considerations

**Observed.**

- `syncTouch: false` on Lenis — *"Native inertia on touch already feels right; smoothing it fights the OS."*
- `touchMultiplier: 1.6`.
- Image grading (`saturate`/`contrast`) omitted on the transformed shelf row.
- `will-change-transform` on the two large transformed containers only (the shelf row, the pinned rows strip).
- All transforms are `transform`/`opacity` — compositor-only, never layout properties.
- `svh` units throughout, so a mobile toolbar appearing does not resize the stage.

**Inferred.** **Do not smooth touch scrolling.** Momentum scrolling on iOS and Android is already tuned by the OS, and overriding it is the single most common way a smooth-scroll library makes a site feel worse on a phone.

---

# 23. Responsive Breakpoints

## 23.1 The breakpoints in use

**Observed.** Tailwind's defaults, unmodified. No custom breakpoints are defined.

```text
(base)   0px      — mobile-first; all base styles are the phone layout
sm:      640px    — small-tablet / large-phone
md:      768px    — the primary layout switch, and the motion damping boundary
lg:      1024px   — secondary refinements
xl:      1280px   — declared by Tailwind, unused in this codebase
```

`useDesktop()` matches `(min-width: 768px)` — so **`md` is also the JS breakpoint**, and the CSS and JS boundaries are the same number. That matters: a layout that switches at `md` in CSS but at 1024px in JS produces a band of widths where the two disagree.

## 23.2 What changes at each breakpoint

### Base (0–639px) — the mobile layout

```text
Type:      clamp() lower bounds — hero 52px, masthead 44px, CTA 48px
Grid:      2 columns, gap-x-6 gap-y-10
Hero:      no image column; content full width
Product:   reordered — price, image rail (86vw snap), details
Gallery:   swipe rail
Motion:    all px distances × 0.55
Shelf:     78vw slides, same pinned scrub
Related:   72vw slides
Rails:     bleed via -mx-6, scroll-px-6
Nav:       wordmark + one link
Hidden:    hero ticker, nav context label, spec-strip Price,
           "Philippines" hero label, index-row counts, cursor preview
Gutter:    px-6
```

### `sm:` 640px — metadata returns

**Observed.** Purely additive small text; no layout change:

```text
Hero: "Philippines" label appears (hidden … sm:inline)
Hero: "↓ Scroll" appears
Quote: "Est. Philippines" appears in the signature
Index rows: piece counts appear (hidden … sm:inline)
Nav: "Handmade / PH" appears
Related rail: slides 72vw → 38vw
```

**Inferred.** `sm` is used exclusively to **restore metadata that was suppressed for width**. That is a good, disciplined use of the smallest breakpoint: no reflowing, just density.

### `md:` 768px — the primary switch

**Observed.** Everything structural happens here:

```text
Grid:      2 → 3 columns; gap-x-6 → gap-x-10, gap-y-10 → gap-y-14
Stagger:   md:mt-20 / md:mt-10 column offsets activate (free-scrolling layout)
Hero:      image column renders (w-[36%], absolute right, full stage height)
Hero:      content gains md:pr-[44%]; copy gains md:ml-[10vw]
Hero:      type override to clamp(3rem, min(10.5vw, 15svh), 9rem)
Hero:      stage padding pr-6 → md:pr-0 (the image goes to the edge)
Product:   grid-cols-12 (7 / 5) with a sticky spec panel
Gallery:   rail → stacked plates with alternating 5/4 and 4/5 crops
Shelf:     slides 78vw → 42vw; terminal slide → 30vw; gutter px-6 → px-[4vw];
           gap-6 → gap-[3vw]
Captions:  p-6 → p-8
Index row: py-8 → py-14; gap-6 → gap-12
Related:   38vw → 22vw; gap-4 → gap-8
Type:      card titles text-lg → text-xl; step titles 2xl → 3xl;
           CTA links 2xl → 4xl; icons h-6 → h-8, h-7 → h-10
Decor:     categories ghost type 30vw → 16vw
Motion:    damping factor 0.55 → 1
CTA rows:  flex-col → md:flex-row md:items-end md:justify-between
```

### `lg:` 1024px — refinements

**Observed.**

```text
Hero ticker:      hidden → lg:flex (the marquee needs real width to read)
Hero colophon:    border-t pt-4 → lg:border-t-0 lg:pt-0
                  (the ticker's own border-y takes over as the rule)
Filter bar:       flex-col → lg:flex-row lg:items-start lg:justify-between,
                  gap-4 → lg:gap-10
Search field:     full width → lg:w-56 lg:shrink-0
```

**Inferred.** `lg` carries only things that genuinely need ≥1024px: a horizontal marquee, and a filter bar with a side-by-side search field. **Three breakpoints do all the work; the fourth is unused.** A design that needs five breakpoints usually has a composition problem rather than a responsive one.

### `xl:` 1280px and above

**Observed.** No `xl:` utilities are used. Beyond 1280px the `max-w-7xl` container stops growing and the extra width becomes margin — while `vw`-sized decorative type and the `clamp()` upper bounds keep scaling until they cap.

**Inferred.** This produces a good large-desktop result almost for free: **content locks to a measured column, atmosphere keeps filling the viewport.** The page reads as a composition on a large canvas rather than as a stretched layout.

## 23.3 Breakpoint philosophy

**Inferred.**

1. **Mobile-first, genuinely** — base styles are the phone layout, not a desktop layout with overrides.
2. **One structural breakpoint (`md`)** — everything that changes the composition changes there.
3. **`sm` restores metadata only.** `lg` handles the two things that need real width.
4. **The JS breakpoint equals the CSS breakpoint** (768px). Never let them differ.
5. **`clamp()` absorbs everything in between**, so there are no awkward mid-range widths to patch.
6. **Above the largest container, atmosphere scales and content doesn't.**

---

# 24. Component Design Language

Each component below is stated as **visual rules** first, then the observed implementation. The rules are what transfer; the classes are evidence.

## 24.1 Section header

**Rules.**
1. A mono eyebrow, numbered, above the heading — never inline with it.
2. A two-line display heading; the second line indented and italic.
3. Each line lives in its own overflow mask so it can be revealed.
4. Optional lead paragraph, `max-w-xs`/`max-w-md`, placed *beside* the heading (bottom-aligned) rather than beneath it.
5. No rule, no box, no icon.

**Observed.**

```tsx
<p className="mb-6 font-mono text-[11px] tracking-[0.05em] text-on-surface-variant uppercase">
  (04) — What I make
</p>
<h2 className="font-serif text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] tracking-[-0.03em]">
  <span className="block overflow-hidden pb-[0.14em]">
    <SceneLayer as="span" range={[0.03, 0.15]} y={[140, 0]} className="block">Three kinds</SceneLayer>
  </span>
  <span className="block overflow-hidden pb-[0.14em]">
    <SceneLayer as="span" range={[0.06, 0.18]} y={[140, 0]} className="block italic">of thing</SceneLayer>
  </span>
</h2>
```

Eyebrow spacing: `mb-6` (24px) or `mb-8` (32px). Heading → content: `mb-16`/`mb-20`.

## 24.2 Index row (the strongest component in the system)

**Rules.**
1. It is a **row, not a card** — full width, separated by a single `border-b`.
2. Four unequal columns: fixed number / flexing title / auto metadata / fixed arrow.
3. Baseline-aligned across a 68px title and 11px metadata.
4. The title is display serif at near-heading scale.
5. Hover: title slides right and colors; arrow appears; a rule wipes across.
6. No background, no border box, no radius, no shadow.

**Observed.**

```tsx
<ul className="border-t border-outline-variant">
  <li className="border-b border-outline-variant">
    <Link className="group/row relative flex items-baseline gap-6 overflow-hidden py-8 md:gap-12 md:py-14">
      <span className="w-8 shrink-0 font-mono text-[11px] … tabular-nums">01</span>
      <h3 className="flex-1 font-serif text-[clamp(1.75rem,5.5vw,4.25rem)] leading-none
                     tracking-[-0.02em] transition-[transform,color] duration-500
                     group-hover/row:translate-x-4 group-hover/row:text-primary-container">…</h3>
      <span className="hidden font-mono text-[11px] … sm:inline">7 pieces</span>
      <ArrowRight className="… -translate-x-2 opacity-0 duration-500
                             group-hover/row:translate-x-0 group-hover/row:opacity-100" />
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0
                       bg-primary-container duration-700 group-hover/row:scale-x-100" />
    </Link>
  </li>
</ul>
```

**Inferred.** This component is the direct answer to "how do I list things without a card grid," and it is the single most valuable pattern to port to a portfolio — as a project index, a writing archive, or a capability list. It is denser than a card grid, more legible, and impossible to mistake for a template.

## 24.3 Media card (borderless)

**Rules.**
1. Image plate first, `4/5`, `rounded-sm`, tonal placeholder behind it.
2. Metadata row beneath: index number / title + price / arrow.
3. Title in display serif, `line-clamp-2`, never truncated.
4. Price in mono, `tabular-nums`.
5. **No border, no background, no shadow, no padding** — the image and the type do the work.
6. Hover: image scales inside its frame; title colors; arrow appears.

**Observed.**

```tsx
<Link className="group flex w-full flex-col">
  <ParallaxImage shift={5} className="aspect-[4/5] w-full rounded-sm" />
  <div className="flex items-start gap-3 pt-4">
    <span className="shrink-0 pt-1 font-mono text-[11px] tabular-nums">03</span>
    <div className="min-w-0 flex-1">
      <h3 className="line-clamp-2 font-serif text-lg leading-[1.15] tracking-[-0.01em]
                     transition-colors group-hover:text-primary-container md:text-xl">…</h3>
      <p className="mt-1.5 font-mono text-xs tabular-nums">₱480</p>
    </div>
    <ArrowUpRight className="… opacity-0 group-hover:opacity-100" />
  </div>
</Link>
```

**Inferred.** The borderless card is a defining choice. A bordered or shadowed card announces "component"; a borderless one lets the image be the object. **The `pt-1` on the number is what baseline-aligns it with the first line of a serif title** — a one-line detail that separates a considered card from a default one.

## 24.4 Overlay card (the lead / featured variant)

**Rules.**
1. Spans two grid cells; wider crop (`16/11` on desktop).
2. Title set *over* the image, bottom-left, in display serif.
3. A bottom scrim guarantees contrast; text uses `text-inverse-on-surface`.
4. A mono line above the title states the index and a role label ("The lead piece").
5. Same hover vocabulary as the plain card.

**Inferred.** One overlay card at the top of a grid gives the page a first beat instead of starting mid-scan. **Exactly one per grid** — two is a layout, one is an accent.

## 24.5 Shelf slide

**Rules.**
1. Fixed `vw` width so a sliver of the next slide always shows.
2. Mono index + category *above* the image, outside the frame.
3. Image fills the remaining stage height on a pinned stage (`min-h-0 flex-1`), or uses `aspect-[4/5]` in a flowing rail.
4. Title, price and an action label inside the image, over a scrim.
5. Terminal slide: no image, a `border-l`, and a large serif invitation.

**Inferred.** The **terminal slide** is the transferable idea — ending a horizontal rail with a "see everything" panel gives the row a conclusion instead of a cut-off, and it converts a browsing gesture into a navigation.

## 24.6 Metadata pair list (colophon / spec strip)

**Rules.**
1. A real `<dl>` of term/value pairs.
2. All mono, 11px, uppercase; terms at 70% opacity, values at full.
3. Laid out as a wrapping baseline-aligned flex row, `gap-x-8 gap-y-2`.
4. Sits under a single `border-t` with `pt-4`/`pt-5`.
5. Values are `tabular-nums` where numeric.

**Observed.**

```tsx
<dl className="flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-outline-variant
               pt-4 font-mono text-[11px] tracking-[0.05em] uppercase">
  <div className="flex items-baseline gap-2">
    <dt className="text-on-surface-variant/70">Method</dt>
    <dd className="text-on-surface">Hand crochet</dd>
  </div>
  …
</dl>
```

**Inferred.** This is the cheapest and most effective "designed" component in the system. On a portfolio it becomes `Role / Stack / Year / Team` on a case study, or `Location / Focus / Availability / Contact` in a hero. Four pairs, one rule, mono — instant editorial credibility.

## 24.7 Filter / toggle set

**Rules.**
1. Text options, not chips. No border box, no background, no radius.
2. A mono legend on the left (`Kind`, `Price`) at 70% opacity, fixed width.
3. The active option is the only colored thing: green text + a 1px `border-b`.
4. Inactive options carry `border-transparent`, so selecting one causes **no layout shift**.
5. `aria-pressed` on every option — color is never the sole differentiator.
6. A `Clear` link appears only when something is active, pushed right with `ml-auto`.

**Observed.**

```tsx
cn("cursor-pointer border-b pb-1 font-mono text-[11px] tracking-[0.05em] uppercase transition-colors",
   active ? "border-primary text-primary"
          : "border-transparent text-on-surface-variant hover:text-on-surface")
```

**Inferred.** The `border-transparent` placeholder is the whole trick — it reserves the underline's space so activation doesn't reflow the row. **Any state that adds a border must reserve it when inactive.**

Also: named bands rather than numeric inputs (`Under ₱300`, `₱300 — 600`, `Over ₱600`) — a browsing interface should offer choices, not demand a query. On a portfolio this maps to `All / Web / Tooling / Writing` rather than a search box.

## 24.8 Buttons

Four registers, distinguished by typeface (see §5.2):

```text
PRIMARY   bg-primary text-on-primary · px-6 py-3 · text-sm font-medium sans
          · rounded-sm · hover:bg-primary-container · active:scale-[0.98]
UTILITY   1px border-outline-variant · px-5 py-2.5 · mono 11px uppercase
          · hover:border-outline hover:bg-surface-container-low
          · disabled:opacity-35 disabled:pointer-events-none
TEXT      mono 11px uppercase + an animated 1px rule; no box
DISPLAY   font-serif text-2xl md:text-4xl + an animated 1px rule; no box
```

**Rules.** Rectangular with a 4px radius. No gradient, no shadow, no lift. Press feedback is `scale-[0.98]`. Focus is a 2px ring with an offset in the surface color.

## 24.9 Input

**Rules.** One tonal step down from the surface (`bg-surface-container-low`, not white). 1px border, 4px radius, 36px tall. On focus the border goes 2px and green, and the padding compensates by 1px so nothing reflows. Icon-prefixed inputs pad by `pl-9` and compensate to `pl-[35px]` on focus. `aria-invalid` turns the border to the error color.

## 24.10 Tag

```tsx
<span className="rounded-sm bg-surface-container px-2 py-1
                 font-mono text-[11px] tracking-[0.05em] text-on-surface-variant uppercase">
```

**Rules.** A tonal fill, no border, 4px radius, mono uppercase. Never pill-shaped. Tags are read-only metadata here, not controls.

## 24.11 Data readout table

**Rules.** A single `border` around the whole block with `overflow-hidden rounded-sm` — a table is a "real object," so it earns a border. Zebra striping alternates `surface-container-lowest` and `surface-container-low`. The label is sentence-case sans, the value is mono `tabular-nums`, `justify-between`.

**Inferred.** This is the one place the system uses a fully bordered box, and the contrast with the borderless cards is the point: **a border means "this is tabular data," so borders elsewhere dilute the signal.**

## 24.12 Progress instruments

```text
CONTINUOUS  a 1px full-width track (bg-outline-variant) with a bg-primary fill,
            scaleX driven by scene progress, origin-left
SEGMENTED   a mono readout ("Row 3 / 7") plus one h-px span per row;
            active w-8 bg-primary, inactive w-4 bg-outline-variant, 500ms
```

**Rules.** Never dots, never a pill — radius caps at 4px and pills are avoided, so position reads as a measured bar. Always accompanied by a mono numeric readout where a count exists.

## 24.13 Decorative type object

```tsx
<div aria-hidden className="pointer-events-none absolute inset-x-0 top-[38%] z-0
                            overflow-hidden select-none">
  <SceneLayer x={[200, -200]} className="w-max">
    <span className="block font-serif text-[20vw] leading-none whitespace-nowrap
                     text-on-surface/[0.05]">
      made to order · made to order ·
    </span>
  </SceneLayer>
</div>
```

**Rules.** `aria-hidden`, `pointer-events-none`, `select-none`, `z-0`, inside `overflow-hidden`, `w-max` + `whitespace-nowrap`, 19–30vw, 5–7% opacity, phrase repeated with `·` separators, and always drifting on `x`.

## 24.14 Marquee ticker

**Rules.** Two identical tracks, each translating `-100%` of its own width; the second is `aria-hidden`. Between `border-y` hairlines with `py-2`/`py-3`. Mono 11px uppercase at 50–70% opacity. `42s linear infinite`. `motion-reduce:animate-none`.

## 24.15 Empty state

**Rules.** Not centered, not illustrated, not apologetic. A display-serif line at `clamp(2rem, 5vw, 3.25rem)`, a plain explanatory sentence, and **two exits**: a primary button to widen the search and a mono link to the human alternative. Copy is specific and first-person.

**Inferred.** The empty state is treated as a designed scene, not a fallback. *"An empty catalogue is the moment a custom order is most likely, so the dead end is where the offer belongs."* On a portfolio: an empty filter result is where the "tell me what you need" link belongs.

## 24.16 Error state

**Rules.** `role="alert"`, `bg-error-container` with `text-on-error-container`, `rounded-sm`, `max-w-md`. A serif headline (`text-2xl`), a plain sentence, and a human alternative. No icon, no code, no stack trace.

## 24.17 Skeleton

**Rules.** Mirrors the real component's geometry exactly — same aspect ratio plate, same bar widths (`w-2/3` title, `w-1/3` price), same offsets. `bg-surface-container-low`, `rounded-sm`, `animate-pulse` with `motion-reduce:animate-none`. Never a shimmer sweep.

## 24.18 Component philosophy

**Inferred.**

1. **Rows before cards.** A list of rows is denser, more legible, and less template-like.
2. **Cards are borderless.** The image is the object.
3. **Borders mean tabular data or a real control.** Nothing else.
4. **Every component states its index.** Zero-padded, mono, `tabular-nums`.
5. **Metadata is a `<dl>`.** Semantics and appearance agree.
6. **Controls are text, unless they are buttons.**
7. **States reserve their own space.** No reflow on hover, focus, or selection.
8. **Every empty/error/loading state is designed**, in the same voice as the rest.

---

# 25. Border, Radius & Surface Language

## 25.1 Borders

**Observed.**

```text
Width:    1px, universally. One exception: 2px on a focused input.
Color:    border-outline-variant  #C3C8C1   the default structural rule
          border-outline          #737873   hover state on a bordered button
          border-primary          #2E3E32   the active filter's underline
          border-inverse-on-surface/20      hairlines on the dark scene
          border-on-primary/15              hairlines on the green scene
          border-transparent                the reserved-space placeholder
Style:    solid, always. No dashed, no dotted.
```

**Observed placement, and the rationing rule** — *"A border marks a real object (the hero maker's plate, a data readout) — not every section, card, and input."*

| Gets a border | Does not get a border |
|---|---|
| Data readouts (`border-t` + `pt-4/5`) | Sections (whitespace or a tonal band instead) |
| The variants table (full box) | Product cards |
| Buttons (utility variant) and inputs | Index rows' containers (only `border-b` as a divider) |
| List dividers (`border-b`) | Images |
| Marquee tickers (`border-y`) | Scenes |
| The navbar (`border-b`) | Tags |
| The terminal shelf slide (`border-l`) | Overlay cards |
| The filter bar (`border-b`) | The hero |

**Inferred.** The stated failure mode is worth quoting: *"Adding a rule between two sections is almost always the wrong fix."* Every added border reduces the meaning of every existing one. Treat the 1px rule as a scarce resource — roughly **one border per screen**.

## 25.2 Radius

**Observed.**

```text
--radius / --radius-sm    0.25rem   4px   ← the working value, everywhere
--radius-md               0.375rem  6px
--radius-lg               0.5rem    8px
--radius-xl / 2xl / 3xl   0.75rem   12px  ← deliberately capped, not 16/24px
--radius-4xl              9999px          declared but unused
```

In practice: `rounded-sm` (4px) on cards, images, buttons, inputs, tags, tables, the FAB, and skeletons. **No radius at all** on full-bleed images, the hero image column, shelf slides, stages, or rules. `rounded-full` is avoided by policy.

**Inferred.** The stated rule — *"Radius caps at 4px. Pills are avoided; buttons and inputs are rectangular"* — is doing more work than it appears. 4px reads as a machined edge; 12px+ reads as a soft app UI; a pill reads as a chip or a badge. **The shape language is what makes the type feel architectural.** Raising the radius is the single fastest way to lose the aesthetic.

## 25.3 Shadows

**Observed.** `shadow-sm` appears exactly once, on the back-to-top FAB, with the stated justification that it floats above the structural grid. Nothing else on the site has a shadow.

**Inferred.** This is the system's most quotable constraint: **depth is structural, never a shadow.** The exception is scoped by a *reason* (it genuinely floats), not by taste — which is how a design system stays coherent while still having exceptions.

## 25.4 Blur and glass

**Observed.** `backdrop-blur-sm` appears exactly once, on the navbar, paired with `bg-surface/90`. There is no other blur, no `backdrop-filter` elsewhere, and no glassmorphism.

**Inferred.** 90% opacity plus a small blur reads as *paper over paper* rather than as glass. **A frosted panel needs high opacity in this language** — a 20–50% translucent surface would immediately read as the glassmorphism the brief rejects.

## 25.5 Surface hierarchy

**Observed** — the full ladder, and what each step is actually used for:

```text
#FFFFFF   container-lowest   zebra rows inside a data table (only)
#FCF9F4   surface            the page ground; most stages
#F6F3EE   container-low      tonal band sections, image placeholders, skeletons,
                             input backgrounds, one full scene background
#F0EDE9   container          tags, ghost-button hover fill
#EBE8E3   container-high     skeleton bars, related-card placeholder,
                             secondary-button fill
#E5E2DD   container-highest  secondary-button hover
#31302D   inverse-surface    the dark scene; the source of every scrim
#2E3E32   primary            the closing band
```

**Inferred.** Only **three** of these steps do meaningful visual work at page scale: `surface`, `container-low`, and the two "punctuation" surfaces (`inverse-surface`, `primary`). The intermediate steps are component-level detail. That is worth knowing when porting: **you need one ground, one step, and two contrast surfaces.** The rest is optional depth.

## 25.6 Background layering

**Observed** order within any scene:

```text
1. The stage's own opaque background      (required — it paints over a live section)
2. A full-bleed image, if any             z-0, inset beyond its frame
3. Decorative ghost type                  z-0, 5–7% opacity
4. A scrim over the image                  z-10
5. The content column                      relative z-10
6. Floating elements                        z-20 (cursor preview, foreground word)
```

## 25.7 Tonal contrast as structure

**Observed.** The home page's surface sequence is deliberate and load-bearing:

```text
Hero            paper                    #FCF9F4
Studio note     near-black               #31302D   ← punctuation
Full-bleed      photograph                          ← punctuation
Selected work   paper                    #FCF9F4
Categories      paper                    #FCF9F4
Process         container-low            #F6F3EE   ← a subtle step
CTA banner      forest green             #2E3E32   ← punctuation
```

With the stated reason: *"An all-parchment page reads flat no matter how large the type is."*

**Inferred.** The pattern is **two to three paper scenes between each contrast scene.** Punctuate too often and nothing punctuates; never punctuate and the page reads flat regardless of type size. The catalogue page originally ran masthead-to-footer on a single surface, and the green closing band was added specifically to fix that — which is direct evidence that the rule generalizes across page types.

## 25.8 Surface language, condensed

```text
Sharp corners        ✓  4px max, rectangular
Rounded corners      ✗  nothing above 12px, no pills
Soft surfaces        ✗  no shadows, no glass, no glow
Flat surfaces        ✓  tonal steps only
Editorial borders    ✓  1px, rationed, structural
Minimal decoration   ✓  one decorative primitive (type) and one line weight
```

---

# 26. Depth & Layering

## 26.1 Z-index hierarchy

**Observed** — the complete vocabulary, six values:

```text
z-0     decorative ghost type; background image layers
z-10    content columns; scrims over images; the curtained catalogue wrapper
z-20    type over a scrim (the full-bleed word); the cursor preview;
        the curtained outro wrapper
z-30    the reduced-motion sticky filter bar
z-50    the navbar; the back-to-top FAB
```

**Inferred.** Six values, each with a stated job, and no arbitrary numbers (`z-[9999]` appears nowhere). **A z-index vocabulary this small is only possible because the layering is structural** — sections stack by document order and the overlap arithmetic, not by z-index.

## 26.2 Stacking-order rules

**Observed**, each a fixed bug:

1. **Decorative type uses `z-0` plus `relative z-10` on the content — never `-z-10`.** A negative index escapes an ancestor that isn't a stacking context.
2. **A curtained wrapper needs `relative` plus a z-index**, or an unpositioned block paints *under* the stage above it.
3. **At equal z-index, later siblings win** — which is exactly what makes the section overlap work, and why every stage needs an opaque background.
4. **The opaque background goes on the inner stage, not the translating wrapper** — a background on the wrapper would sit still while the content slid over it.

## 26.3 Foreground / background relationships

**Observed** four-band model (repeated from §10.12 because it is the operative rule here):

| Band | Contents | Travel | Reads as |
|---|---|---|---|
| Background | surface tone, full-bleed image | largest + scale | furthest |
| Atmosphere | ghost type, scrims | large, perpendicular | a separate plane |
| Subject | display heading, images, lists | medium | the content |
| Chrome | eyebrow, colophon, counts, progress | smallest | attached to the glass |

## 26.4 Parallax layers as depth

**Observed.** Depth is produced by three simultaneous cues, none of them a shadow:

1. **Differential rate** — 16px vs 320px of travel in the same scene.
2. **Perpendicular axis** — background moves on `x`, content on `y`.
3. **Scale coupling** — only background images scale (`1.1 → 1`, `1.18 → 1`); nothing in the foreground does.

**Inferred.** Rate alone is a weak depth cue. **Rate + axis + scale together are what read as three-dimensional** without any perspective transform, blur, or shadow. This is the mechanism to replicate; the specific numbers matter far less than the relationships.

## 26.5 Overlapping objects

**Observed.** Section-over-section (the `Curtain` wipe), type-over-type (ghost behind content), type-over-image (scrimmed captions), element-over-element (the cursor preview at `z-20`, offset `-11rem` up and `-7rem` left of the pointer, rotated `-2°`).

## 26.6 Image layering

**Observed.** Every parallaxing image is three nested elements:

```text
frame     relative overflow-hidden, fixed aspect, tonal background
layer     absolute inset-x-0 -inset-y-[12%], transformed (y + scale)
image     fill object-cover, graded
scrim     absolute inset-0 or bottom-anchored, aria-hidden, pointer-events-none
```

**Inferred.** The bleed layer is what makes image parallax possible without gaps, and it must be a *separate element* from both the frame and the `<img>` — the frame defines the crop, the layer moves, the image fills. Collapsing any two of those breaks either the crop or the travel.

## 26.7 Typography layering

**Observed.** Display type participates in depth three ways: as the subject (revealed out of masks, medium travel), as atmosphere (5–7% ghost type, large perpendicular travel), and as foreground over media (the full-bleed word at 85% opacity, `z-20`, above the scrim).

**Inferred.** **The same typeface at three depths, distinguished only by scale, opacity, and travel rate, is the site's most economical device.** No new assets, no new colors, no new component — one face doing background, midground, and foreground work.

## 26.8 Transparency as depth

**Observed.** The opacity ladder maps directly to perceived distance:

```text
0.05 – 0.07   ghost type          → behind everything
0.15 – 0.25   hairlines on tone   → structural, recessed
0.45          full scrim          → a veil between image and text
0.50 – 0.75   secondary metadata  → recessed text
0.80 – 0.90   scrim start; navbar → near the surface
0.85          foreground word     → on the surface
1.00          content             → the surface
```

**Inferred.** Because there are no shadows, **opacity is the system's continuous depth axis.** Keeping it monotonic — lower opacity always means further away — is what makes the layering legible without any other cue.

## 26.9 Scale as depth

**Observed.** Only two things scale on scroll, and both are background images (`1.1 → 1`, `1.18 → 1`). Hover scales (`1.04`) are *inside a fixed frame*, so they read as a zoom rather than as a depth change.

**Inferred.** Reserving scroll-linked scale for background layers keeps it meaningful as a depth cue. If foreground content also scaled, scale would stop reading as distance.

## 26.10 Depth without 3D

**Inferred.** The complete inventory of depth techniques used, and the equally important list of what is not:

```text
USED                              NOT USED
tonal surface steps               box-shadow (one exception)
1px structural borders            perspective / rotate3d / translateZ
differential travel rate          filter: blur for depth
perpendicular travel axis         glassmorphism
scale on background images only   gradient "elevation"
monotonic opacity ladder          layered shadows
scrim gradients over media        outlines/glows
z-index (six values, all named)   3D transforms of any kind
document-order stacking
overflow masks
```

**Rule.** If a new element needs to feel closer or further away, change its **travel rate, axis, opacity, or tonal step** — never add a shadow or a transform-3d.

---

# 27. Visual Hierarchy

## 27.1 The intended reading order

```text
PRIMARY ATTENTION
  The display heading — 44–192px serif, occupying 30–60% of the viewport
        ↓
SECONDARY ATTENTION
  The image (or, in type-only scenes, the indented italic second line)
        ↓
TERTIARY
  The lead paragraph — 16–18px sans, max-w-md, muted ink
        ↓
SUPPORTING INFORMATION
  The mono eyebrow, which labels what you just read
        ↓
MICRO-DETAILS
  Colophon pairs, index numbers, counts, progress readouts, the ticker
        ↓
ATMOSPHERE (never read)
  Ghost type at 5–7%, aria-hidden
```

**Observed.** The eyebrow is *first in the DOM and first to animate in*, but **fourth in attention** — it is 11px against a 128px headline. This is deliberate: it arrives first to frame the scene, then yields.

**Inferred.** Arrival order and attention order are different axes, and the system exploits the gap: **animate small context in first, let large content take over.** The visitor gets the label before the statement, but reads the statement first.

## 27.2 How size creates hierarchy

**Observed** intra-scene ratios: 160px display : 16px body = **10:1**; 160px display : 11px mono ≈ **14.5:1**; 96px heading : 16px body = **6:1**.

**Inferred.** With ratios this extreme, hierarchy needs no other reinforcement. Critically, **there are no intermediate sizes bridging the tiers** — the absence of a 24px or 32px step is what makes the jump read as a deliberate relationship rather than as a scale.

## 27.3 How position creates hierarchy

**Observed.**

```text
Top-left        the eyebrow — the label position, first read in a Z-scan
Center/upper    the heading — the dominant object
Right, bottom-aligned   the lead paragraph, subordinate but adjacent
Bottom          metadata, colophons, progress — the "footer" of the scene
Right edge      the image (hero) — a full-height column
Behind          ghost type
```

**Inferred.** Every scene has a **top-left label, a dominant middle, and a bottom metadata band.** That three-zone structure repeats across all ten scenes and is what makes them feel like pages in one document.

## 27.4 How contrast creates hierarchy

**Observed.**

```text
#1C1C19 on #FCF9F4   ≈15.8:1   headings — maximum
#434843 on #FCF9F4   ≈8.2:1    body — high but visibly recessed
alpha /70, /60, /50            metadata — progressively recessed
5–7% opacity                   atmosphere — effectively invisible
```

**Inferred.** Four contrast tiers, and their ordering matches the size ordering exactly — the largest type is also the highest contrast. **Size and contrast reinforcing each other, rather than trading off, is what makes the hierarchy read instantly.**

## 27.5 How typeface creates hierarchy

**Observed.** Serif = statement. Sans = explanation. Mono = data. Because the assignment is semantic and total, **typeface alone establishes rank before size is even considered.**

## 27.6 How motion creates hierarchy

**Observed** (from §15.5): arrival order signals importance; travel distance signals weight; range width signals deliberateness. A small element can be promoted by arriving last across a wide range — as the quote's signature block is.

## 27.7 How whitespace creates hierarchy

**Observed.** The gap beneath a heading is ~0.7–0.8× its size (§8.4). Body copy is capped at `max-w-md` inside a `max-w-7xl` column. The hero reserves 44% of its width.

**Inferred.** **Isolation is a hierarchy signal.** The most important element in each scene has the most space around it. The metadata band is the densest region, and it is the least important.

## 27.8 How color creates hierarchy

**Observed.** Color does *not* create the primary hierarchy — it marks state. The accent appears on actions, active filters, hover states, step numbers, and progress fills. The one place color carries hierarchy is the **italic accent phrase** in a quote (`text-inverse-primary`) and the hero's `Mary` (`text-primary-container`), where a single green word inside a large serif line pulls the eye to the subject.

**Inferred.** **One colored word inside a large monochrome headline is worth more than a colored heading.** It is a pointer, not a paint job.

## 27.9 Hierarchy across the page

**Observed** section-level hierarchy on the home page:

```text
1. Hero            — the name and the claim
2. Studio note     — the "why," on the highest-contrast surface (near-black)
3. Full-bleed      — pure atmosphere, no information
4. Selected work   — the proof, and the most interactive scene
5. Categories      — the map, the densest scene
6. Process         — the mechanics, on a subtle tonal step
7. CTA             — the ask, on the accent surface
```

**Inferred.** Surface tone tracks importance: the two scenes on non-paper surfaces (the origin statement and the ask) are the two the visitor is most meant to remember. **Reserve your contrast surfaces for your two most important messages.**

---

# 28. Content Density

## 28.1 How much appears in one viewport

**Observed**, scene by scene:

| Scene | Content in one viewport | Density |
|---|---|---|
| Hero | headline (5 words), 32-word paragraph, 2 links, 1 image, ticker, 4 colophon pairs | Medium |
| Studio note | 6 lines of quote (~30 words), 3 signature items | **Very low** |
| Full-bleed | 1 image, 1 word | **Minimal** |
| Selected work | heading, 4 slides (~2 visible), 1 terminal slide, progress rule | Medium |
| Categories | heading, 12-word lead, 3–6 rows, 1 preview | Medium |
| Process | heading, 3 cells (~30 words each) | Low |
| CTA banner | 2-line headline, 24-word paragraph, 1 link, ticker, 4 colophon pairs | Medium |
| Catalogue index | filters (2 rows), count, 6–9 cards, pager, row readout | **High** |
| Product detail | title, spec strip (4 pairs), price, variants, description, tags, images | High |

**Inferred.** The range is enormous — 1 word to ~40 discrete elements — and the variation is the composition. A page where every screen carries the same amount of content reads as a template regardless of how well each screen is designed.

## 28.2 When the design leaves space empty

**Observed.** Emptiness is used at the three points where the page needs to be *felt* rather than read:

1. **The origin statement** — one quote on a near-black screen. Nothing else.
2. **The image band** — one photograph, one word.
3. **The closing ask** — 160px of type and a single link.

**Inferred.** **Emptiness is reserved for the moments that carry emotion rather than information.** A dense screen can be informative; only an empty one can be atmospheric.

## 28.3 When content becomes dense

**Observed.** The catalogue index is the densest thing on the site — and it earns the density by *pinning*, so the filters, count, and pager stay fixed while only the rows move. That is more information on one screen than a scrolling grid would show, with less to lose track of.

The product detail page is the second densest, and it is deliberately **not** pinned — because it is for reading.

**Inferred.** **Density is fine when the page's job is comparison or selection.** Pinning helps there, because it keeps controls and context in view. Density is wrong when the page's job is being persuaded or moved.

## 28.4 How density changes between sections

**Observed** the home page's density sequence:

```text
Medium → very low → minimal → medium → medium → low → medium
```

**Inferred.** The pattern is **a dense screen, then a sparse one.** The sparse screens are not filler — they are what make the dense screens legible. Two dense scenes in a row is where fatigue starts.

## 28.5 How whitespace creates premium rhythm

**Inferred.** Three mechanisms, all observed:

1. **Within a screen** — a narrow measure inside a wide container; a reserved image column; tight leading on large type.
2. **Between screens** — alternating dense and sparse scenes.
3. **Along the timeline** — pinned scenes hold, so the *pace* has emptiness in it even when the screen doesn't. A scene that pins for 1.5 screens while a quote assembles line by line is temporally spacious.

The third one is unique to a scroll-driven design and is the most valuable: **you can create the feeling of space with time instead of pixels.** A near-full screen that takes four seconds to assemble feels more spacious than a half-empty one that arrives instantly.

## 28.6 Density rules

1. **One dominant object per screen.** Everything else is support.
2. **Alternate dense and sparse scenes.** Never two dense ones adjacent.
3. **Reserve minimal density for emotional beats**, not for information.
4. **Pin dense scenes** so their controls and context stay fixed.
5. **Do not pin reading-oriented pages.**
6. **Cap the reading measure at ~28rem** regardless of container width.
7. **Use time as space.** A slow-assembling full screen feels spacious.

---

# 29. Awwwards-Level Design Principles

Twelve principles, each extracted from the implementation, each with its evidence and its transfer instruction.

## Principle 01 — Typography as Architecture

**The principle.** Display type is a structural element, not a label. It defines the composition, occupies significant viewport area, and is composed with the same care as an image would be.

**Evidence.** Headlines reach `clamp(3rem, 12vw, 10rem)` at `leading-[0.88]` and `tracking-[-0.03em]`. Second lines are indented `pl-[8vw]`–`pl-[10vw]`. Lines are hand-broken into arrays. The display face ships at 400 only, so hierarchy *must* come from scale. Ghost type at 19–30vw does the work of a background graphic.

**Transfer.** Set your primary heading larger than feels comfortable, tighten its leading below 1, break its lines by hand, and indent the second line. If you have no images, oversized type *is* your imagery.

## Principle 02 — Scroll as Interaction, Not as Trigger

**The principle.** Scroll position determines visual state continuously. Animation is a function of position, not a timeline fired by position.

**Evidence.** Every transform derives from `useScroll` progress. There is no `once: true` anywhere except the single hero split reveal. Scrolling up reverses exactly; stopping holds mid-state.

**Transfer.** Replace every `whileInView` / `animate-on-scroll` trigger with a scroll-progress mapping. This one change accounts for more of the perceived quality than any visual decision in this document.

## Principle 03 — The Section Is a Scene, Not a Container

**The principle.** A section has a fixed frame, a cast of layers, an entrance, a hold, and an exit. Content is edited to fit the frame — the frame is not stretched to fit the content.

**Evidence.** `<Scene length>` — a `N × 100svh` track containing a `sticky` stage of exactly `100svh − nav`. Ten scenes across two pages. The quote scene is four lines because four lines is what composes on one screen.

**Transfer.** Pick your 4–7 most important messages. Give each one a full screen and a timeline. Cut the content down until it composes.

## Principle 04 — Depth from Differential Motion

**The principle.** Depth comes from layers travelling at different rates, on different axes, with scale reserved for the furthest layer. Not from shadows, blur, or 3D.

**Evidence.** In one scene: chrome `y −16px`, headline `y +120px`, background `x ±260px`, image `y −70px` with `scale 1.1 → 1`. One shadow exists on the entire site. Zero 3D transforms.

**Transfer.** Assign every element to background / atmosphere / subject / chrome. Give each band a distinct travel distance and direction. Scale only the background.

## Principle 05 — Counter-Directional Composition

**The principle.** Within a scene, elements move in opposing directions so the composition assembles and disassembles rather than sliding as a block.

**Evidence.** Hero departure: image and chrome move up, headline and copy move down. Backgrounds drift horizontally while content moves vertically. One scene reverses its drift direction relative to all the others.

**Transfer.** Never animate a whole section as one unit. At minimum, have two elements leave in opposite directions.

## Principle 06 — One Anchor Per Scene

**The principle.** Something on screen must be still, or nothing reads as moving.

**Evidence.** The colophon moves 16px — the smallest move on the site. The shelf's heading is deliberately static. The navbar never changes. Pinned filters and pagers never move.

**Transfer.** In every scene, nominate one element that does not animate, or that moves less than 20px.

## Principle 07 — Controlled Asymmetry

**The principle.** Asymmetry is expressed as container ratios, not as rotated or offset objects. Nothing is centered.

**Evidence.** `md:pr-[44%]` + `w-[36%]`; `col-span-7` + `col-span-5`; four unequal row columns; a lead cell spanning two of three. `items-baseline` and `items-end` dominate over `items-center`. Zero centered text blocks.

**Transfer.** Choose an asymmetric ratio (7/5, 60/40) and hold it. Align unequal elements on their baselines or bottom edges, never their centers.

## Principle 08 — Rationed Structure

**The principle.** Every structural device is scarce. One border weight, one radius, one decorative primitive, one shadow (justified), one easing curve.

**Evidence.** 1px borders only (2px on input focus). 4px radius cap. One decorative element type (repeated display type). One shadow, on the FAB, with a stated reason. `cubic-bezier(0.4, 0, 0.2, 1)` on essentially every transition. The stated rule: *"adding a rule between two sections is almost always the wrong fix."*

**Transfer.** Cap your radius. Pick one border width and one easing curve. Then delete every border, shadow, and gradient that isn't marking a real object or solving a legibility problem.

## Principle 09 — The Machine Voice

**The principle.** Metadata is set in monospace at one fixed size, uppercase, letter-spaced, with tabular numerals — everywhere, without variation.

**Evidence.** `font-mono text-[11px] tracking-[0.05em] uppercase` appears in ~20 distinct contexts. Numbers are zero-padded (`01`, `03 / 07`). Section eyebrows, colophons, counts, progress readouts, tags, filters, pagination.

**Transfer.** Define one mono metadata style and use it for every number, label, count, tag, and eyebrow. Do not build a scale for it. This single style does more for the "designed by a developer" read than any other decision.

## Principle 10 — Intentional Negative Space

**The principle.** Space is created by ratio and measure, not by padding. Emptiness is reserved for emotional beats.

**Evidence.** `max-w-md` copy inside `max-w-7xl` columns. A reserved 44% column. `mb-20` between a heading and its index. The quote scene: ~30 words on a full screen. The image band: one word.

**Transfer.** Cap your reading measure at ~28rem regardless of container. Reserve one or two screens for a single sentence.

## Principle 11 — The Transition Is the Content

**The principle.** Section joins get a real budget of scroll distance and real choreography. They are not gaps between blocks.

**Evidence.** Roughly half of each scene's scroll budget goes to the handover. Sections overlap by exactly one stage height. `Curtain` holds each incoming section at the fold, then wipes it at 1.25× scroll speed with an eased release. The framework reserves the tail automatically so every layer range stays honest.

**Transfer.** Overlap your sections. Hold the incoming one until the outgoing composition is finished. Ease the release. Never put a border between two scenes.

## Principle 12 — Instrumentation as Ornament

**The principle.** When the design removes a usability affordance, it replaces it with a designed readout — and the readout becomes part of the aesthetic.

**Evidence.** Pinning removes the scrollbar as a cue, so the shelf gets a `scaleX` progress rule and the pinned index gets `Row 3 / 7` plus segmented bars. Rails get "Swipe · 03 views" and a peeking slide. The count line uses `aria-live` so the result of a filter change is announced.

**Transfer.** Every time you hijack or alter a native affordance, owe the visitor a replacement cue — and design it in the machine voice, where it doubles as character.

## Principle 13 — One System, One Exception

**The principle.** One motion library owns everything. A second is admitted only for a capability the first genuinely lacks, and its scope is documented.

**Evidence.** Framer Motion owns all scroll-linked motion on one shared rAF loop. GSAP exists for exactly one effect (SplitText per-character reveal). A prior GSAP pinning implementation was *removed* because it duplicated an existing capability and stacked its easing on Lenis's. Stated rule: *"never pin with ScrollTrigger; pin with `Scene`."*

**Transfer.** Choose one motion system. Add a second only with a written justification, and scope it to the single effect.

## Principle 14 — Every Dead End Has an Exit

**The principle.** No terminal state leaves the visitor with nowhere to go, and every state is designed in the same voice.

**Evidence.** The empty state offers a filter reset *and* a custom-request link. The error state offers a reload *and* a direct contact. The last catalogue page ends in an accent-surface CTA band rather than a disabled Next button. The detail page offers a back link, related items, and a keep-browsing link. The shelf ends in a "see everything" slide.

**Transfer.** Audit every terminal state — empty, error, last page, end of rail, 404 — and give each one a designed forward path.

---

# 30. Anti-Patterns

Each anti-pattern below is one this design *actively avoids*, with the observed evidence that it was avoided deliberately. Violating any of these will visibly degrade the language.

## 30.1 Layout and structure

**✗ Uniform card grids.**
Evidence against: the lead card spans two cells with a different treatment; the free-scrolling grid staggers column tops by 80/40px. *Why it breaks the design:* an evenly-tiled grid of identical cards is the single strongest template signal.

**✗ Bordered or shadowed cards.**
Cards here are borderless with no background. *Why:* a bordered card announces "component"; a borderless one lets the image be the object.

**✗ A rule between every section.**
Stated explicitly: *"adding a rule between two sections is almost always the wrong fix."* Sections separate with whitespace or a tonal band.

**✗ Centering everything.**
No content block is centered. *Why:* centered text plus a full-screen section reads as a slideshow.

**✗ Making every section visually identical.**
Ten scenes, six different stage layouts, four different surfaces, densities from 1 word to ~40 elements.

**✗ Collapsing a desktop grid and calling it mobile.**
The product page *reorders* for mobile because collapsing put the whole image stack between the title and the price.

**✗ A global 12-column grid applied everywhere.**
Used exactly once, for the one genuinely two-column page.

## 30.2 Visual style

**✗ Decorative gradients.**
One gradient shape exists and it is a legibility scrim. No background gradients, gradient text, gradient borders, or mesh.

**✗ Shadows for depth.**
One `shadow-sm`, on a genuinely floating FAB. Depth is tonal steps, borders, and differential motion.

**✗ Glassmorphism.**
One `backdrop-blur-sm`, at 90% opacity, on the navbar — which reads as paper, not glass.

**✗ Pills and large radii.**
Radius caps at 4px (12px for the largest declared token). `rounded-full` avoided by policy.

**✗ Chips as filters.**
Explicitly rejected: *"a row of bordered rectangles is the control-panel look."* Filters are text links with an underline.

**✗ Cold gray surfaces.**
The ground is `#FCF9F4`. Stated anti-reference: *"no cold gray surfaces — the base is warm parchment, never neutral gray."*

**✗ Dark mode bolted on.**
No `dark:` variant anywhere; the palette is light-only by design. A theme switcher would require re-tuning every scrim, ghost-type opacity, and tonal step.

**✗ Emoji chrome, blobs, illustrated decoration.**
The only decorative primitive is type.

**✗ Weight as hierarchy on display type.**
Forbidden in three files. Synthetic bold destroys the stroke contrast the whole identity depends on.

**✗ A brand-color wash.**
The accent appears in six situations, all of them state.

## 30.3 Motion

**✗ Play-once entrance animations everywhere.**
Exactly one exists, on the hero headline, because nothing above it can scroll it into view.

**✗ Everything fading upward together.**
Every layer has its own distance, direction, and range. Uniform `y: 40 → 0` on every element is the generic effect this system exists to avoid.

**✗ Animation that doesn't respond to scroll.**
Scrolling up must reverse the composition. A one-way animation breaks the first time a visitor scrolls back.

**✗ Element-crossing primitives inside a pinned stage.**
Documented in three files as a fixed bug: their progress never advances once the stage pins, so the reveal freezes part-way *permanently*.

**✗ Pinning with a scroll library.**
ScrollTrigger's `pin: true` injects a spacer, rewrites layout, and stacks its easing on the smooth-scroll library's. Pin with CSS `sticky`.

**✗ Transforming the element a scroll observer measures.**
`getBoundingClientRect` includes the transform, so progress feeds back into itself — a flickering, juddering seam.

**✗ Two animation libraries doing the same job.**
Explicitly the failure mode the GSAP module is scoped to avoid.

**✗ Fixed per-item stagger increments on data-driven lists.**
Six categories pushed the last row's arrival past 0.99, where it was still fading in as the next section slid over it. Normalize against count and a deadline.

**✗ Fading images in.**
Images move and settle. Fading images in is the most generic scroll effect on the web, and it shows a blank box on slow connections.

**✗ Springing opacity.**
Reads as a flicker on fast scroll. Springs are for transforms only.

**✗ A CSS entrance animation on a layer that also drives opacity from a motion value.**
The CSS animation outranks inline styles and the `both` fill keeps outranking it — the layer never fades out again.

**✗ Reserving a handover tail on the last scene.**
*"Most of a screen of scrolling where the composition just sat there finished. That dead scroll read as the end of the page, so the footer went unnoticed."*

**✗ Animating a scene out *and* wiping over it.**
Double-spends the scroll and sends a blank stage across the screen. The wipe is the exit.

**✗ Revealing content on scene progress during its own wipe-in.**
Its progress hasn't started yet, so what crosses the screen is an empty rectangle.

**✗ Smoothing touch scroll.**
`syncTouch: false` — native momentum is already right and overriding it fights the OS.

**✗ Default wheel speed on a long page.**
`wheelMultiplier: 1.7`, because 1.0 *"made it a chore to get through."*

## 30.4 Mobile

**✗ Removing motion on mobile.**
Every distance is damped ×0.55; the choreography is byte-identical. The one effect dropped is the cursor preview — because a phone has no cursor.

**✗ Responsive motion values at the call site.**
Stated: *"Don't add responsive variants at the call site."* The damping lives in the primitives so choreography cannot diverge.

**✗ Damping scale, rotate, or opacity.**
Viewport-independent already. Damping them would flatten the parallax on phones.

**✗ Using `vh` instead of `svh`.**
A mobile toolbar appearing would resize every stage mid-scroll.

**✗ Full-width slides in a rail.**
Removes the only affordance that says the rail scrolls.

**✗ Forgetting `scroll-px` on a padded snap container.**
Snap positions ignore padding; the first and last cards look sliced.

**✗ A hamburger menu for two destinations.**

## 30.5 Typography

**✗ Small semibold sans titles.**
Called out directly: `text-sm font-semibold` on a card title was *"the one place on this site where the identity disappeared and the page read as a list of search results."*

**✗ `truncate` on a title.**
`line-clamp-2` instead — *"a piece called 'Chunky forget-me-not' should not arrive as 'Chunky forget…'"*

**✗ A full 8-step type scale.**
The gap between tiers is the design. Intermediate sizes soften every relationship.

**✗ Uppercase headings.**
Uppercase is reserved for the machine voice; using it for headings destroys that signal.

**✗ Italic for emphasis inside prose.**
Italic is structural — a heading's second line, or a quote's accent phrase.

**✗ Under-sizing a masked reveal's offset.**
The offset must clear the line box *plus* the 0.14em descender padding, sized against the clamp's *upper* bound. Otherwise glyph tops show and the type sneaks rather than arrives.

**✗ Omitting descender padding on a type mask.**
The clip shears the display serif's descenders.

## 30.6 Interaction

**✗ States that reflow layout.**
Input focus compensates padding by exactly 1px. Filters reserve their underline with `border-transparent`. Arrows reserve their space and animate opacity.

**✗ Hover lift on cards.**
The image scales inside a fixed frame; the card never moves.

**✗ Color as the sole state differentiator.**
Active filters carry `aria-pressed` as well as green.

**✗ Leaving invisible content in the tab order.**
`visibility: hidden` below 0.02 opacity, on every primitive that animates opacity from 0.

**✗ Stranding focus inside a transformed container.**
The shelf maps a focused off-stage slide's offset back onto page scroll.

**✗ Custom cursors, magnetic buttons, tilt cards, hover sound.**
None present. They compete with the scroll choreography.

## 30.7 The meta anti-pattern

**✗ Adding an effect without a reason.**
Every animation in this system does one of four things: reveals content, establishes depth, reports state, or responds to input. **If a proposed effect does none of those, it is the anti-pattern.**

---

# 31. Design Tokens

All values observed. Tokens marked *(inferred)* are patterns consistent enough to formalize but not declared in code.

## 31.1 Color

```text
COLOR / GROUND
  surface                 #FCF9F4
  surface-container-low   #F6F3EE
  surface-container       #F0EDE9
  surface-container-high  #EBE8E3
  surface-container-lowest #FFFFFF

COLOR / INK
  on-surface              #1C1C19
  on-surface-variant      #434843

COLOR / RULE
  outline-variant         #C3C8C1
  outline                 #737873

COLOR / ACCENT
  primary                 #2E3E32
  primary-container       #455548
  on-primary              #FFFFFF
  inverse-primary         #B9CBBB   (accent on dark)

COLOR / INVERSE
  inverse-surface         #31302D
  inverse-on-surface      #F3F0EB

COLOR / STATUS
  error                   #BA1A1A
  error-container         #FFDAD6
  on-error-container      #93000A

COLOR / ALPHA  (inferred — the recurring ladder)
  atmosphere              0.05 – 0.07
  hairline-on-tone        0.15 – 0.20
  scrim-even              0.45
  metadata-tertiary       0.50
  metadata-secondary      0.60 – 0.75
  scrim-start             0.80
  surface-translucent     0.90
```

## 31.2 Typography

```text
TYPE / FAMILY
  display    Instrument Serif 400 (+italic)   → font-serif
  ui         Geist (variable)                 → font-sans
  mono       Geist Mono (variable)            → font-mono

TYPE / DISPLAY  (all weight 400)
  hero-base      clamp(3.25rem, min(13vw, 16svh), 12rem)  / 0.88 / -0.03em
  hero-md        clamp(3rem, min(10.5vw, 15svh), 9rem)    / 0.88 / -0.03em
  statement      clamp(3rem, 12vw, 10rem)                 / 0.88 / -0.03em
  masthead       clamp(2.75rem, 10vw, 8rem)               / 0.88 / -0.03em
  heading-xl     clamp(2.5rem, 8–9vw, 6rem)               / 0.90–0.92 / -0.03em
  heading-lg     clamp(2.25rem, 6.5–7vw, 5rem)            / 0.90 / -0.03em
  quote          clamp(1.75rem, 5.5vw, 4.25rem)           / 1.12 / -0.02em
  item-xl        clamp(1.75rem, 5.5vw, 4.25rem)           / 1.00 / -0.02em
  item-lg        clamp(1.75rem, 3.4–4vw, 3–3.25rem)       / 0.95–1.02 / -0.02–-0.03em
  figure         clamp(2rem, 4vw, 3rem)                   / 1.00 / -0.02em
  item-sm        text-lg → md:text-xl                     / 1.15 / -0.01em
  wordmark       text-lg                                   / — / -0.01em

TYPE / BODY
  body           text-base (16px) / 1.625 / 0     · max-w-md
  body-lg        md:text-lg (18px) / 1.625 / 0     · hero only
  body-sm        text-sm (14px) / 1.625 / 0

TYPE / MONO  (one style, no scale)
  meta           11px / — / +0.05em / uppercase / tabular-nums

TYPE / DECOR
  ghost          19vw – 30vw / 1.0–1.15 / — / opacity 0.05–0.07

TYPE / TRACKING LADDER  (inferred)
  ≥ 40px  → -0.03em
  24–40px → -0.02em
  16–24px → -0.01em
  body    →  0
  mono    → +0.05em
```

## 31.3 Spacing

```text
SPACE / BASE           4px

SPACE / SCALE  (inferred from usage)
  xs    4–8px      gap-1.5 · gap-2
  sm    12–16px    gap-3 · gap-4 · pt-4
  md    20–24px    px-6 · py-5 · gap-6
  lg    32–40px    mt-8 · gap-10 · mb-10
  xl    48–64px    mt-12 · mb-16 · gap-16
  2xl   80–96px    mb-20 · py-24
  3xl   128px      pb-32

SPACE / FRAME  (constant at every breakpoint)
  gutter           px-6   (24px)
  section-y        py-24  (96px)
  footer-y         py-12  (48px)
  band-y           py-20  (80px)

SPACE / STAGE  (viewport-relative, inside pinned scenes)
  stage-top        pt-[5svh] · pt-[6svh]
  stage-bottom     pb-[3svh]
  stage-gap        gap-y-[3svh] · mt-[3svh]

SPACE / INDENT  (viewport-relative, typographic)
  line-indent      pl-[8vw] · pl-[10vw]
  copy-indent      md:ml-[10vw]

SPACE / HEADING-GAP  (inferred)
  ≈ 0.7–0.8 × the heading's rendered size
```

## 31.4 Layout

```text
LAYOUT / WIDTH
  composition      max-w-7xl   1280px
  statement        max-w-5xl   1024px
  block            max-w-lg     512px
  measure          max-w-md     448px
  measure-short    max-w-xs     320px

LAYOUT / CONSTANT
  nav-h            3.75rem  (60px)   ← --nav-h, single source of truth
  stage-h          calc(100svh - var(--nav-h))

LAYOUT / GRID
  cards            2 → md:3 · gap-x-6/10 · gap-y-10/14
  page-split       12 col · 7 / 5 · gap-16
  steps            1 → md:3 · gap-y-10 · md:gap-x-12
  hero-split       content md:pr-[44%] · image w-[36%]

LAYOUT / RAIL
  slide-lg         78vw → md:42vw
  slide-md         72vw → sm:38vw → md:22vw
  slide-full       86vw
  terminal         78vw → md:30vw
  gutter           px-6 → md:px-[4vw]
  gap              gap-6 → md:gap-[3vw]
```

## 31.5 Borders, radius, depth

```text
BORDER / WIDTH        1px   (2px on input focus only)
BORDER / COLOR        outline-variant · outline · primary · transparent (reserved)
BORDER / STYLE        solid

RADIUS / DEFAULT      0.25rem  (4px)   ← rounded-sm, the working value
RADIUS / MD           0.375rem (6px)
RADIUS / LG           0.5rem   (8px)
RADIUS / MAX          0.75rem  (12px)  ← xl/2xl/3xl all capped here
RADIUS / FULL         avoided by policy

DEPTH / SHADOW        shadow-sm — the FAB only
DEPTH / BLUR          backdrop-blur-sm — the navbar only, at 90% opacity
DEPTH / METHOD        tonal step → 1px border → differential motion → scrim
```

## 31.6 Media

```text
MEDIA / RATIO
  plate            4/5     the house ratio
  plate-wide       5/4     alternating rhythm in a stacked column
  lead             16/11   the featured cell, desktop
  full             stage-filling

MEDIA / TREATMENT
  grade            saturate-[0.94] contrast-[1.03]   (static images only)
  fit              object-cover + fill, inside a fixed frame
  radius           rounded-sm (contained) · none (full-bleed)
  placeholder      bg-surface-container-low / -high

MEDIA / SCRIM
  bottom   from-inverse-surface/80 via-inverse-surface/25 via-45% to-transparent
  even     bg-inverse-surface/45
  text-on  text-inverse-on-surface (always)

MEDIA / BLEED
  layer-inset      -inset-y-[12%]  (or -14% for a full-bleed scene)
  max-travel       9%              ← must stay under the bleed
```

---

# 32. Motion Tokens

## 32.1 Springs

```text
MOTION / SPRING / CONTROL      { stiffness: 190, damping: 38, mass: 0.28 }
    Every scroll-linked transform. Critically damped by eye — no bounce.
    "Tight enough that the mapping reads as direct control, soft enough to
     absorb wheel jitter."

MOTION / SPRING / TRAIL        { stiffness: 220, damping: 28, mass: 0.5 }
    Pointer-following only. Lower damping and higher mass, so it lags —
    "the lag is what makes it feel physical."

Never springed: opacity (reads as flicker on fast scroll).
```

## 32.2 Easing

```text
EASE / STANDARD        cubic-bezier(0.4, 0, 0.2, 1)
    Every CSS transition, every Framer transition, animate-rise.

EASE / RELEASE         easeInOutCubic
    t < 0.5 ? 4t³ : 1 − (−2t + 2)³ / 2
    The Curtain's wipe release only — no velocity jump at the hold,
    soft landing at the top.

EASE / CANCEL          linear
    The Curtain's hold segment — it is cancelling linear motion.

EASE / CHARACTER       power3.out            GSAP split reveal
EASE / SCROLL          1.001 − 2^(−10t)      Lenis's exponential settle
EASE / LOOP            linear infinite       the marquee
```

## 32.3 Duration

```text
DURATION / INSTANT     ~150ms    transition-colors (Tailwind default)
DURATION / FAST        200ms     FAB enter/exit
DURATION / MEDIUM      350–400ms preview crossfade, preview plate state
DURATION / STANDARD    500ms     arrow nudges, title shifts, segment bars
DURATION / SLOW        700ms     image scale, underline draw
DURATION / ARRIVAL     0.7s      animate-rise
DURATION / CHARACTER   0.85s     GSAP split reveal, stagger 0.016s
DURATION / SCROLL-TO   1.4s      back-to-top
DURATION / AMBIENT     42s       marquee
```

**Inferred rule.** Duration is proportional to the size of the thing moving: 4px arrow → 500ms; full-image scale → 700ms; color → 150ms.

## 32.4 Distance

```text
MOTION / TRAVEL / ANCHOR       16–30px     chrome, eyebrows, colophons
MOTION / TRAVEL / SUBTLE       40–70px     body copy, list rows, signatures
MOTION / TRAVEL / STANDARD     90–120px    hero departure, quote lines
MOTION / TRAVEL / DISPLAY      140–190px   large masked heading reveals
MOTION / TRAVEL / DRIFT-X      200–320px   decorative type, horizontal
MOTION / TRAVEL / IMAGE        70–140px    background image layers
MOTION / TRAVEL / MICRO        4px         hover arrow nudges
MOTION / TRAVEL / PRESS        scale 0.98  active state

MOTION / MOBILE-FACTOR         0.55        px transforms only
```

## 32.5 Parallax

```text
PARALLAX / SUBTLE      ParallaxImage shift 4–5   ·  cards, lead card
PARALLAX / MEDIUM      ParallaxImage shift 6–8   ·  gallery plates (default 8)
PARALLAX / STRONG      scene image y ±70 with scale 1.1–1.18 → 1
PARALLAX / MAX-SHIFT   9%                        ·  hard cap, under the 12% bleed
PARALLAX / ZOOM        1.08 default, mapped [zoom, 1, zoom] across [0, 0.5, 1]

PARALLAX / DEFAULTS
  Parallax distance    60px   (±)
  Drift distance       120px  (±)
  ScrubIn y            48px
  ScrubLine y          115% → 0%
```

## 32.6 Scroll timeline

```text
SCENE / LENGTH / SHORT      2.0    1 screen of pin  (closing scenes, handover off)
SCENE / LENGTH / STANDARD   2.5    1.5 screens      (every fixed scene)
SCENE / LENGTH / MEASURED   2–6    computed from content
SCENE / LENGTH / CAP        6.0

CURTAIN / HOLD              0.2    → wipe speed = 1 / (1 − 0.2) = 1.25× scroll
CURTAIN / OVERLAP           one stage height  = calc(100svh − var(--nav-h))

SCENE / CONTENT-END         max(0.05, 1 − (1 − HOLD) / (length − 1))
                            → ≈0.467 at length 2.5
```

## 32.7 Range vocabulary

```text
RANGE / LABEL          [0, 0.12] – [0, 0.20]        first, narrow
RANGE / HEADING-1      [0.03, 0.15] – [0.06, 0.30]
RANGE / HEADING-2      [0.06, 0.18] – [0.14, 0.40]  overlapping L1 by 60–75%
RANGE / COPY           [0.09, 0.20] – [0.34, 0.62]
RANGE / ITEMS          start 0.20 … all done by 0.70
RANGE / CLOSING        [0.58, 0.86] – [0.60, 1.00]
RANGE / DEPARTURE      [0, 0.80] – [0, 1.00]
RANGE / DRIFT          [0, 1]                        continuous
RANGE / DEADLINE       0.70   ← everything must finish before the next hold
```

## 32.8 Scroll substrate

```text
LENIS / DURATION           0.9
LENIS / WHEEL-MULTIPLIER   1.7    ← raise this whenever the page gets longer
LENIS / TOUCH-MULTIPLIER   1.6
LENIS / SYNC-TOUCH         false  ← never smooth native touch inertia
LENIS / EASING             t => min(1, 1.001 − 2^(−10t))
LENIS / ANCHOR-OFFSET      -80px
LENIS / REDUCED-MOTION     not started at all
```

## 32.9 Load-time stagger

```text
STAGGER / STEP        ~80ms    between adjacent elements
STAGGER / GROUP       ~120–160ms across a group boundary
STAGGER / CHARACTER   0.016s   per glyph
STAGGER / TOTAL       ≤ 1.5s   to the last element's start
```

---

# 33. Animation Implementation Patterns

Seven reusable patterns. Each is stated as purpose / trigger / start / end / scroll relationship / responsive / performance, so it can be reimplemented in any stack.

## 33.1 Pinned scene with a scroll timeline

```text
PURPOSE      Give a full-screen section its own animation timeline without
             adding empty space.
TRIGGER      The section's track entering and leaving the viewport.
START        Track top at viewport top → progress 0.
END          Track bottom at viewport bottom → progress 1.
RELATIONSHIP Linear; remapped so progress reaches 1 at `contentEnd`, reserving
             the tail for the handover wipe.
RESPONSIVE   Identical at every breakpoint. Heights in `svh`, so mobile
             toolbars don't resize the stage.
PERFORMANCE  CSS `position: sticky` — no spacer injection, no layout rewrite,
             no JS per frame for the pin itself.
```

```tsx
<section ref={ref} style={{ height: `${length * 100}svh` }} className="relative">
  <div className="sticky top-[var(--nav-h)] h-[calc(100svh_-_var(--nav-h))] overflow-hidden">
    {/* stage — supply its own layout + an OPAQUE background */}
  </div>
</section>

// progress
const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
const contentEnd = handover ? Math.max(0.05, 1 - (1 - HOLD) / (length - 1)) : 1;
const progress = useTransform(scrollYProgress, [0, contentEnd], [0, 1]);
```

**Gotchas.** `length >= 2` if anything stacks over it. The stage needs an opaque background. Never put the transform on the measured element.

## 33.2 Scroll-scrubbed layer transform

```text
PURPOSE      Map a slice of scene progress onto y / x / scale / rotate / opacity.
TRIGGER      Scene progress entering the layer's `range`.
START        The layer's start values.
END          Its end values, then held (clamped).
RELATIONSHIP Linear within the range, spring-smoothed on output.
RESPONSIVE   px values × 0.55 below 768px; scale/rotate/opacity unchanged.
PERFORMANCE  transform + opacity only. One shared rAF loop for the whole page.
             Opacity is not springed.
```

```tsx
const p  = useTransform(source, range, [0, 1], { clamp: true });
const my = useSpring(useTransform(p, [0, 1], [y[0] * f, y[1] * f]), SPRING);
const mo = useTransform(p, [0, 1], opacity ?? [1, 1]);
const mv = useTransform(mo, v => (v < 0.02 ? "hidden" : "visible")); // tab-order safety
```

**Gotchas.** Outside a scene it must render static and fully visible, so it is safe to reuse. Drive `visibility` from opacity. No CSS animation on the same element.

## 33.3 Masked display-line reveal

```text
PURPOSE      A heading line sliding out of its own mask.
TRIGGER      Scene progress (pinned) or element crossing (flowing).
START        Translated fully below the mask.
END          y = 0.
RELATIONSHIP Scrubbed and reversible. NO opacity pair — the mask hides it.
RESPONSIVE   Offset × 0.55 on mobile; the mask scales with the type.
PERFORMANCE  overflow-hidden + transform. No clip-path.
```

```tsx
<span className="block overflow-hidden pb-[0.14em]">
  <SceneLayer as="span" range={[0.04, 0.30]} y={[150, 0]} className="block">Line</SceneLayer>
</span>
```

**Gotchas.** `pb-[0.14em]` restores descender room the clip would shear. The offset must exceed the line box *plus* that padding, sized against the clamp's **upper** bound. Stagger two lines to overlap by 60–75%.

## 33.4 Parallax image

```text
PURPOSE      An image drifting and settling inside its own frame.
TRIGGER      The frame crossing the viewport.
START        y = −shift%, scale = zoom.
MID          scale = 1 at 50% of the crossing.
END          y = +shift%, scale = zoom again (so reversing rewinds).
RELATIONSHIP Scrubbed both ways, spring-smoothed.
RESPONSIVE   shift × 0.55; the frame ratio is unchanged.
PERFORMANCE  transform on a wrapper, never on the <img>. No filter on a
             moving layer. Explicit `sizes`. `priority` only above the fold.
```

```tsx
<div ref={ref} className="relative overflow-hidden bg-surface-container-low aspect-[4/5]">
  <motion.div className="absolute inset-x-0 -inset-y-[12%]" style={{ y, scale }}>
    <Image fill className="object-cover saturate-[0.94] contrast-[1.03]" sizes="…" />
  </motion.div>
  {scrim && <div aria-hidden className="pointer-events-none absolute inset-0 …" />}
</div>
```

**Gotchas.** Bleed (12%) must exceed max travel (9%). Grade static images only.

## 33.5 Horizontal side-scroll shelf

```text
PURPOSE      Turn vertical scroll into horizontal travel through a row.
TRIGGER      Scene progress inside a pinned stage.
START        x = 0.
END          x = −(row scrollWidth − viewport width).
RELATIONSHIP 1px of page scroll = 1px of travel, up to a 6-screen cap.
RESPONSIVE   Slide widths in vw; travel is measured, so it adapts automatically.
PERFORMANCE  One transform on the row. `will-change: transform`. Measured with
             ResizeObserver + a resize listener. Under reduced motion it becomes
             a native scroll-snap carousel.
```

```tsx
const track  = (el.scrollWidth - window.innerWidth) + (1 - HOLD) * window.innerHeight;
const length = Math.min(6, Math.max(2.5, 1 + track / window.innerHeight));
const x      = useTransform(progress, [0, 1], [0, -travel]);
```

**Gotchas.** Observe both the row *and* the window (a viewport that only got shorter changes length but not width). Map focus back onto page scroll, or keyboard users focus invisible slides. Ship a progress readout — pinning removes the scrollbar cue.

## 33.6 Section handover (the Curtain)

```text
PURPOSE      Make one scene hand over to the next as one continuous move.
TRIGGER      The incoming section's own top edge travelling fold → viewport top.
START        Held at the fold (its natural rise is cancelled).
END          Full stage height of travel completed, landing at the top.
RELATIONSHIP Linear cancel to `hold` (0.2), then eased release over the
             remaining 0.8 — i.e. 1.25× scroll speed.
RESPONSIVE   Identical; the offset is read in px and re-measured on resize.
PERFORMANCE  One transform on an inner element. The measured ref stays static.
             Renders as a plain div under reduced motion.
```

```tsx
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
const y = useTransform(scrollYProgress, [0, hold, 1], [0, hold * vh, 0],
                       { ease: [t => t, easeInOutCubic] });

<div ref={ref} className="relative z-10 -mt-[calc(100svh_-_var(--nav-h))]">
  <motion.div style={{ y }}>{children}</motion.div>
</div>
```

**Gotchas.** Transform an inner element, never the measured one. The opaque background belongs on the inner stage. Everything in the scene above must finish before `hold`. Turn the handover reservation off on the last scene.

## 33.7 Pinned row-walker

```text
PURPOSE      Walk a tall grid row by row while its controls stay fixed.
TRIGGER      Scene progress.
START        y = 0.
END          y = −(strip.scrollHeight − frame.clientHeight)  ← measured.
RELATIONSHIP Linear across measured travel, so the last row lands exactly as
             the scene ends at any breakpoint and any card height.
RESPONSIVE   Grid columns change at md; travel re-measures automatically.
PERFORMANCE  One transform. `will-change: transform`. The row readout updates
             via useMotionValueEvent with a guarded setState — not per frame.
```

**Gotchas.** No element-crossing primitives inside (they freeze). No staggered column tops (rows must align to advance). The measured strip must not be a scroll observer's target.

## 33.8 Load-time arrival (the one non-scrubbed pattern)

```text
PURPOSE      Bring a hero in on load, where no scroll can reveal it.
TRIGGER      Mount.
START        opacity 0, translateY(1.25rem).
END          Resting state, with `both` fill.
RELATIONSHIP None — time-based, 0.7s, standard easing.
RESPONSIVE   Identical.
PERFORMANCE  Pure CSS keyframes. `motion-reduce:animate-none` on every element.
```

```css
--animate-rise: rise 0.7s cubic-bezier(0.4, 0, 0.2, 1) both;
@keyframes rise { from { opacity: 0; transform: translateY(1.25rem); } }
```

**Gotchas.** Never put this on a layer that also drives opacity from a motion value — the CSS animation outranks the inline style and the `both` fill keeps outranking it, so the layer never fades out again. Put it on the content *inside*.

## 33.9 Hover micro-interaction

```text
PURPOSE      Compound, layout-stable feedback on a pointer.
TRIGGER      group hover / focus-visible.
RESPONSES    image scale-[1.04] 700ms · title color ~150ms ·
             arrow opacity 0→1 + translate 4px 500ms ·
             underline scaleX 0→1 origin-left 700ms
RESPONSIVE   Unchanged (pointer-only by nature).
PERFORMANCE  CSS transitions on transform / opacity / color only.
```

**Gotchas.** Reserve space for anything that appears (`border-transparent`, a pre-positioned arrow). Scale the image inside a fixed frame, never the card. Larger elements get longer durations.

---

# 34. Performance Philosophy

## 34.1 GPU-friendly properties only

**Observed.** Every animated property in the system is `transform` (`x`, `y`, `scale`, `rotate`, `scaleX`) or `opacity` — plus `visibility` (discrete, not animated) and `color`/`border-color` on hover. Nothing animates `width`, `height`, `top`, `left`, `margin`, or `padding`.

**Inferred.** This is not incidental — it is what allows ten pinned scenes with layered parallax to run smoothly. **The moment a design animates a layout property, the whole approach becomes unaffordable.**

## 34.2 One scroll listener

**Observed.** Framer's `useScroll` runs a single shared rAF loop for every scroll-linked value on the page, *"so there is never more than one scroll listener."* GSAP's ScrollTrigger is bridged to Lenis's scroll event (`lenis.on("scroll", ScrollTrigger.update)`) so the two rAF loops cannot read the position a frame apart.

**Inferred.** With dozens of scroll-linked values, the number of listeners matters more than the number of animations. **Use a system with a shared loop, and bridge any second system into it rather than letting it run its own.**

## 34.3 Avoiding layout thrashing

**Observed.**

- Measurements happen in `ResizeObserver` callbacks and `resize` listeners — not per frame.
- Both measured scenes observe their content element *and* listen for window resize (the observer catches size changes, the listener catches a viewport that only got shorter).
- The pinned row-walker updates its row readout via `useMotionValueEvent` with a guarded `setState`, so React re-renders only when the row index actually changes — **not every frame**.
- `Curtain` reads `window.innerHeight` once per resize and stores it in state, because `svh` cannot be interpolated.
- Pinning is CSS `sticky`, so no JS runs per frame to hold a stage.
- The removed GSAP pin is documented as having *"injected a spacer and rewritten layout around it"* — the specific thrash this architecture avoids.

**Inferred.** The pattern: **measure on observation, transform on animation, re-render on discrete change.** Never read layout inside an animation frame.

## 34.4 `will-change`, used sparingly

**Observed.** `will-change-transform` appears exactly twice — on the shelf row and on the pinned-rows strip. Both are large containers under continuous transform.

**Inferred.** `will-change` on many elements costs more than it saves (each promoted layer consumes memory). **Apply it only to the one or two largest continuously-transformed containers.**

## 34.5 Filters and transforms don't mix

**Observed**, with a stated reason: the image grade (`saturate-[0.94] contrast-[1.03]`) is applied to static images in the hero, the full-bleed band, and the related rail — but is **omitted on shelf slides**, because *"this one rides a transformed row, and a filter on a moving layer re-rasterizes it every frame."*

**Inferred.** A CSS filter forces re-rasterization on every transform step. **Grade static media; leave moving media ungraded.** This is a genuinely non-obvious performance rule and a visible frame-rate cost when violated.

## 34.6 Image optimization

**Observed.**

- `next/image` with `fill` throughout, behind a custom CMS image loader.
- Hand-written `sizes` for every context: `"40vw"`, `"100vw"`, `"58vw"`, `"86vw"`, `"224px"`, `"(max-width: 768px) 78vw, 42vw"`, `"(max-width: 768px) 50vw, 33vw"`, `"(max-width: 640px) 72vw, (max-width: 768px) 38vw, 22vw"`.
- `priority` on exactly two images: the hero and the first gallery plate.
- Remote patterns restricted to the CMS CDN's image path.
- Tonal placeholder backgrounds on every frame, so an unloaded image is a plate rather than a hole.

**Inferred.** **A hand-written `sizes` per context is the single highest-leverage performance decision in an image-led design.** A missing or wrong `sizes` can download several times more bytes than needed on a full-bleed image.

## 34.7 Lazy loading and priority

**Observed.** Everything except the two `priority` images is lazy by default (Next.js behavior). Below-the-fold scenes therefore load their imagery as the visitor approaches — which works because every frame has a tonal placeholder and a fixed aspect ratio, so nothing shifts.

## 34.8 Animation cleanup

**Observed.** Every effect returns a teardown:

- `ResizeObserver.disconnect()`, `removeEventListener` for resize/scroll/focusin.
- `cancelAnimationFrame(frame)` and `lenis.destroy()`, plus `delete window.__lenis`.
- GSAP: a `cancelled` flag guards the async `document.fonts.ready` callback, then `split.revert()` and `gsap.set(el, { clearProps: "visibility,opacity" })`.
- A module-level `bridged` flag so the Lenis↔ScrollTrigger bridge binds once per session rather than per component.

**Inferred.** In a scroll-driven design, leaked observers and rAF loops compound across route changes and degrade the page silently. **Every measurement and every loop needs a teardown**, and one-time global bridges need a guard.

## 34.9 Data fetching and rendering strategy

**Observed.** The home page fetches its data server-side in a single combined query, revalidated hourly. The product detail route pre-generates static params and metadata on the server. The catalogue is client-side (it is interactive), with a 400ms debounce on search only, and pagination fetches `PAGE_SIZE + 1` to detect a next page without a second count query.

**Inferred.** Motion-heavy pages should not also be fetch-heavy on the client. **Server-render what is static; keep client fetching to the genuinely interactive surface.**

## 34.10 SSR consistency

**Observed.** `useDesktop()` starts `false`, so the server, phones, and the first client render all agree on the calmer value. `SceneLayer` renders static markup when there is no scene above it. GSAP effects use an isomorphic `useLayoutEffect`. The split reveal hides its element before splitting and waits on `document.fonts.ready`, because *"splitting against the fallback face measures the wrong glyph boxes and the line re-flows mid-animation."*

**Inferred.** **Default every motion feature to its off/static state at SSR.** A hydration mismatch in a scroll-linked system shows up as a visible jump on first paint.

## 34.11 Font loading

**Observed.** Three families, all via `next/font/google` with `display: "swap"`. The display face loads a single weight (400) plus italic. The per-character reveal explicitly awaits `document.fonts.ready`.

**Inferred.** A single-weight display face is a performance decision as well as a design one — and any glyph-splitting effect **must** wait for the real face, or it measures and reflows against the fallback.

## 34.12 Performance rules, condensed

1. Animate only `transform` and `opacity`.
2. One scroll listener; bridge any second system into it.
3. Measure in observers, never per frame.
4. Re-render on discrete change, not on every value change.
5. Pin with CSS `sticky` — no JS pinning.
6. `will-change` on the one or two largest moving containers only.
7. Never put a CSS filter on a transformed layer.
8. Hand-write `sizes` for every image.
9. `priority` only above the fold.
10. Tear down every observer, listener, and rAF loop.
11. Default motion features to static at SSR.
12. Wait for fonts before splitting glyphs.

---

# 35. Accessibility & Reduced Motion

## 35.1 The reduced-motion contract

**Observed.** Every motion primitive checks `useReducedMotion()` internally and renders static markup. The stated policy: *"every animated element checks `useReducedMotion()` and renders immediately when reduced motion is preferred."*

What happens when `prefers-reduced-motion: reduce` is set:

| System | Reduced-motion behavior |
|---|---|
| Lenis smooth scroll | **Not started at all.** Native scrolling, native anchor jumps. |
| `SceneLayer` | Renders as a plain element with **no transforms** — fully visible. |
| `Curtain` | Renders as a plain `<div>`; no measurement, no transform. |
| `Parallax` / `Drift` | Plain `<div>` wrapper. |
| `ScrubIn` / `ScrubLine` | Static element / static `<span>`, fully visible. |
| `ParallaxImage` | Frame and image render; the transform style is simply not applied. |
| Side-scroll shelf | Becomes a **native scroll-snap swipe carousel**. |
| Pinned catalogue index | Becomes a normal-flow section with a **sticky filter bar**. |
| Cursor preview | Not rendered. |
| GSAP split reveal | Returns before splitting; the text renders normally. |
| `animate-rise` | `motion-reduce:animate-none` on every element carrying it. |
| Marquee tickers | `motion-reduce:animate-none`. |
| Skeleton pulses | `motion-reduce:animate-none`. |
| Back-to-top | Appears without the enter/exit transition; scrolls with `behavior: "auto"`. |

## 35.2 The principle

**Inferred.** The reduced-motion path is not a degraded page — it is **the same design, statically composed.** Every piece of content is present and fully visible; only the movement is gone. Three specific decisions make that true:

1. **`SceneLayer` renders fully visible when static.** It does not render at 0 opacity waiting for a progress value that will never arrive. A primitive that animates `opacity: [0, 1]` must default to **1**, not 0, when motion is off.
2. **Hijacked scrollers are released, not just slowed.** Lenis is not started at all — *"hijacking the scroller is exactly what someone with vestibular issues has asked us not to do."*
3. **Alternative layouts are provided where the motion *was* the layout.** The shelf and the pinned index both have real static equivalents, not just disabled animation.

**The transferable rule:** for every scroll-driven layout, ask *"what does this look like with zero motion?"* If the answer is "broken" or "empty," the primitive's static default is wrong.

## 35.3 Focus and the tab order

**Observed.**

- `opacity: 0` does not remove an element from the tab order, so `SceneLayer` and `ScrubIn` both drive `visibility` from the same value (`< 0.02 → hidden`), citing WCAG 2.4.11.
- The transformed shelf maps a focused off-stage slide's `offsetLeft` back onto page scroll and drives Lenis there, because a browser cannot scroll a transformed row into view.
- `focus-visible:ring-2 ring-ring ring-offset-2 ring-offset-surface` on UI primitives.
- Index rows fire their preview on `onFocus` as well as `onMouseEnter`.
- Lenis anchors carry `offset: -80` so a jump target doesn't land under the sticky navbar.

**Inferred.** **Pinned and transformed content breaks the browser's native "scroll focus into view" behavior, and that must be repaired explicitly.** This is the main accessibility cost of the whole approach and the easiest to overlook.

## 35.4 Semantics

**Observed.**

- Metadata pairs are real `<dl>` / `<dt>` / `<dd>`.
- Category and step lists are `<ul>` / `<ol>` with `<li>`; the related rail is a `<ul>`.
- The quote is a `<blockquote>`.
- Pagination is `<nav aria-label="Catalogue pages">`.
- Headings are properly ranked (`h1` per page, `h2` per section, `h3` per item).
- Filters are `<button>` with `aria-pressed`.
- The error box is `role="alert"`.
- The result count is `aria-live="polite"`, so a filter change announces its outcome.
- The search input has an `aria-label`.

## 35.5 Decorative content

**Observed.** Every decorative element is hidden from assistive technology: ghost type carries `aria-hidden` + `select-none` + `pointer-events-none`; scrims carry `aria-hidden`; the duplicate marquee track carries `aria-hidden`; the cursor preview is `aria-hidden` with `alt=""` images; progress bars are `aria-hidden` (the mono readout beside them carries the information); the full-bleed band's image has `alt=""`.

**Observed pitfall.** `aria-hidden` on a *custom component* is silently dropped — TypeScript exempts hyphenated JSX attributes from excess-property checks, so it compiles and does nothing. It must go on the rendered element inside.

## 35.6 Color and contrast

**Observed.** Stated target WCAG 2.1 AA — body ≥ 4.5:1, large text ≥ 3:1. Actual ratios (§4.5) are 8:1 to 15.8:1. Color is never the sole differentiator: active filters carry `aria-pressed`, the active progress segment is wider as well as green, and the row readout states its position in text.

## 35.7 Motion-related usability

**Observed.** Every pinned scene reports its own progress, because pinning removes the scrollbar as a position cue (§13.11). Scroll position resets to top on navigation, since `scrollRestoration` is manual — landing mid-composition after a back-navigation would be disorienting.

## 35.8 Accessibility rules for this design language

1. **A motion primitive's static default is fully visible**, never hidden.
2. **Drive `visibility` from any animated opacity** so invisible content is untabbable.
3. **Do not start a scroll hijacker under reduced motion** — release the scroller entirely.
4. **Provide a real static layout** wherever motion *was* the layout.
5. **Repair focus scrolling** inside transformed or pinned containers.
6. **Every pinned scene owes a progress readout.**
7. **All decorative type and scrims are `aria-hidden`** — on the rendered element, not a component.
8. **Announce the result of a filter or search** with `aria-live`.
9. **Keep semantics honest**: `<dl>` for pairs, `<blockquote>` for quotes, `<nav>` for pagination, `aria-pressed` for toggles.
10. **Never let color alone carry state.**

---

# 36. Design Recipe

Build in this order. Each step depends on the ones above it; doing them out of order is what produces a site that has the parts but not the effect.

```text
 1. ESTABLISH THE THREE VOICES
    Pick a high-contrast editorial serif (single weight), a clean UI sans, and a
    monospace. Assign each a permanent job: display / prose / machine data.
    Forbid font-weight utilities on the display face.

 2. LOCK A NINE-COLOR PALETTE
    A warm ground (not gray, not white). One tonal step. Two inks. One rule
    color. One accent + its lighter hover. One inverse ground + its ink.
    Derive every other value with alpha. No gradients except legibility scrims.

 3. RATION THE STRUCTURE
    1px borders, 4px radius cap, zero shadows, zero blur. Decide now that a
    border marks a real object — a data readout or a control — and nothing else.

 4. DEFINE ONE MONO METADATA STYLE
    11px, +0.05em, uppercase, tabular-nums. One size, no scale. Use it for every
    number, label, count, tag, and eyebrow on the site.

 5. SET THE FRAME
    One container (max-w-7xl), one gutter (px-6), one section rhythm (py-24),
    a --nav-h variable, and body { overflow-x: clip }.

 6. BUILD THE SCENE PRIMITIVE
    A section of height N × 100svh containing a sticky stage of
    calc(100svh - nav). Publish 0→1 progress to descendants. Reserve the
    handover tail inside the primitive.

 7. BUILD THE LAYER PRIMITIVE
    Maps a slice of scene progress onto y / x / scale / rotate / opacity.
    Springs transforms, not opacity. Damps px by 0.55 below 768px. Renders
    fully visible and static when there is no scene or motion is reduced.
    Drives visibility from opacity.

 8. BUILD THE MASKED LINE
    overflow-hidden + 0.14em bottom padding + a translating inner span.
    Offset sized against the clamp's upper bound.

 9. ADD SMOOTH SCROLL
    Inertial scrolling with a raised wheel multiplier (~1.7). Do not smooth
    touch. Do not start it at all under reduced motion. Route imperative
    scrolls through it.

10. COMPOSE THE FIRST SCENE — THE HERO
    Asymmetric split, oversized headline with a hand-broken indented second
    line, a colophon of four metadata pairs, one image at a full-height column.
    It ARRIVES on load (CSS stagger, ~80ms steps, ≤1.5s total) and DEPARTS on
    scroll (counter-directional, no fade on anything you want visible on the
    way back up).

11. COMPOSE THE REMAINING SCENES
    For each: assign every element to background / atmosphere / subject /
    chrome. Then choreograph — eyebrow first, heading lines overlapping 60–75%,
    copy, staggered items finishing by 0.70, closing block last. One element
    stays still. Background drifts horizontally across [0, 1].

12. VARY THE SURFACES
    Two or three paper scenes, then a contrast scene. Reserve your inverse and
    accent surfaces for your two most important messages.

13. BUILD THE HANDOVER
    Overlap every section by one stage height. Wrap each in a Curtain that
    holds at the fold to 0.2, then wipes with an eased release. Give every
    stage an opaque background. Turn the reservation off on the last scene.

14. ADD ONE HORIZONTAL MOVE
    A measured side-scroll shelf, 1px scroll = 1px travel, capped at 6 screens,
    ending in a terminal "see everything" panel, with a progress rule.
    Degrades to a native snap carousel under reduced motion.

15. ADD ONE ATMOSPHERIC DEVICE
    Repeated display type at 19–30vw, 5–7% opacity, drifting horizontally
    against the content, aria-hidden, inside overflow-hidden. Reverse its
    direction on one scene.

16. ADD MICRO-INTERACTIONS
    Compound hover: image scale 1.04 / 700ms, title color, arrow nudge 4px /
    500ms, underline scaleX / 700ms. Larger elements slower. Reserve space so
    nothing reflows. Press = scale 0.98.

17. INSTRUMENT EVERYTHING YOU HIJACKED
    Progress rules, row readouts, "swipe" hints, peeking slides. In the mono
    voice, so the instrumentation reads as character.

18. DESIGN THE DEAD ENDS
    Empty, error, last page, end of rail, 404 — each gets display type, a
    plain first-person sentence, and at least one forward path.

19. TUNE SCROLL DISTANCE
    Each scene should compose in 2–4 seconds at a normal scroll pace. Adjust
    `length`, never the ranges. Verify no screen of scroll has nothing changing
    on it. Raise the wheel multiplier as the page grows.

20. VERIFY THE REDUCED-MOTION PAGE
    Turn the OS setting on. Every piece of content must be present and visible.
    Nothing half-revealed. No hijacked scroller. Real static layouts where
    motion was the layout.

21. DELETE
    Remove every border that doesn't mark an object, every shadow, every
    gradient that isn't a scrim, every effect that doesn't reveal / establish
    depth / report state / respond to input.

22. POLISH THE JOINS
    Scroll every transition slowly in both directions. Look for: blank stages
    crossing the screen, content still arriving as it's covered, velocity jumps,
    flickering seams, and anything that doesn't reverse cleanly.
```

---

# 37. How To Apply This To A Completely Different Website

## 37.1 Design DNA vs website-specific implementation

**Design DNA — transfers wholesale:**

```text
✓ The three-voice type system and its assignment rule
✓ Extreme scale ratios with no intermediate sizes
✓ Hierarchy from scale + family, never weight
✓ Hand-broken, indented, italic-accented two-line headings
✓ A warm nine-color palette with alpha-derived tints
✓ Rationed structure: 1px, 4px, no shadow, no gradient
✓ The one fixed mono metadata style
✓ A constant frame (one container, one gutter, one section rhythm)
✓ Composition-first local grids over a global column grid
✓ Asymmetric container ratios; baseline/bottom alignment; nothing centered
✓ The scene primitive: fixed stage + tunable timeline
✓ The four-band layer model and differential travel
✓ Scrubbed, reversible motion; one play-once moment at the top
✓ The section handover: overlap + hold + eased wipe
✓ Counter-directional composition
✓ One anchor element per scene
✓ Atmospheric drifting display type
✓ Compound, layout-stable micro-interactions
✓ Instrumentation wherever an affordance was altered
✓ 0.55 mobile damping in the primitives, identical choreography
✓ Reduced-motion statics that are complete, not degraded
✓ Designed dead ends
```

**Website-specific implementation — do NOT transfer:**

```text
✗ Seven home sections in that order
✗ The (01)–(06) numbering count
✗ "Barely Fairy", crochet vocabulary, ₱ prices, the maker's first-person voice
✗ The specific decorative phrases ("made by hand ·", "stitch ·")
✗ Product / category as content types; the CMS schema
✗ A filterable catalogue with price bands
✗ The 4/5 house image ratio, if the new content's media is a different shape
✗ The forest-green accent, if the brand has a color
✗ Instrument Serif specifically (any high-contrast editorial serif works)
✗ Exact clamp values (they were tuned to these words at these lengths)
✗ Exact scene lengths (they were tuned to this content volume)
✗ The two-item navigation, if the new site genuinely has five destinations
✗ The hero's 44/36 split, if there is no single hero image
```

**The test.** If a decision answers *"how should this feel and behave?"* it is DNA. If it answers *"what is on this page?"* it is implementation.

## 37.2 Worked example: a developer portfolio

| Barely Fairy | Developer portfolio | What transfers |
|---|---|---|
| Hero: name, claim, latest piece | Name, role, one project shot | Asymmetric split, oversized headline, colophon, arrive-on-load / depart-on-scroll |
| Colophon: `Studio / Method / Batch / Orders` | `Based / Focus / Stack / Status` | Four `<dl>` pairs, mono, one rule |
| `(02)` origin quote on near-black | Positioning statement / philosophy | Line-by-line masked reveal on a contrast surface, ~30 words |
| Full-bleed product photo + "stitch" | A hero screenshot / terminal / diagram + one word | Full-bleed band as punctuation, unnumbered |
| `(03)` selected pieces shelf | Selected projects shelf | Measured side-scroll, terminal "all projects" slide, progress rule |
| `(04)` category index with cursor preview | Capabilities / stacks index, or a writing archive | Index rows, hover shift + underline wipe + cursor preview |
| `(05)` process 01/02/03 | How I work / engagement model | Three-cell step grid, staggered in time *and* distance |
| `(06)` green CTA band | Contact band | Accent surface, 160px statement, serif link with an underline wipe |
| Catalogue: filterable grid | All projects / all writing | Pinned index, text-link filters, lead cell, URL-driven state |
| Product detail | Case study | Normal flow (not pinned), masthead + spec strip, 7/5 sticky split, related rail, closing band |
| `Family / Price / Lead time / Method` | `Role / Stack / Year / Team` | The spec strip verbatim, contents swapped |
| Price in display serif | A metric, a year, or a version in display serif | Promoting one figure to display type |
| Prices, counts, `01`–`09` | Years, versions, commit counts, read times | Mono `tabular-nums`, zero-padded |
| "Ask me for something custom" | "Tell me what you're building" | First-person dead-end exits |

## 37.3 Other content shapes

**A writing-led site (no imagery).** Drop the full-bleed band and the parallax images. Compensate by (a) raising the ghost-type opacity toward 0.07 and using it more often, (b) adding one more contrast-surface scene, and (c) leaning harder on the pull-quote scene pattern — it is already an image-free full-screen composition. The index-row component becomes the archive.

**A product/SaaS marketing site.** Keep everything except the register of the copy. The risk is that feature grids reassert themselves — resist by using **index rows instead of feature cards**, and by giving each of the three most important claims a full scene rather than a card. Keep the accent strictly for state.

**An agency/studio site.** Nearly a direct port. The shelf becomes the client work; the category index becomes services; the process scene stays as-is. Add scenes rather than adding density.

**A dense app or dashboard.** Do not port the scene system — it is for narrative and browsing, not for tools. Port instead: the palette, the three voices, the mono metadata style, the rationed borders, the 4px radius, the borderless-card rule, the data-readout table, and the micro-interaction discipline. That subset is exactly what the underlying design system was originally built for.

## 37.4 Transfer procedure

```text
1. INVENTORY the new site's content: every page, section, and content type.
2. CLASSIFY each page as NARRATIVE (scene-based) or READING (normal flow).
3. CHOOSE 4–7 narrative beats. Each gets a full scene. Cut the rest or fold
   them into a detail page.
4. MAP each beat to the closest pattern in §37.2, then adapt.
5. ASSIGN a surface to each scene, alternating paper and contrast.
6. REPLACE the palette's accent with the brand's, keeping the ground warm and
   the accent scarce.
7. PICK the type trio; keep the display face single-weight.
8. RE-TUNE the clamps against the actual words — headline length changes the
   right maximum.
9. WRITE the metadata: eyebrows, colophon pairs, index labels, empty-state
   copy. This is where the personality budget goes.
10. BUILD the primitives first (§36 steps 6–8), then compose.
11. CHOREOGRAPH each scene with the standard six-slot order (§15.1).
12. TUNE lengths until each scene composes in 2–4 seconds.
13. VERIFY reduced motion, mobile, and keyboard.
14. DELETE anything that doesn't reveal, deepen, report, or respond.
```

## 37.5 The three ways this transfer usually fails

**Inferred**, and worth stating plainly:

1. **Copying the statics without the motion.** You get an austere brochure. The minimalism is only justified *because* the temporal layer is rich.
2. **Copying the motion without the restraint.** You get a noisy site. The choreography is only legible *because* nothing else on screen competes.
3. **Copying the sections instead of the system.** You get a crochet-shop layout with portfolio words in it. Take the scene primitive, the four-band model, and the handover — not the seven-section sequence.

---

# 38. AI Implementation Instructions

> **This document defines a design language, not a content architecture.** When applying it to another project, preserve that project's existing functionality, routes, data, and content hierarchy, and translate the visual and interaction principles into that context. You are re-skinning and re-choreographing, not rebuilding the information architecture.

## 38.1 Rules, in priority order

**1. Inspect the existing project first.**
Read its routes, components, styling approach, content types, and existing motion. Identify what it *is* before deciding what it should look like. Do not begin writing styles before you can name every page and section that exists.

**2. Classify every page as NARRATIVE or READING before touching it.**
Narrative pages (home, about, landing) get pinned scenes. Reading pages (case studies, docs, articles, dense forms, dashboards) stay in normal flow with element-crossing motion. **Pinning a reading page is a failure, not an upgrade.**

**3. Do not copy section layouts.**
Never reproduce "hero → quote → image band → shelf → index → process → CTA" because this document lists it. Map the *target project's own* beats onto the patterns.

**4. Preserve the new project's content hierarchy.**
If the target has five nav destinations, it keeps five. If it has a required form, the form stays. Do not delete content to make a composition work — cut *scenes*, not information.

**5. Build the primitives before composing anything.**
In this order: `Scene`, `SceneLayer`, the masked line, then smooth scroll. Composing scenes before the primitives exist produces per-section one-off animation code, which is exactly the divergence this system prevents.

**6. Apply the typography philosophy literally.**
Three families, one job each. Single-weight display face — and never a font-weight utility on it. `clamp()` with tight leading (0.88–0.92) and negative tracking for display. One fixed 11px mono metadata style with `tabular-nums`. No uppercase headings. Italic only as a structural accent.

**7. Apply the spatial philosophy literally.**
One container, one gutter that never changes, `svh` inside stages and rem in flow, reading measure capped ~28rem, asymmetric container ratios, baseline alignment, nothing centered.

**8. Make every scroll animation scrubbed and reversible.**
Replace every `whileInView`, `once: true`, `IntersectionObserver`-triggered, or CSS-`animation`-on-scroll pattern with a scroll-progress mapping. **Exactly one play-once moment is allowed, at the top of the page.**

**9. Assign every element to a depth band before animating it.**
Background / atmosphere / subject / chrome. The band determines travel distance, direction, and arrival order. Never animate a whole section as one unit.

**10. Choreograph with the standard order.**
Eyebrow (0→~0.15) → heading line 1 → heading line 2 (overlapping L1 by 60–75%) → copy → staggered items (all finished by 0.70) → closing block. Background drifts across [0, 1]. One element stays still.

**11. Normalize every data-driven stagger against item count and a deadline.**
Never a fixed per-item increment on a list whose length can change.

**12. Put responsive damping in the primitives, never at the call site.**
One factor (0.55) applied to px transforms only. Do not damp scale, rotate, opacity, or percentage translations. Never add `md:`-prefixed motion values where a component is used.

**13. Preserve the same choreography on mobile.**
Same layers, same order, same ranges, same directions. The only effect you may drop is one that requires hardware the device lacks (a cursor). A breakpoint sizes motion; only `prefers-reduced-motion` removes it.

**14. Ensure sufficient scroll distance, and verify none of it is dead.**
Each scene should compose in 2–4 seconds at a normal pace. Tune `length`, not ranges. **Every screen of scroll must have something changing on it.** Turn the handover reservation off on any scene with nothing stacked after it.

**15. Build the handover, not gaps.**
Overlap sections by one stage height, hold the incoming one at the fold, ease the release, give every stage an opaque background, and never put a border between two scenes.

**16. Make the reduced-motion page complete.**
Every primitive's static default is *fully visible*. Do not start the smooth-scroll library. Provide real static layouts wherever motion was the layout. Test with the OS setting on before declaring the work done.

**17. Repair focus and the tab order.**
Drive `visibility` from any animated opacity. Map focus inside transformed containers back onto page scroll. Keep `focus-visible` rings.

**18. Instrument anything you hijacked.**
A pinned scene owes a progress readout. A rail owes a peek and a hint. A filter owes an `aria-live` count.

**19. Avoid generic templates — actively.**
Read §30 before you finish and check each item. In particular: no uniform card grid without a break, no bordered/shadowed cards, no rule between sections, no centered text blocks, no chips, no pills, no gradients, no `dark:` variants, no everything-fades-up.

**20. Avoid excessive effects.**
Every animation must reveal content, establish depth, report state, or respond to input. If it does none of those, delete it. One atmospheric device. One horizontal move. No custom cursor, magnetic buttons, tilt cards, or hover sounds.

**21. Prioritize composition and hierarchy over effects.**
If a scene is not composed — one dominant object, one small readout, deliberate whitespace, an asymmetric ratio — no amount of motion will save it. Get it right static first, then choreograph.

**22. Write the metadata copy deliberately.**
Eyebrows, colophon pairs, index labels, empty states, error states. First person, plain-spoken, specific. This is where the personality lives; leaving it as defaults undoes the rest.

**23. Test both breakpoints and both motion modes before reporting completion.**
Desktop and mobile; motion on and reduced. Scroll every transition slowly in **both directions**.

**24. Polish the joins last.**
Look for blank stages crossing the screen, content still arriving as it is covered, velocity jumps at a release, flickering seams (a transform on a measured element), and anything that does not reverse cleanly.

## 38.2 Do-not-do list for an implementing agent

```text
✗ Do not add a global 12-column grid and lay every section out in it.
✗ Do not add a shadow, a gradient (except a legibility scrim), or a blur.
✗ Do not raise the radius above 4px, or introduce a pill.
✗ Do not put a font-weight utility on the display face.
✗ Do not build a scale for the mono metadata style.
✗ Do not use element-crossing primitives inside a pinned stage.
✗ Do not pin with a scroll library. Pin with CSS sticky.
✗ Do not transform an element that a scroll observer measures.
✗ Do not add a second animation library without a written justification.
✗ Do not put a CSS filter on a transformed layer.
✗ Do not smooth touch scrolling.
✗ Do not put a CSS entrance animation on a layer that also drives opacity
  from a motion value.
✗ Do not use `vh` where a stage height is involved. Use `svh`.
✗ Do not remove motion on mobile.
✗ Do not leave a primitive's static default at opacity 0.
✗ Do not introduce a dark mode unless the user asks; the palette is light-only
  and every scrim and ghost-type opacity is tuned for it.
✗ Do not centre content to "balance" a scene. Balance by mass and baseline.
```

## 38.3 Order of work

```text
PHASE 1 — TOKENS       palette, type trio, mono metadata style, radius, borders,
                       spacing frame, --nav-h
PHASE 2 — PRIMITIVES   Scene, SceneLayer, masked line, Curtain, ParallaxImage,
                       element-crossing set, smooth scroll
PHASE 3 — STATIC       compose every scene with no motion at all. Verify
                       hierarchy, asymmetry, density alternation, surface
                       sequence. This is the checkpoint most likely to be
                       skipped and most likely to be the actual problem.
PHASE 4 — CHOREOGRAPH  assign depth bands, write ranges, tune distances
PHASE 5 — HANDOVER     overlap, curtains, opaque stages, lengths
PHASE 6 — DETAIL       hover states, instrumentation, dead ends, metadata copy
PHASE 7 — VERIFY       reduced motion, mobile, keyboard, both scroll directions
PHASE 8 — DELETE       everything that fails the four-purpose test
```

## 38.4 How to report progress

State which phase you are in, which scenes are composed, and what remains. If a target-project constraint conflicts with this document — a required dense form, a five-item nav, a brand color that must be prominent — **say so and follow the target project's requirement**, noting the deviation. This document is a design language, not a specification that outranks the project it is applied to.

---

# 39. Design Quality Checklist

## Visual

- [ ] Does the site feel custom-designed rather than assembled from a template?
- [ ] Is typography the dominant visual element on most screens?
- [ ] Is there at least a 5:1 size ratio between the largest and smallest type in each composition, with **no intermediate sizes** bridging them?
- [ ] Is the display face single-weight, with no font-weight utility applied to it?
- [ ] Are headings hand-broken into deliberate lines, with the second indented?
- [ ] Is display leading below 1.0 and tracking negative?
- [ ] Is there exactly one fixed mono metadata style, used everywhere?
- [ ] Is the ground warm rather than gray or white?
- [ ] Does the accent color appear **only** on state (action, active, hover, progress)?
- [ ] Is every tint derived by alpha rather than by a new hue?
- [ ] Are there zero shadows (or exactly one, with a stated reason)?
- [ ] Are there zero gradients that aren't legibility scrims?
- [ ] Does the radius cap at 4px, with no pills?
- [ ] Is there roughly **one border per screen**, marking a real object?
- [ ] Are cards borderless?
- [ ] Is there intentional negative space — a narrow measure inside a wide container, a reserved column?
- [ ] Is nothing centered?
- [ ] Are unequal elements aligned on baselines or bottom edges?
- [ ] Are compositions asymmetric by **container ratio** rather than by rotation or offset?
- [ ] Does each scene have one dominant object and one small readout?
- [ ] Is there visual tension — one element defying the scene's dominant axis?
- [ ] Are the sections visually distinct (different stage layouts, different surfaces)?
- [ ] Do surfaces alternate — two or three neutral scenes, then a contrast scene?
- [ ] Are the contrast surfaces reserved for the two most important messages?
- [ ] Does the density alternate, with no two dense scenes adjacent?
- [ ] Does it read as a document with an author — numbered sections, a colophon, first-person voice?

## Motion

- [ ] Is every scroll animation **scrubbed** — position determines state?
- [ ] Does scrolling up reverse the composition exactly?
- [ ] Does stopping leave everything mid-state, with nothing snapping?
- [ ] Is there exactly one play-once animation, at the very top of the page?
- [ ] Is every element assigned to a depth band (background / atmosphere / subject / chrome)?
- [ ] Do different bands travel different distances?
- [ ] Do at least two elements per scene travel in **opposite directions**?
- [ ] Does the atmosphere layer move perpendicular to the content?
- [ ] Does exactly one element per scene stay (nearly) still?
- [ ] Do heading lines overlap by 60–75% rather than firing sequentially?
- [ ] Do all staggered items finish before the next section's hold (~0.70)?
- [ ] Is every data-driven stagger normalized against item count?
- [ ] Are transforms spring-smoothed and opacity not?
- [ ] Is there one easing curve, with exceptions only where physics differs?
- [ ] Are sections overlapped and handed over, rather than butted together?
- [ ] Is the wipe release eased, with no velocity jump?
- [ ] Is the handover reservation off on the last scene?
- [ ] Does the scroll distance feel substantial without any dead screens?
- [ ] Does each scene compose in 2–4 seconds at a normal scroll pace?
- [ ] Is the wheel multiplier raised to match the page length?
- [ ] Does every pinned scene report its own progress?
- [ ] Is there exactly one animation library (plus at most one scoped exception)?
- [ ] Is pinning done with CSS sticky?
- [ ] Are animations subtle in distance and dramatic only in choreography?

## Mobile

- [ ] Is the choreography byte-identical to desktop — same layers, order, ranges, directions?
- [ ] Are only px transforms damped, by a single factor in the primitives?
- [ ] Are scale, rotate, opacity, and percentage translations left undamped?
- [ ] Are there no motion values overridden at any call site?
- [ ] Is the only dropped effect one that requires absent hardware?
- [ ] Do the gutter and section rhythm remain unchanged?
- [ ] Do internal gaps relax rather than the frame changing?
- [ ] Is the mobile layout **reordered** where needed, not merely collapsed?
- [ ] Are duplicated values suppressed where two columns became one?
- [ ] Are stage heights in `svh`, not `vh`?
- [ ] Do rails use sub-100vw slides plus `scroll-px` matching the gutter?
- [ ] Is there **zero** horizontal overflow?
- [ ] Is touch scrolling left unsmoothed?
- [ ] Does every image carry a hand-written `sizes`?
- [ ] Is the experience still immersive rather than a flattened fallback?

## Accessibility

- [ ] With `prefers-reduced-motion` on, is **every** piece of content present and fully visible?
- [ ] Is nothing left half-revealed?
- [ ] Is the smooth-scroll library not started at all?
- [ ] Are there real static layouts wherever motion was the layout?
- [ ] Is `visibility` driven from every animated opacity?
- [ ] Is focus repaired inside transformed or pinned containers?
- [ ] Are focus rings visible everywhere?
- [ ] Are all decorative elements `aria-hidden` **on the rendered element**?
- [ ] Do filters/toggles carry `aria-pressed` (or `aria-current`)?
- [ ] Do filter and search results announce via `aria-live`?
- [ ] Are semantics honest — `<dl>`, `<blockquote>`, `<nav>`, ranked headings?
- [ ] Is body contrast ≥ 4.5:1 and large text ≥ 3:1?
- [ ] Does color never carry state on its own?
- [ ] Does every hover that conveys information have a focus equivalent?

## Performance

- [ ] Are only `transform` and `opacity` animated?
- [ ] Is there a single scroll listener / shared rAF loop?
- [ ] Are all measurements in observers rather than per frame?
- [ ] Does any per-frame value avoid triggering React re-renders?
- [ ] Is `will-change` limited to the largest one or two moving containers?
- [ ] Is there no CSS filter on any transformed layer?
- [ ] Is `priority` limited to above-the-fold images?
- [ ] Does every observer, listener, and rAF loop have a teardown?
- [ ] Do motion features default to static at SSR?
- [ ] Does any glyph-splitting effect wait for `document.fonts.ready`?

## Quality

- [ ] Does anything look like a generic template?
- [ ] Are there unnecessary effects — anything that doesn't reveal, deepen, report, or respond?
- [ ] Are the spacing rules consistent, resolving to one base unit?
- [ ] Are there animations that feel random or unmotivated?
- [ ] Are there sections that feel visually dead?
- [ ] Does every major visual element have a purpose?
- [ ] Does any state change cause a layout reflow?
- [ ] Do larger elements animate more slowly than smaller ones?
- [ ] Is every dead end — empty, error, last page, end of rail, 404 — designed, with a forward path?
- [ ] Is the metadata copy written rather than defaulted?
- [ ] Scrolling every transition slowly in both directions: any blank stages, cut-off arrivals, velocity jumps, or flickering seams?

---

# 40. Final Design DNA Summary

```text
════════════════════════════════════════════════════════════════════════
DESIGN DNA — quick reference
════════════════════════════════════════════════════════════════════════

CORE PRINCIPLE
  Be minimal in the static layer. Be experimental in the temporal layer.
  The restraint is what makes the motion legible; the motion is what makes
  the restraint feel like confidence rather than emptiness.

VISUAL
  Editorial-brutalist on warm archival paper. Structure over decoration.
  Rectangles, 1px rules, 4px corners, no shadows, no gradients, no blur.
  One decorative primitive: oversized display type at 5–7% opacity.
  Depth is tonal steps + borders + differential motion. Never a shadow.

TYPOGRAPHY
  Three voices, one job each:
    display  high-contrast editorial serif, 400 only  → statements
    sans     clean UI sans                            → prose
    mono     11px / +0.05em / uppercase / tabular      → all machine data
  Hierarchy from scale + family, never weight. 5:1 to 14:1 ratios with no
  intermediate sizes. Display: clamp() to 128–192px, leading 0.88–0.92,
  tracking -0.03em. Lines hand-broken; second line indented 8–10vw and italic.
  Reading measure capped at ~28rem. Uppercase belongs to the machine voice only.

LAYOUT
  Full-bleed atmosphere, measured content. One container (1280px), one gutter
  (24px) that never changes, one section rhythm (96px). svh inside stages, rem
  in flow. Composition-first local grids, not a global column grid.
  Asymmetric container ratios (7/5, 44/36). Baseline and bottom-edge alignment.
  Nothing centered. One dominant object per screen, paired with one small readout.

COLOR
  Nine colors. Warm ground #FCF9F4, one tonal step #F6F3EE, ink #1C1C19 /
  #434843, rule #C3C8C1, accent #2E3E32 / #455548, inverse #31302D / #F3F0EB.
  Every other value derived by alpha. Contrast at two extremes and nothing
  between. The accent marks state only — never decoration. No dark mode.
  Gradients exist only as legibility scrims, derived from the inverse token.

MOTION
  Scrubbed and reversible: scroll position determines visual state.
  Exactly one play-once moment, at the top of the page.
  A section is a scene — a fixed stage (100svh − nav) inside a tunable track
  (2–6 × 100svh). Distance buys duration, never empty space.
  Four depth bands with distinct travel: background (70–320px, + scale) /
  atmosphere (200–320px, perpendicular) / subject (90–190px) / chrome (16–30px).
  One element per scene stays still. Two travel in opposite directions.
  Transforms spring-smoothed (190/38/0.28); opacity never springed.
  One easing curve: cubic-bezier(0.4, 0, 0.2, 1).
  One animation library, with one documented exception.

PARALLAX
  Background = largest travel, and the only layer that scales.
  Decoration  = large travel, perpendicular axis, one scene reversed.
  Images      = medium; bleed (12%) always exceeds travel (≤9%).
  Typography  = masked reveals sized to clear their own mask.
  Chrome      = smallest travel; the anchor everything else is measured against.

TRANSITIONS
  Sections overlap by exactly one stage height. Each is held at the fold until
  the scene above finishes, then wiped up at 1.25× scroll speed with an eased
  release. The wipe is the entrance and the exit — never animate both.
  Every stage carries an opaque background. Never a border between two scenes.
  The last scene reserves no handover tail.

INTERACTION
  Compound and layout-stable. Larger elements move slower: image scale 1.04 /
  700ms, underline draw 700ms, title shift 500ms, arrow nudge 4px / 500ms,
  color ~150ms, press scale 0.98. States reserve their own space so nothing
  reflows. One pointer-only flourish per page, at most. No custom cursor.
  Every altered affordance gets a designed readout in the mono voice.

RESPONSIVE
  Same design language, same choreography, adapted distances.
  One structural breakpoint (768px), shared by CSS and JS. sm restores
  metadata; lg handles the two things that need real width; clamp() does
  the rest. The frame never changes — only internal gaps relax.
  Mobile damping: ×0.55 on px transforms only, inside the primitives.
  Reorder for mobile; never merely collapse.

ACCESSIBILITY
  Reduced motion yields the same design, statically composed — every primitive
  defaults to fully visible, the scroll hijacker never starts, and real static
  layouts replace motion-as-layout. Visibility is driven from animated opacity.
  Focus is repaired inside transformed containers. Decorative type is
  aria-hidden on the rendered element. Nothing relies on color alone.

PERSONALITY
  A document with an author. Numbered sections. A colophon of term/value
  pairs. Zero-padded catalogue numbers. Plain-spoken first-person copy,
  including in empty and error states. Precise without being cold — the
  precision lives in the structure, the warmth in the voice.
  Personality is spent on labels, eyebrows, and dead ends, not on ornament.

THE FOUR-PURPOSE TEST
  Every animation must reveal content, establish depth, report state, or
  respond to input. If it does none of those, delete it.

════════════════════════════════════════════════════════════════════════
```
