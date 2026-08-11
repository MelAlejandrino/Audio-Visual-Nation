# Phase 01 — Content + Asset Inventory

Source: `audiovisualnation.com` homepage and `/about-us/`, fetched 2026-08-07.
Everything on the landing page must trace back to this file. See `PLAN.md` §34.

## Verified copy

| Item | Verbatim source text |
|---|---|
| Positioning | "We staff your event with expertly trained AV crews — backed by the largest AV staffing company in the nation" |
| Promise | "our promise to you is simple: seamlessly executed events by professional crews that make your job easier and less stress" |
| Origin | "Finding and securing technical audiovisual talent for an event can be stressful. That's why we created Audio Visual Nation — a management team that matches your event with top technical talent." |
| Pain | "we know you want to spend your time actually working with your clients, not rounding up average crews that lack experience, organization and dedication to excellence." |

Headlines present on the live site: "Technical Crews for Your Event's Audio and Visuals", "AV Staffing Solutions You Can Count On", "Make Any Event a Resounding Success", "Seamlessly Executed Events", "Where We Work", "Hear From Our Happy Clients", "Your AV Staffing Solutions Partner", "Success Starts Here".

## Without / With (verbatim, both lists)

Without professional AV staffing: Problem-ridden events · Needing to micromanage your event crew · Unskilled/inexperienced AV crews · Stress/anxiety about the outcome · Late/disorganized load in/load out

With Audio Visual Nation: Seamlessly executed events · Professional and experienced crews · Seamlessly handled last-minute requests · Less stress and more praise from clients · On-time/highly organized load in/load out

## Process (verbatim)

1. Tell Us About Your Event Needs
2. Book a Professional Crew
3. Execute a Successful Event

## Contact

| Office | Phone | Email |
|---|---|---|
| Main | (833) 286-2739 | info@audiovisualnation.com |
| Orlando, FL | 1-833-AVN-CREW | orlando@audiovisualnation.com |
| Las Vegas, NV | 1-833-AVN-GIGS | vegas@audiovisualnation.com |
| Dallas, TX | 1-833-HIRE-AVN | dallas@audiovisualnation.com |

## Numeric claims — what is actually supported

| Claim | Status | Usable as |
|---|---|---|
| "98.5% return rate" among top 100 clients in the same geographical locations | On `/about-us/` | Usable **only with its qualifier attached** |
| "the largest AV staffing company in the nation" | On homepage | Usable as the site's own positioning line |
| "over 2 years on 100+ live events" | Chris Chavis testimonial | Belongs to the testimonial, not a company stat |
| Number of technicians / states / years in business | **Not published** | Do not state — use qualitative "nationwide" |

## Credential claims — CORRECTION TO PLAN.md §12

`PLAN.md` §12 says the current site references Emmys, Grammys, Super Bowl, NASCAR and NBA Finals.
**Neither the homepage nor /about-us/ mentions any of them.** They are not used on the page.

Named clients that *are* published on `/about-us/`: Microsoft, Pfizer, BlackRock.

The Pressure scene therefore carries qualitative language plus the published client names, per §34
("Where a statistic or credential is not explicitly verified, use qualitative language instead").

## Testimonials (attributed, quoted from the site)

Chris Chavis · Alex Claas · Abe Gloria · Bobby Woosley · BFX Trading Academy · Tamia Shelton ·
Jeannie Vassor · Sofia Castillo · Jermaine Guillaume · Joshua Greeby · Casidy L · Vinou Samou

Two are used on the landing page (Chavis, Claas). The rest belong on a testimonials page.

## Image assets

All remote, served from the AVN WordPress media library. Nothing is copied into this repo —
`next.config.ts` allowlists the host and `next/image` optimizes on demand.
All are 1024×768 (4:3) unless noted.

> **⚠ THIS TABLE IS NOT THE MEDIA LIBRARY.** It was scraped from the homepage and `/about-us/`
> only. The `/case-studies/*` and `/request-a-quote/` pages carry roughly a dozen further
> images that are not listed here, including the arena frame below. That scope limit was
> recorded as a footnote and then read as a fact — "AVN publishes no crowd or LED-wall
> photograph" became a design constraint for four scenes and was simply wrong. **Re-scrape all
> public pages before concluding any subject is unavailable.** The REST media endpoint returns
> 401, so scraping the rendered pages is the method.

| File | Subject | Scene | Alt text (from source) |
|---|---|---|---|
| `AdobeStock_610669679-scaled.jpeg` **2048×1148, 16:9** | Packed arena mid-show: crowd with hands raised, wide LED wall, movers cutting beams through haze | Get started (stage 03, the show) | none published — **authored from the asset**. **Licensed stock, not AVN's own work — carries no claim and must not be captioned as their event.** From `/case-studies/conferences/` |
| `Seamlessly-Executed-Events.webp` **699×566** | Two technicians at a switcher/multiviewer working a live fitness event; hall of participants on bikes; the feed on a large LED wall | none — held stage 03 briefly, too small to go full-bleed (~2x upscale) | none published — **authored from the asset**, see `lib/content.ts` |
| `board-operator-1024x768.jpg` | Illuminated sound mixing console, dark room | Hero, Pressure | "Rear view of an individual using an illuminated sound mixing console in a dark room with screens displaying colorful graphics." |
| `event-livestream-1024x768.jpg` | Control room, mixing console, monitors | Capability (video), Work | "Audiovisual control room with a focus on a mixing console, multiple monitors displaying graphs and camera feeds blurred in the background." |
| `lighting-technician-1024x768.jpg` | Technician adjusting studio light | Crew, Capability (lighting) | "A man adjusting a studio light, wearing gloves and a headset, with rigging equipment in the background." |
| `camera-operator-1024x768.jpg` | Operator with professional film camera | Crew, Capability (camera) | "Person in a yellow cap operating a professional film camera with a monitor attached." |
| `camera-operator-at-an-event-1024x768.jpg` | Filming a speaker, audience foreground | Process, Work | "Cameraperson filming a speaker at an event, with the audience in the foreground out of focus." |
| `miami-avn-crew-1024x768.jpg` | AVN crew by a truck | Scale, Crew | "AVN Miami crew in black attire posing cheerfully by a truck on a sunny day, with palm trees and a building in the background." |

### Gaps against PLAN §37–39

**The wide-stage gap is CLOSED, and it was never open.** This section stated for the whole build that
the library exposes no full-stage / LED-wall / crowd spectacle photograph, which §39 wants. It does:
`AdobeStock_610669679-scaled.jpeg`, on `/case-studies/conferences/`, 2048×1148 and natively 16:9 — the
largest and best-shaped asset AVN publishes. It was missed because this table only ever covered two
pages. See the warning above the table; that is the finding worth keeping.

Two failure modes met here, both cheap to avoid and both expensive in this build:

1. **A scope limit read as a fact.** "Not in this catalogue" was treated as "not published."
2. **"No alt text published" read as "unknown subject."** That is what kept
   `Seamlessly-Executed-Events.webp` out of use for the whole build. Not opening an asset is a
   choice, and it has a cost — open it.

Remaining substitutions:

- **Hero** now uses AVN's own 48s banner commercial, not a still. Moot.
- **Closing** uses pure Signal Blue rather than a weak image — §39 explicitly allows this.
- **Scale** uses the crew-and-truck photograph instead of a wide venue shot.

Still genuinely absent, and worth asking AVN for: a **load-in** frame and a **backstage/rigging**
frame. Both are single-line swaps in `lib/content.ts` when they arrive. Note that the arena frame is
licensed stock — AVN's own documentary photography still tops out at the crew, the console and the
technicians, so any beat that needs to claim *their* work should use those.
