> ## ⚠ SUPERSEDED — historical record only
>
> **This document describes a build that no longer exists.** It specifies a warm-paper editorial
> site (`#FCF9F4` ground, Signal Blue rationed to CTA/progress, nine scenes, no glows or
> gradients). That site was built, and then deliberately replaced with a dark, immersive,
> concert-styled site in four beats: Hero → Services → Where we work → Footer.
>
> **See `DIRECTION.md` for the current direction.** Do not implement from this file — §20 (colour),
> §25 (motion anti-patterns), §33 (animation stack), §40 (visual rhythm) and §44 (anti-template
> checklist) are all now inverted or obsolete.
>
> Two things here are still true and still binding:
> - **§34 — Content Rules.** The design can be experimental, the claims cannot be.
> - **§37/§38 — content provenance**, as recorded in `docs/inventory.md`.

---

# Audio Visual Nation — Awwwards-Style Landing Page Revamp
## `PLAN.md`

> **Project:** Audio Visual Nation (AVN) landing-page revamp  
> **Reference website:** https://audiovisualnation.com/  
> **Primary design references:** `AUDIO_VISUAL_NATION_DESIGN_SYSTEM.md` + `AWWWARDS_DESIGN_SYSTEM.md`  
> **Direction:** Awwwards-level editorial / cinematic / technical audiovisual experience  
> **Goal:** Transform the current service-heavy AVN homepage into a premium, image-led, scroll-driven experience without losing clarity, credibility, or conversion intent.

---

# 1. Project Intent

The new Audio Visual Nation landing page should not feel like a conventional AV staffing company website.

It should feel like entering a **live production environment**.

The page must communicate:

- scale
- technical precision
- production confidence
- experienced crews
- visual spectacle
- calm execution under pressure
- nationwide capability
- professional event support

The key creative tension is:

> **The static layer is disciplined and editorial. The temporal layer is cinematic and experimental.**

This follows the Awwwards system's central principle of using restraint in the static design while putting richness into scale, composition, scroll choreography, and image movement.

The AVN revamp should therefore avoid the usual:

- generic corporate hero
- rounded SaaS cards
- gradient-heavy backgrounds
- icon grids
- stock-photo mosaics
- repetitive fade-up animations
- excessive CTA buttons
- "three-column services" templates
- blue corporate UI everywhere

Instead, it should feel like a **production reel translated into an interactive editorial website**.

---

# 2. Source of Truth

The implementation must be based on these two design documents.

## 2.1 `AUDIO_VISUAL_NATION_DESIGN_SYSTEM.md`

This is the **brand-specific visual system**.

Use it for:

- AVN color palette
- AVN-specific accent behavior
- typography
- surface hierarchy
- spacing
- shape language
- component vocabulary
- AVN visual identity
- technical/editorial brand character

The customized AVN palette is intentionally restrained:

```text
Ground              #FCF9F4
Ground step         #F6F3EE
Ink                 #1C1C19
Muted ink           #434843
Rule                #C3C8C1
Signal blue         #315CFF
Signal blue hover   #4B6FFF
Inverse ground      #31302D
Inverse ink         #F3F0EB
Blue on dark        #A9B8FF
Soft blue           #DCE3FF
```

### Important

The Signal Blue is **not** a decorative brand wash.

It is a signal:

- CTA
- active state
- progress
- interaction
- selected state
- important technical marker

Do not make the entire page blue.

---

## 2.2 `AWWWARDS_DESIGN_SYSTEM.md`

This is the **experience and interaction system**.

Use it for:

- full-screen scenes
- pinned sections
- scroll-scrubbed animation
- layered parallax
- scene transitions
- oversized typography
- asymmetric composition
- image choreography
- editorial type treatment
- mobile motion
- responsive behavior
- interaction philosophy
- accessibility
- reduced-motion behavior
- performance rules

The Awwwards system specifically establishes:

> **Minimal in the static layer. Experimental in the temporal layer.**

That principle is mandatory for this project.

---

# 3. Current AVN Content Foundation

The current AVN website positions the company around professional AV crews and staffing, with services covering audio, video, lighting, stage setup, cameras, LED walls, projection, technical direction, project management, stagehands, and related specialist roles.

The homepage's existing promise centers on **trained AV crews, nationwide flexibility, and seamless event execution**.

The current website also presents a clear before/after value proposition:

### Without professional AV staffing

- Problem-ridden events
- Micromanaging crews
- Inexperienced technicians
- Stress and uncertainty
- Late/disorganized load-in/load-out

### With AVN

- Seamlessly executed events
- Professional, experienced crews
- Last-minute requests handled
- Less stress
- Organized load-in/load-out

The revamp should preserve this business truth, but express it through **visual storytelling rather than conventional feature cards**.

Current AVN service categories include:

- Audio Engineering
- Video Production
- Lighting Design
- Stage Setup
- AV Tech / Set Strike
- Camera Operation
- Scenic / Master Carpentry
- Computer Network / Computer Technician
- LED Wall Technology and Programming
- Lighting Engineering
- Labor Coordination
- Project Management
- Projection / PowerPoint
- Technical Direction
- Stagehand Support
- Playback / Digital Media
- Video Engineering
- Working Lead
- Specialist production roles

The homepage should not attempt to expose every role immediately.

The landing page should communicate the **capability system**, then allow deeper exploration through a service directory or secondary pages.

---

# 4. Core Creative Concept

## "THE SHOW DOESN'T RUN ITSELF."

The creative direction should position AVN as the technical force behind the spectacle.

The audience sees:

- the stage
- the lights
- the LED wall
- the camera
- the crowd
- the projection
- the finished event

But AVN is about the people and systems making all of that work.

The website should visually move between:

**spectacle → infrastructure → people → precision → execution → result**

This gives the landing page a narrative rather than a collection of sections.

---

# 5. Landing Page Narrative

Recommended high-level sequence:

```text
01 — ARRIVAL
    Hero / production spectacle

02 — THE PROMISE
    Seamlessly executed events

03 — THE SCALE
    AVN capability / nationwide coverage

04 — THE CREW
    People behind the production

05 — THE SYSTEM
    Audio / Video / Lighting / Stage / LED / Technical

06 — UNDER PRESSURE
    Reliability + high-profile event credibility

07 — THE WORK
    Event imagery / visual proof

08 — THE PROCESS
    Request → Crew → Execute

09 — THE SIGNAL
    Strong conversion CTA

10 — CONTACT / FOOTER
```

Do not interpret this as ten conventional stacked content blocks.

Each major beat should be treated as a **scene**.

---

# 6. Scene Architecture

The Awwwards system uses full-screen stages with internal scroll timelines.

AVN should adopt the same architecture.

Conceptually:

```tsx
<main>
  <HeroScene />
  <PromiseScene />
  <ScaleScene />
  <CrewScene />
  <CapabilityScene />
  <PressureScene />
  <WorkScene />
  <ProcessScene />
  <ClosingScene />
</main>
```

Each major scene should have:

```text
full-bleed stage
    ↓
background / atmosphere
    ↓
decorative typography
    ↓
image/media layer
    ↓
scrim if needed
    ↓
content layer
    ↓
metadata / progress / interaction
```

The page should feel like one continuous composition rather than isolated components.

---

# 7. Scene 01 — Hero / Arrival

## Purpose

Immediately communicate:

> AVN makes large, technically demanding events happen.

The hero should be spectacular but controlled.

## Visual direction

Use a strong full-screen AV event photograph/video:

- large stage
- LED wall
- lighting
- crowd
- technician
- camera operator
- production environment

Avoid a generic corporate team photo as the primary hero.

## Composition

Use asymmetric composition.

Suggested structure:

```text
LEFT / 60%
Huge editorial headline

RIGHT / 40%
Full-height production image

BOTTOM
Technical metadata + scroll cue
```

The image should not simply sit inside a card.

It should feel like a **production plate occupying the viewport**.

## Possible headline direction

```text
We make
the show
happen.
```

or

```text
Built behind
the spectacle.
```

or

```text
When the show
has to work.
```

The exact copy should be finalized during content pass.

## Metadata strip

Use Geist Mono:

```text
AV STAFFING
NATIONWIDE
LIVE EVENTS
TECHNICAL CREWS
```

## Motion

On entry:

- headline line reveal
- image settles into position
- subtle image scale
- metadata arrives later
- decorative type begins drifting

On scroll:

- image moves at slowest rate
- headline moves at medium rate
- supporting copy moves slightly faster
- metadata moves least

No generic fade-up-everything animation.

---

# 8. Scene 02 — The Promise

## Purpose

Translate the existing AVN value proposition into a strong visual statement.

Use the existing concept:

> **Seamlessly executed events.**

Reference image:

https://audiovisualnation.com/wp-content/uploads/Seamlessly-Executed-Events.webp

This image should be treated as a **heroic editorial image**, not as a normal content card.

## Composition

Large image crossing the viewport.

Overlaid type:

```text
(01) — THE PROMISE

Seamlessly
executed
events.
```

Use the second line as the structural italic accent.

## Interaction

As the visitor scrolls:

1. image enters slightly oversized
2. image settles
3. headline reveals
4. image drifts horizontally or vertically
5. decorative oversized phrase moves counter-directionally
6. scene transitions into the next section

The image should remain visually alive even when the visitor stops scrolling.

---

# 9. Scene 03 — The Scale

## Purpose

Establish that AVN is not a small local production crew.

The current website emphasizes nationwide event staffing and broad service coverage.

Turn this into a visual data scene.

## Visual treatment

Do not create dashboard-style statistics.

Instead:

```text
NATIONWIDE
01

EVENTS
EVERYWHERE
```

or:

```text
50
STATES

ONE
CREW NETWORK
```

Only use factual numerical claims if verified against the current AVN source.

## Design

Use:

- giant serif number
- tiny mono label
- enormous negative space
- subtle Signal Blue progress line
- drifting background type

Example:

```text
(02) — THE SCALE

NATIONWIDE

[giant factual figure]

TECHNICAL CREWS
WHEREVER THE EVENT IS.
```

## Motion

The giant number can:

- scale subtly
- move vertically against background type
- transition through multiple factual labels

The point is **scale without dashboard aesthetics**.

---

# 10. Scene 04 — The Crew

## Purpose

Make the people behind AVN visible.

This is important because AVN sells expertise and execution, not just equipment.

## Image direction

Use actual AVN photography wherever available.

Preferred imagery:

- technician adjusting lighting
- camera operator
- stagehand
- lighting engineer
- audio engineer
- LED technician
- production manager
- backstage preparation
- load-in / strike

The existing site has photography showing technicians and live events. Prefer real company imagery over generic stock photography.

## Layout

Use an editorial image sequence rather than a standard team grid.

Possible structure:

```text
large image
        small image
             large image
```

with staggered vertical positions.

## Cursor preview

The Awwwards system allows cursor-tracked image previews.

For desktop only, use this selectively on a crew/service index:

```text
AUDIO
VIDEO
LIGHTING
LED
STAGE
CAMERA
TECHNICAL
```

Hovering a category reveals a photographic preview following the cursor.

This must not become a gimmicky custom cursor.

The pointer itself remains native.

---

# 11. Scene 05 — Capability System

## Purpose

Show the breadth of AVN's technical expertise.

Do not use:

```text
[icon] Audio
[icon] Video
[icon] Lighting
```

This is too generic.

Instead, create a **typographic capability index**.

Example:

```text
(01) AUDIO
     ENGINEERING

(02) VIDEO
     PRODUCTION

(03) LIGHTING
     DESIGN + ENGINEERING

(04) LED
     WALL + PROGRAMMING

(05) CAMERA
     STATIONARY + HANDHELD

(06) STAGE
     SETUP + TECHNICAL SUPPORT

(07) PROJECTION
     BLEND + WARPING

(08) TECHNICAL
     DIRECTION + MANAGEMENT
```

Each row should feel like an editorial catalogue entry.

## Interaction

Desktop:

- hover row
- title shifts slightly
- Signal Blue underline expands
- corresponding image preview appears
- arrow nudges diagonally

Mobile:

- no cursor preview
- row expands/taps
- image appears inline or transitions into view

---

# 12. Scene 06 — Under Pressure

## Purpose

Establish trust.

AVN's current content emphasizes experience with demanding/high-profile events and the ability to perform under pressure.

Use verified event references only.

Current site content references work associated with major events including:

- Emmys
- Grammys
- Super Bowl
- NASCAR
- NBA Finals

These claims should be presented carefully and only where they remain supported by the current source.

## Creative direction

Make this a dark, cinematic scene.

```text
INVERSE SURFACE
#31302D
```

Large statement:

```text
The bigger
the show,

the less room
there is for error.
```

Then reveal proof points as mono metadata.

Example:

```text
HIGH-PRESSURE EVENTS
NATIONWIDE CREWS
TECHNICAL EXPERIENCE
```

## Motion

This should be one of the most restrained scenes.

The dark background itself creates the transition.

Use:

- slow image movement
- subtle ghost typography
- delayed text layers
- minimal blue accents

No excessive particles, glows, or digital effects.

---

# 13. Scene 07 — The Work / Visual Reel

## Purpose

Let AVN's actual event photography become the visual centerpiece.

This section should follow the Awwwards principle:

> **The work is the color.**

The interface remains quiet so the event imagery becomes dominant.

## Image source

Use AVN's existing media library wherever possible.

The supplied reference image is a good example:

https://audiovisualnation.com/wp-content/uploads/Seamlessly-Executed-Events.webp

Additional imagery should preferably come from the current AVN website/media library.

Prioritize:

1. full-stage images
2. dramatic lighting
3. LED walls
4. crowds
5. technicians in action
6. camera operations
7. backstage production
8. load-in / technical preparation

## Layout

Use a horizontal shelf driven by vertical scrolling.

Desktop:

```text
┌───────────────────────┐
│       IMAGE 01        │
└───────────────────────┘
      ┌───────────────────────┐
      │       IMAGE 02        │
      └───────────────────────┘
            ┌───────────────────┐
            │     IMAGE 03      │
            └───────────────────┘
```

The visitor scrolls vertically, but the images travel horizontally.

## Important

The shelf should be **scroll-controlled**, not an autoplay carousel.

Scrolling backwards must reverse the movement naturally.

---

# 14. Scene 08 — Process

## Purpose

Simplify the conversion path.

The current site already communicates a three-step process:

```text
1. Tell Us About Your Event Needs
2. Book a Professional Crew
3. Execute a Successful Event
```

Keep this structure.

## Design

Use a giant numbered process.

```text
(01)
TELL US
WHAT YOU'RE
BUILDING.

↓

(02)
BOOK
THE RIGHT
CREW.

↓

(03)
EXECUTE
THE SHOW.
```

Each step should occupy significant visual space.

## Motion

As each step enters:

- number changes
- title reveals
- supporting copy enters
- progress line advances

The progress line should use Signal Blue.

---

# 15. Scene 09 — Closing CTA

This should be the strongest conversion moment.

Use the AVN Signal Blue as a **full-scene accent background**.

Not throughout the page.

Only here.

Example:

```text
READY WHEN
THE SHOW IS.

Request a crew →
```

Supporting metadata:

```text
AUDIO
VIDEO
LIGHTING
STAGE
LED
TECHNICAL
NATIONWIDE
```

## Visual rule

Blue becomes the stage.

Use:

```text
background: Signal Blue
primary text: white
secondary accent: Blue on dark / light blue token
```

This follows the Awwwards system's accent inversion principle while adapting it to AVN.

---

# 16. Footer

The footer should not become a large generic corporate sitemap.

Use an editorial colophon.

Example structure:

```text
AUDIO VISUAL NATION

Technical crews
for events that
cannot miss.

REQUEST CREW →

--------------------------------

MAIN OFFICE
(833) 286-2739
info@audiovisualnation.com

ORLANDO
LAS VEGAS
DALLAS

--------------------------------

SERVICES
ABOUT
LOCATIONS
CONTACT

© AUDIO VISUAL NATION
```

Use Geist Mono for technical metadata.

Use Instrument Serif for the main closing statement.

---

# 17. Image Strategy

Images are not supporting content.

They are a **primary design material**.

## 17.1 Image hierarchy

### Tier 1 — Hero images

Use the strongest AVN imagery:

- full stage
- LED wall
- lighting
- crowd
- large production

### Tier 2 — Human technical imagery

Show:

- technicians
- operators
- engineers
- stagehands
- production managers

### Tier 3 — Detail imagery

Use:

- lighting consoles
- cables
- cameras
- LED panels
- stage equipment
- hands working
- backstage details

### Tier 4 — Atmospheric imagery

Use:

- empty venue before the show
- backstage
- rigging
- stage preparation
- load-in
- lighting tests

---

# 18. Image Treatment

Follow the Awwwards image system.

Use:

```text
slight saturation reduction
slight contrast increase
subtle scale choreography
scrims only when text needs protection
```

Do not:

- add color overlays to every image
- use heavy blur
- add gradients for decoration
- use rounded image cards
- add shadows
- use generic duotone filters

The supplied image:

```text
https://audiovisualnation.com/wp-content/uploads/Seamlessly-Executed-Events.webp
```

should be used as a major visual reference/asset in the build.

---

# 19. Typography

Use the customized AVN design system while retaining the Awwwards hierarchy.

## Display

**Instrument Serif**

Use for:

- hero headline
- scene headlines
- statements
- major service names
- CTA
- large numbers

Rules:

- weight 400
- never synthetic bold
- tight leading
- negative tracking
- italic as structural emphasis

## UI / Body

**Geist**

Use for:

- body
- descriptions
- buttons
- navigation
- supporting content

## Technical

**Geist Mono**

Use for:

- section numbers
- labels
- metadata
- service categories
- progress indicators
- counts
- location labels
- technical information

## Core hierarchy

The page should intentionally jump between:

```text
11px mono metadata
        ↓
16–18px body
        ↓
40–96px section heading
        ↓
80–160px+ editorial display
```

Do not create many intermediate heading sizes.

---

# 20. Color Rules

The color system is intentionally restrained.

## Primary surface

```text
#FCF9F4
```

Use as the dominant page ground.

## Supporting surfaces

```text
#F6F3EE
#F0EDE9
#EBE8E3
```

Use sparingly for tonal separation.

## Main ink

```text
#1C1C19
```

## Muted ink

```text
#434843
```

## Signal Blue

```text
#315CFF
```

Use for:

- CTA
- active states
- progress
- hover
- selected states
- important interaction signals

## Dark scene

```text
#31302D
```

## Dark text

```text
#F3F0EB
```

## Hard rule

Do not use Signal Blue as:

- background decoration
- gradient
- glow
- large repeated card color
- random section accent

Its scarcity is what makes it powerful.

---

# 21. Layout System

Use the Awwwards composition model.

## Containers

Primary:

```text
max-width: 1280px
```

Supporting:

```text
max-width: 1024px
max-width: 448px
max-width: 320px
```

## Gutters

```text
24px minimum
```

Keep the left edge consistent.

## Grid

Do not force every section into one global grid.

Use composition-specific structures.

Examples:

```text
Hero:
60 / 40

Crew:
asymmetric image grid

Capability:
full-width editorial rows

Work:
horizontal shelf

Process:
3-step sequence

CTA:
large type + bottom-aligned metadata
```

## Alignment

Prefer:

- left alignment
- baseline alignment
- bottom alignment
- unequal column ratios

Avoid excessive:

```text
text-align: center
items-center
```

---

# 22. Shape Language

Keep the customized system's structural discipline.

Use:

```text
0–4px radius
1px rules
rectangular forms
no pills
no floating cards
no soft shadows
```

Images can be full bleed or framed as rectangular plates.

---

# 23. Motion System

Motion is one of the most important parts of the implementation.

## Core rule

> **Scroll controls the page.**

Motion should be:

- reversible
- continuous
- layered
- spring-smoothed
- intentional
- spatial

Avoid:

```text
fade in
fade in
fade in
fade in
```

on every section.

---

# 24. Motion Vocabulary

Use the following motion mechanisms selectively.

## 24.1 Pinned scenes

Major scenes should pin while their internal composition changes.

```text
scene track
    ↓
sticky viewport
    ↓
scroll progress
    ↓
layer transformations
```

## 24.2 Parallax

Use multiple travel rates:

```text
background image     slow
decorative type      counter-direction
headline             medium
body                 slightly faster
metadata             minimal
```

## 24.3 Masked line reveals

Use the Awwwards masked-line pattern for major headings.

The heading should feel like it is being physically revealed from inside the scene.

## 24.4 Image zoom

Use subtle scroll-scrubbed scale:

```text
1.08 → 1.00 → 1.08
```

rather than constant zoom.

## 24.5 Horizontal shelf

Vertical scroll controls horizontal image travel.

## 24.6 Progress instrumentation

Use 1px rules and segmented indicators.

Example:

```text
01 ━━━━━
02 ━━━
03 ━
```

The progress indicator should communicate where the visitor is in a long scene.

---

# 25. Motion Anti-Patterns

Do NOT introduce:

- custom cursor replacements
- magnetic buttons
- tilt cards
- hover sound
- excessive blur
- random rotations
- floating 3D objects
- particle systems
- constant scale pulses
- scroll hijacking
- animation that cannot reverse
- animation without semantic purpose

Every animation must:

1. reveal content
2. establish depth
3. communicate state
4. respond to input

If it does none of these, remove it.

---

# 26. Navigation

Navigation should remain minimal.

Recommended:

```text
AVN
SERVICES
ABOUT
LOCATIONS
CONTACT

REQUEST CREW
```

Use a semi-opaque warm surface with subtle backdrop blur if required.

Navigation should remain visually quiet while the page content performs.

On scroll:

- preserve readability
- optionally reduce vertical height slightly
- do not turn into a giant floating pill

---

# 27. Responsive Design

Mobile is not a separate design.

It is the **same choreography adapted to the viewport**.

The same motion language must remain recognizable on mobile.

## Desktop

Can use:

- pinned scenes
- cursor previews
- horizontal shelf
- asymmetric image compositions
- large side-by-side type/image structures

## Mobile

Preserve:

- pinned scenes where useful
- scrubbed motion
- image movement
- typography reveals
- scene transitions
- decorative type
- editorial rhythm

Adapt:

- image dimensions
- text scale
- horizontal shelf geometry
- content ordering
- pointer interactions

Remove only interactions that require a mouse.

---

# 28. Mobile Motion Rules

Mobile must NOT become:

```text
static cards
+
fade-up animation
+
no choreography
```

Instead:

```text
same scene
same timeline concept
same layer hierarchy
smaller travel distances
simplified interaction
```

For example:

Desktop:

```text
image → horizontal drift
headline → vertical drift
ghost type → counter-direction
```

Mobile:

```text
image → smaller vertical/horizontal drift
headline → vertical drift
ghost type → smaller counter-direction
```

The movement is reduced, not eliminated.

---

# 29. Mobile Image Strategy

On mobile:

- use portrait-friendly crops where available
- keep focal subjects visible
- avoid important text embedded in images
- use full-bleed imagery where appropriate
- allow image rails to bleed beyond the page gutter
- ensure image transitions never expose gaps

Use responsive `object-position` rather than simply cropping the center.

---

# 30. Accessibility

The visual system must not compromise usability.

Requirements:

- semantic HTML
- proper heading hierarchy
- keyboard navigation
- visible focus states
- accessible buttons/links
- meaningful alt text
- decorative ghost typography marked `aria-hidden`
- no interaction that requires hover alone
- native cursor preserved
- readable contrast
- reduced-motion mode
- no hidden content left in the tab order

For reduced motion:

- disable parallax
- disable scroll-scrub transformations
- disable cursor preview
- disable non-essential horizontal movement
- preserve content order
- preserve strong visual hierarchy

The page should remain fully usable as a static editorial site.

---

# 31. Performance

Because this is an image-heavy audiovisual site, performance is critical.

## Images

Use:

- WebP / AVIF where supported
- responsive `srcset`
- correct intrinsic dimensions
- lazy loading below the fold
- priority loading only for hero media
- compressed originals
- carefully selected focal crops

## Video

If using video:

- poster image
- muted autoplay only when appropriate
- `playsInline`
- no audio requirement
- lightweight mobile fallback
- reduced-motion fallback
- avoid multiple simultaneous heavy videos

## Animation

Prefer:

```text
transform
opacity
scale
clip-path where appropriate
```

Avoid animation of:

```text
width
height
top
left
margin
```

unless there is a strong reason.

Use GPU-friendly transforms and avoid unnecessary repainting.

---

# 32. Technical Implementation Direction

The implementation should be componentized around **scenes**, not around generic UI cards.

Suggested structure:

```text
app/
  page.tsx
  globals.css

components/
  navigation/
    AVNNavigation.tsx

  scenes/
    HeroScene.tsx
    PromiseScene.tsx
    ScaleScene.tsx
    CrewScene.tsx
    CapabilityScene.tsx
    PressureScene.tsx
    WorkScene.tsx
    ProcessScene.tsx
    ClosingScene.tsx

  motion/
    Scene.tsx
    SceneLayer.tsx
    MaskedLine.tsx
    ParallaxImage.tsx
    Curtain.tsx
    HorizontalShelf.tsx
    ScrollProgress.tsx
    CursorPreview.tsx

  typography/
    DisplayHeading.tsx
    MonoLabel.tsx
    SectionEyebrow.tsx

  media/
    AVImage.tsx
    AVVideo.tsx

  layout/
    SceneContainer.tsx
    FullBleed.tsx
```

Do not create a generic `Card` component and build the entire website out of cards.

The composition is more important than component reuse.

---

# 33. Recommended Animation Architecture

Use one primary motion system.

Preferred:

```text
Framer Motion
+
Lenis / smooth scrolling
```

If the project already uses another established motion stack, preserve one authoritative system rather than introducing competing animation engines.

Awwwards principle:

> **One coherent motion system everywhere.**

Do not use GSAP + Framer Motion + CSS animations + arbitrary JS scroll handlers for the same effects.

If an external library is necessary for one specific capability, document why.

---

# 34. Content Rules

Do not invent claims.

Use current AVN content as the factual source for:

- services
- locations
- capabilities
- event types
- contact information
- testimonials
- credentials
- experience claims

Where a statistic or credential is not explicitly verified, use qualitative language instead.

The design can be experimental.

The claims cannot be.

---

# 35. Conversion Strategy

The primary conversion action is:

```text
REQUEST CREW
```

Secondary action:

```text
JOIN THE CREW
```

The CTA should appear:

- hero
- selected strategic scenes
- process
- closing scene

Do not place a CTA button in every section.

The CTA should become more visually important as the narrative progresses.

---

# 36. SEO Strategy

Preserve the business intent of the existing site.

Primary topical territory:

```text
audio visual staffing
AV staffing
event AV technicians
audio visual crews
event production staffing
live event technicians
lighting technicians
video technicians
LED wall technicians
stagehands
technical event support
```

Use semantic structure:

```text
H1
  ↓
core AVN proposition

H2
  ↓
major capability / narrative section

H3
  ↓
specific service / supporting content
```

Do not sacrifice semantic headings for visual typography.

---

# 37. Image Asset Inventory

Before implementation, create an image inventory from the current AVN WordPress media library.

For every candidate image, record:

```text
filename
source URL
dimensions
aspect ratio
subject
best scene
desktop crop
mobile crop
priority
alt text
```

Example:

```text
Asset:
Seamlessly-Executed-Events.webp

Source:
https://audiovisualnation.com/wp-content/uploads/Seamlessly-Executed-Events.webp

Role:
Promise / event execution scene

Treatment:
Full-bleed image
subtle cinematic grade
scroll-scrubbed scale
dark scrim when required
```

Do not download and reuse images blindly.

Review every image for:

- resolution
- subject quality
- composition
- cropping flexibility
- copyright/licensing suitability
- duplicate usage

---

# 38. Asset Selection Priority

When selecting images, prefer:

### Highest priority

1. real AVN event photography
2. real AVN crew photography
3. real technical production photography
4. real stage / LED / lighting imagery

### Lower priority

5. generic industry imagery
6. stock imagery

### Avoid

- obvious generic corporate stock
- handshake imagery
- generic office team photos
- generic smiling employees at desks
- stock "technology" imagery
- abstract blue tech graphics

The site should feel like **AVN's world**, not the AV industry in general.

---

# 39. Section-to-Image Mapping

Recommended initial mapping:

| Scene | Image role |
|---|---|
| Hero | Largest live event / stage spectacle |
| Promise | `Seamlessly-Executed-Events.webp` |
| Scale | Wide event / nationwide production |
| Crew | Technicians / engineers |
| Capability | Hover-preview images per category |
| Pressure | Dark cinematic event / backstage |
| Work | Multiple event photographs |
| Process | Load-in / preparation / crew coordination |
| Closing | Strong final spectacle image or pure Signal Blue |

---

# 40. Visual Rhythm

The page should alternate between:

```text
PAPER
↓
IMAGE
↓
DARK
↓
PAPER
↓
IMAGE
↓
PAPER
↓
BLUE
```

Do not make every section visually loud.

A quiet paper scene makes the next cinematic image feel larger.

A dark scene makes the next paper scene feel brighter.

The page should behave like an edited film.

---

# 41. Decorative Typography

Use oversized ghost type as an atmospheric layer.

Potential phrases:

```text
AUDIO · VIDEO · LIGHTING ·
LIVE EVENTS ·
TECHNICAL CREWS ·
STAGE · LED · CAMERA ·
EXECUTION ·
NATIONWIDE ·
```

Rules:

- 5–7% opacity on light surfaces
- low opacity light type on dark scenes
- `aria-hidden`
- `pointer-events-none`
- no semantic information
- move counter to foreground content

Do not use random words simply because they look good.

The phrase should relate to the scene.

---

# 42. Interaction Vocabulary

Keep the interaction vocabulary small.

Allowed:

```text
1px underline reveal
diagonal arrow nudge
image scale
masked text reveal
scroll-linked parallax
horizontal shelf
cursor image preview
progress rule
scene curtain
```

Reuse these mechanisms consistently.

Do not introduce a new animation style every section.

---

# 43. What Makes This Awwwards-Level

The target is not:

> "Add more animation."

The target is:

> **Create a coherent spatial and temporal composition.**

Award-level qualities should come from:

1. typography scale
2. image quality
3. asymmetric composition
4. full-screen scene architecture
5. scroll choreography
6. intentional pacing
7. visual restraint
8. strong art direction
9. coherent interaction vocabulary
10. excellent responsive behavior

The page should look impressive even when the animation is paused.

The animation should make the design feel **deeper**, not compensate for weak design.

---

# 44. Anti-Template Checklist

The implementation fails the creative direction if it contains:

- [ ] generic hero with centered heading + button
- [ ] three/four-column icon cards
- [ ] rounded service cards
- [ ] excessive blue
- [ ] gradient background
- [ ] glassmorphism
- [ ] huge drop shadows
- [ ] pill buttons everywhere
- [ ] generic SaaS dashboard aesthetics
- [ ] every section using the same fade-up animation
- [ ] excessive centered content
- [ ] stock photography dominating the site
- [ ] static mobile version with no motion
- [ ] custom cursor gimmicks
- [ ] animation with no semantic purpose

---

# 45. Quality Gate

Before considering the landing page complete, verify:

## Visual

- [ ] AVN feels premium immediately
- [ ] imagery carries substantial visual weight
- [ ] Signal Blue remains scarce
- [ ] typography feels editorial
- [ ] composition is asymmetric where appropriate
- [ ] no unnecessary cards
- [ ] no unnecessary borders
- [ ] no shadows
- [ ] no decorative gradients

## Motion

- [ ] scenes pin correctly
- [ ] scroll animation is reversible
- [ ] image movement has depth
- [ ] typography reveals are smooth
- [ ] scene transitions feel intentional
- [ ] desktop and mobile share the same motion language
- [ ] no animation feels ornamental
- [ ] reduced motion works

## UX

- [ ] Request Crew is obvious
- [ ] service information remains understandable
- [ ] navigation remains usable
- [ ] mobile interaction does not depend on hover
- [ ] keyboard navigation works
- [ ] focus states are visible
- [ ] images have meaningful alt text
- [ ] decorative elements are hidden from assistive technologies

## Performance

- [ ] hero media is optimized
- [ ] below-fold images lazy load
- [ ] responsive image sizes are used
- [ ] animation uses transform/opacity where possible
- [ ] no unnecessary JS scroll listeners
- [ ] mobile bandwidth is respected

## Content

- [ ] factual claims match AVN sources
- [ ] service names are accurate
- [ ] contact information is accurate
- [ ] testimonials are sourced
- [ ] event credentials are verified
- [ ] SEO metadata is present

---

# 46. Implementation Phases

## Phase 01 — Content + Asset Audit

- inspect existing AVN homepage
- inventory current page content
- inventory WordPress media assets
- identify strongest event images
- identify strongest crew images
- verify contact information
- verify service categories
- verify testimonials
- verify event/credential claims
- identify content that should be removed

**Deliverable:** content + image inventory.

---

## Phase 02 — Design Foundation

Implement:

- AVN color tokens
- typography
- spacing
- container system
- border system
- shape system
- base navigation
- mono metadata
- display heading components

**Deliverable:** visual foundation.

---

## Phase 03 — Motion Foundation

Implement:

- smooth scrolling
- scene abstraction
- scroll progress
- SceneLayer
- masked line reveal
- image parallax
- scene curtain
- horizontal shelf
- progress indicator
- reduced-motion mode

**Deliverable:** reusable motion engine.

---

## Phase 04 — Hero

Build and tune:

- hero composition
- hero media
- headline reveal
- metadata
- scroll indicator
- initial scene transition

**Deliverable:** first high-impact scene.

---

## Phase 05 — Narrative Scenes

Implement:

1. Promise
2. Scale
3. Crew
4. Capability
5. Pressure
6. Work
7. Process

Each scene should be individually tuned before connecting them.

---

## Phase 06 — Closing Conversion

Implement:

- Signal Blue closing scene
- Request Crew CTA
- contact metadata
- footer colophon

---

## Phase 07 — Responsive Choreography

Tune:

- desktop
- tablet
- mobile portrait
- short viewport
- tall viewport

Do not simply stack desktop components.

Recompose them while preserving the same design grammar.

---

## Phase 08 — Performance + Accessibility

Audit:

- Core Web Vitals
- image payload
- video payload
- animation performance
- keyboard navigation
- screen reader semantics
- reduced motion
- contrast
- focus states

---

## Phase 09 — Final Art Direction

Do a dedicated visual pass for:

- image crops
- headline line breaks
- scene durations
- motion speed
- whitespace
- typography scale
- section transitions
- Signal Blue usage
- mobile pacing

This is not a bug-fixing phase.

It is the **art-direction phase**.

---

# 47. Definition of Done

The revamp is complete when:

> Audio Visual Nation no longer looks like a conventional AV staffing website.

It should instead feel like a **premium interactive production portfolio for an expert technical crew**.

A visitor should understand within the first few seconds:

```text
WHAT:
Professional AV staffing

WHO:
Experienced technical crews

WHERE:
Nationwide

WHY:
Reliable execution under pressure

ACTION:
Request a crew
```

But the experience of discovering those facts should feel cinematic, editorial, and authored.

The final impression should be:

> **The event is the spectacle. AVN is the system that makes the spectacle work.**

---

# 48. Final Design DNA

The final implementation should preserve this formula:

```text
QUIET STATIC DESIGN
        +
EDITORIAL TYPOGRAPHY
        +
REAL EVENT PHOTOGRAPHY
        +
ASYMMETRIC COMPOSITION
        +
FULL-SCREEN SCENES
        +
SCROLL-SCRUBBED MOTION
        +
TECHNICAL METADATA
        +
SCARCE SIGNAL BLUE
        +
RESTRAINED INTERACTION
        =
AWWARDS-LEVEL AVN EXPERIENCE
```

The single most important rule:

> **Do not make the website look impressive by adding visual effects. Make it impressive by controlling scale, space, imagery, typography, timing, and restraint.**

And the second:

> **The same motion system must carry desktop and mobile. Mobile is a recomposition of the experience, not a static fallback.**
