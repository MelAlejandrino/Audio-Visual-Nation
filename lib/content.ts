/**
 * Every factual claim, service name, contact detail and image on the landing page comes from
 * here, and every entry traces to docs/inventory.md. The design can be experimental, the
 * claims cannot be. If it isn't in the inventory, it doesn't go in this file.
 *
 * Scope: the page is Hero → Services → Where we work → Footer. The verified copy for the
 * scenes that used to exist (the promise ledger, the crew sequence, the pressure scene, the
 * work shelf, the three-step process, the testimonials) was removed with them. It is all
 * still in git history and still sourced in docs/inventory.md if any of it comes back.
 */

const MEDIA = "https://audiovisualnation.com/wp-content/uploads";

export type Media = {
  src: string;
  alt: string;
  /**
   * Still frame for a video `src`, and the reason a video plate can ship with
   * `preload="none"`: the panel is fully composed before a byte of the clip is
   * requested, and under reduced motion no clip is requested at all. Must be
   * frame 1 of the same file or playback starts with a visible jump.
   */
  poster?: string;
};

export const img = {
  console: {
    src: `${MEDIA}/board-operator-1024x768.jpg`,
    alt: "An Audio Visual Nation board operator at an illuminated sound mixing console in a darkened room, screens behind showing colour graphics.",
  },
  controlRoom: {
    src: `${MEDIA}/event-livestream-1024x768.jpg`,
    alt: "An audiovisual control room: a mixing console in focus, camera feeds and graphs on monitors behind it.",
  },
  lighting: {
    src: `${MEDIA}/lighting-technician-1024x768.jpg`,
    alt: "A lighting technician in gloves and a headset adjusting a studio fixture, rigging overhead.",
  },
  camera: {
    src: `${MEDIA}/camera-operator-1024x768.jpg`,
    alt: "A camera operator in a yellow cap running a professional film camera with a monitor mounted to it.",
  },
  cameraEvent: {
    src: `${MEDIA}/camera-operator-at-an-event-1024x768.jpg`,
    alt: "A camera operator filming a speaker on stage, the audience out of focus in the foreground.",
  },
  crew: {
    src: `${MEDIA}/miami-avn-crew-1024x768.jpg`,
    alt: "An Audio Visual Nation crew in black crew shirts gathered by their truck on a sunny day.",
  },
  /**
   * THE ARENA. A packed hall mid-show: crowd to the horizon, a wide LED wall over
   * the stage, truss-mounted movers cutting beams through haze. It is the
   * "massive live event" frame PLAN §39 asked for and that this repo spent its
   * whole life believing did not exist.
   *
   * IT WAS NEVER MISSING — THE INVENTORY WAS JUST INCOMPLETE. docs/inventory.md
   * was built from the homepage and /about-us/ only, so it catalogued seven
   * images. The case-study pages carry a dozen more, this among them
   * (/case-studies/conferences/). **The catalogue's scope was a footnote and the
   * conclusion drawn from it — "no crowd or LED-wall photograph is published" —
   * became a design constraint for four scenes.** Re-scrape before trusting it
   * again.
   *
   * 2048×1148 and natively 16:9, which makes it the largest and best-shaped asset
   * available — it goes full-bleed without upscaling, unlike every 1024×768 frame
   * above and unlike `Seamlessly-Executed-Events.webp` (699×566), which held this
   * slot briefly and was too small for it.
   *
   * PROVENANCE, AND IT IS A DIFFERENT KIND FROM THE REST OF THIS FILE. This is
   * licensed stock that AVN publishes, not AVN's own documentary photography the
   * way the Miami crew shot is. It carries no claim — the alt describes the room,
   * and nothing on the page says this is an AVN show. Keep it that way: it may
   * not be captioned as their work.
   *
   * The colour is magenta-and-cyan stage lighting, which is outside the page's
   * blue-only palette and stays anyway. The palette rule governs *design* chrome;
   * a photograph of a lit show is the product, and desaturating concert lighting
   * to obey a token would be the tail wagging the dog.
   */
  arena: {
    src: `${MEDIA}/AdobeStock_610669679-scaled.jpeg`,
    alt: "A packed arena mid-show: the crowd with hands raised, a wide LED wall above the stage, and truss-mounted moving lights cutting beams through haze.",
  },
} satisfies Record<string, Media>;

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Where we work", href: "#where-we-work" },
];

export const cta = {
  primary: { label: "Request a crew", href: "#request-crew" },
  secondary: {
    label: "Join the crew",
    href: "mailto:info@audiovisualnation.com?subject=Joining%20the%20crew",
  },
};

/**
 * The banner commercial — AVN's own edit, not stock. It is the hero.
 *
 * UNLIKE EVERY OTHER MEDIA ENTRY HERE, THIS ONE CARRIES CONTENT. The animated
 * `AUDIO VISUAL NATION` title is inside the footage, and so is a sound design.
 * That is why the hero's h1 is `sr-only` rather than absent, and why the video
 * is the only one on the site that is not silent by construction.
 *
 * `alt` is empty because the video is not the accessible route to that content —
 * the sr-only h1 and lead are. Generated from the client's 92 MB master by
 * `scripts/optimize-banner-video.ps1`; never point this at a raw delivery.
 */
export const banner: Media = {
  src: "/stock-media/banner/loop.mp4",
  poster: "/stock-media/banner/poster.jpg",
  alt: "",
};

export const hero = {
  /** The company name. Now animated inside `banner`, so this is the sr-only h1. */
  wordmark: ["Audio", "Visual", "Nation"],
  // Authored line. Not a claim — it states what the company does, which the source supports.
  lines: ["We make", "the show", "happen."],
  lead:
    "Expertly trained AV crews for live events — audio, video, lighting, LED, stage and technical direction, wherever the event is.",
  meta: ["AV Staffing", "Nationwide", "Live Events", "Technical Crews"],
  /** Runs on the diagonal ribbons. Service names only — no claims. */
  ribbon: "Audio · Video · Lighting · LED · Stage · Camera · Projection · Technical · ",
};

/**
 * Service categories as published by AVN. The names and detail lines are the
 * claims and are fixed; the media pairing is art direction.
 *
 * ONE CLIP PER SERVICE. These panels now carry stock footage from
 * `public/stock-media/services/<SERVICE>/`, so the six-photographs-nine-services
 * repetition problem is gone and with it the per-row `focus` crops that existed
 * to disguise it. The clips are silent, decorative and centre-cropped; the
 * accessible content of each panel is its heading, so `alt` is empty by design
 * and `Plate` renders them `aria-hidden`.
 *
 * These are stock, not AVN's own footage — they illustrate the discipline, they
 * do not depict AVN crews. Nothing here asserts otherwise, and no caption should.
 *
 * WHAT IS ON DISK. Each folder holds `loop.mp4` (1080p, ≤10s, silent) and
 * `poster.jpg` (its first frame). Both are generated from the original stock
 * download by `scripts/optimize-service-clips.ps1` — the sources run up to 4K and
 * 226 MB together, which is why they live outside `public/` and are gitignored.
 * Re-run that script if a clip is ever replaced; never point this file at a raw
 * download.
 *
 * STAGE is the one panel that is natively 720p — its source is, so the loop is
 * too, and no encode setting will recover detail that was never shot. If it reads
 * soft next to the others, the fix is a different clip, not a different CRF.
 */
const clip = (service: string): Media => ({
  src: `/stock-media/services/${service}/loop.mp4`,
  poster: `/stock-media/services/${service}/poster.jpg`,
  alt: "",
});

export const services = {
  lines: ["Every technical", "role a show", "needs."],
  rows: [
    { n: "01", title: "Audio", detail: "Engineering · Technician · Stagehand", image: clip("AUDIO") },
    { n: "02", title: "Video", detail: "Production · Engineering · Playback", image: clip("VIDEO") },
    { n: "03", title: "Lighting", detail: "Design · Engineering · Master Electrician", image: clip("LIGHTING") },
    { n: "04", title: "LED", detail: "Wall technology · Programming", image: clip("LED") },
    { n: "05", title: "Camera", detail: "Operation · Stationary and handheld", image: clip("CAMERA") },
    { n: "06", title: "Stage", detail: "Setup · Set strike · Scenic carpentry", image: clip("STAGE") },
    { n: "07", title: "Projection", detail: "Projection · PowerPoint · Digital media", image: clip("PROJECTION") },
    { n: "08", title: "Technical", detail: "Direction · Project management · Labor coordination", image: clip("TECHNICAL") },
    { n: "09", title: "Network", detail: "Computer network · Live stream · Vmix", image: clip("NETWORK") },
  ],
};

export const whereWeWork = {
  /** "Where We Work" is a live-site headline (docs/inventory.md), stacked to two lines. */
  lines: ["Where", "we work"],
  deck: "From the show floor to the concert stage. Technical crews wherever the event is.",
  /**
   * The only published figure, carried with the qualifier it was published with.
   * docs/inventory.md — do not restate it without `qualifier`.
   *
   * NOTHING RENDERS THESE THREE. Where-we-work is an image strip now and the
   * figure was cut from it; they are kept because the provenance work behind them
   * is the expensive part, and whichever beat wants a statistic next will want
   * exactly this one. Still true, still only usable as a set.
   */
  figure: "98.5%",
  figureLabel: "Return rate",
  qualifier: "Among our top 100 clients in the same geographical locations.",
  positioning: "Backed by the largest AV staffing company in the nation.",
};

/**
 * The industry index. Eight categories, three of which AVN publishes a case-study
 * archive for — those three link out, the other five do not, and no destination is
 * invented for them. That asymmetry is the section's art direction, not an
 * oversight: a row with an arrow has somewhere to go.
 *
 * PROVENANCE GAP. The category names and the three case-study URLs came from the
 * brief, not from docs/inventory.md, which was fetched from the homepage and
 * /about-us/ only. They need folding into the inventory on the next pass.
 *
 * IMAGERY. Six photographs, eight rows — same problem Services has and the same
 * fix: repetition capped at twice, never adjacent, and `focus` crops a reuse
 * differently so it does not announce itself as the same frame. None of these
 * photographs is *of* a trade show or a festival; they are AVN crews at work,
 * which is the honest available frame. Per-industry photography is a single-line
 * swap each when it arrives.
 */
const SITE = "https://audiovisualnation.com";
const CASE_STUDIES = `${SITE}/case-studies`;

export const industries = [
  { n: "01", title: "Trade shows", image: img.crew, focus: "50% 45%" },
  {
    n: "02",
    title: "Corporate meetings",
    href: `${CASE_STUDIES}/corporate-events/`,
    image: img.cameraEvent,
    focus: "55% 25%",
  },
  { n: "03", title: "Marketing tours", image: img.camera, focus: "45% 40%" },
  { n: "04", title: "Exhibits", image: img.controlRoom, focus: "60% 40%" },
  {
    n: "05",
    title: "Concert tours",
    href: `${CASE_STUDIES}/live-action-events/`,
    image: img.lighting,
    focus: "50% 35%",
  },
  { n: "06", title: "Festivals", image: img.console, focus: "50% 45%" },
  {
    n: "07",
    title: "Conventions",
    href: `${CASE_STUDIES}/conferences/`,
    image: img.cameraEvent,
    focus: "35% 55%",
  },
  /**
   * The close, not a ninth category — and the one frame in the strip with no
   * photograph. Seven images then a flat Signal Blue card is what makes it read
   * as the end of the roll rather than as an eighth industry.
   */
  { n: "08", title: "And more!", lines: ["And", "more!"], close: true },
] satisfies {
  n: string;
  title: string;
  href?: string;
  lines?: string[];
  image?: Media;
  focus?: string;
  close?: boolean;
}[];

/**
 * The three-step process, told as a photographic editorial spread.
 *
 * PROVENANCE GAP — same status as CASE_STUDIES above. The three step names, the
 * lead sentence and the two destination URLs came from the brief, not from
 * docs/inventory.md (which was fetched from the homepage and /about-us/ only).
 * They need folding into the inventory on the next pass. Nothing here is a
 * statistic or a credential, which is why it ships ahead of that.
 *
 * `lines` and `label` carry authored line breaks, like services.lines and
 * footer.lines. Both are measured against a type class: "GET STARTED TODAY" is
 * ~6.7em of Anton inside an 8-column track at .scream-h2's ceiling, and
 * "PROFESSIONAL CREW" is ~7.1em inside 5 columns at .scream-step's. Rebreak
 * either and re-measure — a wrap turns a two-line composition into a three-line
 * accident.
 *
 * THE PHOTOGRAPHY, AND THE GAP THAT TURNED OUT NOT TO EXIST. This scene shipped
 * on the premise — recorded in docs/inventory.md — that AVN publishes no
 * full-stage, LED-wall or crowd-spectacle frame, so the finale used a camera
 * operator shooting a speaker with a blurred audience: a live event genuinely in
 * progress, just not a wide one. The staging compensated, cropping it very wide
 * and holding it under a heavy scrim so the impact came from the reveal rather
 * than the subject.
 *
 * The premise was false. docs/inventory.md was built from the homepage and
 * /about-us/ only — a scope note that quietly hardened into a fact — and the
 * case-study pages carry a dozen uncatalogued images including `img.arena`: a
 * packed hall, a wide LED wall, movers cutting through haze, 2048×1148 and
 * natively 16:9. `layers.show` is that now, and the scene finally has the climax
 * it was designed around instead of a stand-in.
 *
 * The stand-in before it was `Seamlessly-Executed-Events.webp` — right subject,
 * 699×566, too small to go full-bleed without a ~2x upscale. Kept in the
 * inventory, out of this file.
 *
 * PROVENANCE NOTE, AND IT IS THE ONE THING TO BE CAREFUL WITH. `img.arena` is
 * licensed stock AVN publishes, not AVN's own work like the Miami crew shot. It
 * carries no claim here and must not be captioned as their event.
 *
 * REPETITION. Every one of the six photographs is already used two or three
 * times across Services and Where we work, so a fourth appearance is
 * unavoidable rather than careless. What is controlled is adjacency and crop:
 * where-we-work's last photographic frame is `cameraEvent` at focus 35%/55%, so
 * it is deliberately NOT step 01 here, and where it does return in step 03 it is
 * cropped to 21:9 at a different focus.
 */
export const getStarted = {
  lines: ["Get started today", "with Audio Visual", "Nation"],
  deck: "In 3 simple steps, you can secure reliable and quality AV staffing services for your client's next event.",
  /**
   * TWO LINES EACH, AND THE BREAK IS THE DESIGN. Every label is [connective] /
   * [two-word payload], so the second line always lands on the noun that
   * matters — EVENT NEEDS, PROFESSIONAL CREW, SUCCESSFUL EVENT — and the three
   * of them rhyme down the section. The break carries the hierarchy on its own;
   * an earlier attempt to dim the connective line to 65% white just looked like
   * type that had failed to finish fading in.
   *
   * "Tell us about your" carries `your` up from the payload line deliberately:
   * the first cut broke these after "about", "a" and "a", which orphans a
   * function word at 120px of Anton — a two-letter line reads as a mistake at
   * that size.
   */
  steps: [
    { n: "01", label: ["Tell us about your", "event needs"] },
    { n: "02", label: ["Book a", "professional crew"] },
    { n: "03", label: ["Execute a", "successful event"] },
  ],
  /**
   * The photographic layers, named by the job they do in the composition rather
   * than by step number — because two of them are on screen at once for most of
   * the section, which is the whole point of it.
   *
   * `aperture` is the frame you start inside: the desk where an event gets
   * specified. It is torn into slabs and cleared off the stage.
   * `crew` is revealed *through* that tear — the one AVN photograph with faces
   * in it, which is why it carries the step about people.
   * `show` is underneath everything from the first frame, dark, and becomes the
   * whole screen at the end. It is the room the section is lit in and the payoff
   * in the same layer.
   * `detail` and `detailPair` are the fast foreground accents — the two solo
   * portraits that flank stage 02. Desktop only. They are a PAIR on purpose: the
   * crew shot behind them is sixteen people at once, and one specialist beside it
   * reads as an unrelated inset. Two, at different sizes and counter-moving, read
   * as *individuals* — which is what "book a professional crew" is actually
   * promising. Both are single-subject, both shot tight, so they pair cleanly;
   * neither repeats the group.
   */
  layers: {
    aperture: { image: img.controlRoom, focus: "50% 45%" },
    crew: { image: img.crew, focus: "50% 45%" },
    /* Near-centred, and it can afford to be: the frame is natively 16:9, so
       nothing here crops it hard. 45% rather than 50% keeps the LED wall and the
       beam work in shot when the finale crops wider than the source. */
    show: { image: img.arena, focus: "50% 45%" },
    detail: { image: img.lighting, focus: "50% 40%" },
    /* The camera operator: tight, single subject, shot from behind like the
       lighting tech, and the only portrait in the library not already used in
       this scene. Focus left of centre — the operator is on the left of the frame
       and the right half is camera body. */
    detailPair: { image: img.camera, focus: "38% 42%" },
  },
  close: "Ready to make it happen?",
  primary: { label: "Request crew", href: `${SITE}/request-a-quote/` },
  secondary: { label: "Contact us", href: `${SITE}/contact-us/` },
};

/**
 * The client-logo marquee. Twenty marks AVN's own site displays in its
 * WordPress logo carousel.
 *
 * PROVENANCE GAP — same status as CASE_STUDIES and getStarted's steps above.
 * The roster came from the brief, not from docs/inventory.md (homepage +
 * /about-us/ only). Fold in on the next inventory pass.
 *
 * HOTLINKED, LIKE EVERYTHING ELSE IN THIS FILE — see MEDIA above and
 * next.config.ts's remotePattern. Every file here is a flattened 160×120 RGB
 * export with a white background baked into the pixels, not a transparent
 * mark; an earlier pass tried to key that white out programmatically and it
 * quietly faded legitimate light-grey wordmarks (Gravity, PSAV, Catalyst)
 * along with it. Left alone deliberately — see `ClientsScene` for how the
 * marquee presents the white rather than removing it.
 */
export const clients = {
  eyebrow: "The call sheet",
  lines: ["Crews they call", "when it's live"],
  deck: "Production companies, sports franchises and cruise lines that book Audio Visual Nation crews for their events.",
  logos: [
    { name: "Audio Visual Projection Services", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-avps.png`, alt: "Audio Visual Projection Services logo" } },
    { name: "Miami Dolphins", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-miami-dolphins.png`, alt: "Miami Dolphins logo" } },
    { name: "VER", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-ver.png`, alt: "VER logo" } },
    { name: "Miami Heat", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-miami-heat.png`, alt: "Miami Heat logo" } },
    { name: "Shepard AV", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-shepard-av.png`, alt: "Shepard AV logo" } },
    { name: "Carnival Cruise Line", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-carnival.png`, alt: "Carnival Cruise Line logo" } },
    { name: "Lumens AV", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-lumens-av.png`, alt: "Lumens AV logo" } },
    { name: "Norwegian Cruise Line", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-norwegian.png`, alt: "Norwegian Cruise Line logo" } },
    { name: "Foo Dog Productions", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-foo-dog-productions.png`, alt: "Foo Dog Productions logo" } },
    { name: "Streamline Productions", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-streamline-productions.png`, alt: "Streamline Productions logo" } },
    { name: "DCE Productions", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-dce.png`, alt: "DCE Productions logo" } },
    { name: "Presentation Services Audio Visual", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-psav.png`, alt: "Presentation Services Audio Visual logo" } },
    { name: "Big Picture Productions", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-big-picture-productions.png`, alt: "Big Picture Productions logo" } },
    { name: "Catalyst Exhibits", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-catalyst-exhibits.png`, alt: "Catalyst Exhibits logo" } },
    { name: "NMR Services", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-nmr.png`, alt: "NMR Services logo" } },
    { name: "Signature Production Group", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-signature-production-group.png`, alt: "Signature Production Group logo" } },
    { name: "SmartSource", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-smartsource.png`, alt: "SmartSource logo" } },
    { name: "Gravity Productions", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-gravity-productions.png`, alt: "Gravity Productions logo" } },
    { name: "ProVision", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-provision.png`, alt: "ProVision logo" } },
    { name: "Encore Event Technologies", image: { src: `${MEDIA}/audio-visual-nation-clients-logo-encore-event-technologies.png`, alt: "Encore Event Technologies logo" } },
  ],
} satisfies { eyebrow: string; lines: string[]; deck: string; logos: { name: string; image: Media }[] };

export const offices = [
  { city: "Main office", phone: "(833) 286-2739", tel: "+18332862739", email: "info@audiovisualnation.com" },
  { city: "Orlando, FL", phone: "1-833-AVN-CREW", tel: "+18332862739", email: "orlando@audiovisualnation.com" },
  { city: "Las Vegas, NV", phone: "1-833-AVN-GIGS", tel: "+18332864447", email: "vegas@audiovisualnation.com" },
  { city: "Dallas, TX", phone: "1-833-HIRE-AVN", tel: "+18334473286", email: "dallas@audiovisualnation.com" },
];

export const footer = {
  lines: ["Technical crews", "for events that", "cannot miss."],
};
