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

export type Media = { src: string; alt: string };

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

export const hero = {
  /** The wordmark, stacked. This is the h1 — the company name is the headline. */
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
 * claims and are fixed; the photography pairing is art direction.
 *
 * IMAGE SPREAD. There are six photographs and nine services, so repetition is
 * unavoidable — but it is capped at twice each and never adjacent, because as
 * full-bleed panels two identical screens a few scrolls apart read as a bug.
 * `focus` shifts object-position so a reused photograph is cropped differently
 * the second time and does not announce itself as the same frame.
 *
 * If better photography ever arrives, give every row its own image and the
 * `focus` values can go with it.
 */
export const services = {
  eyebrow: "(01) — Services",
  lines: ["Every technical", "role a show", "needs."],
  rows: [
    { n: "01", title: "Audio", detail: "Engineering · Technician · Stagehand", image: img.console, focus: "50% 45%" },
    { n: "02", title: "Video", detail: "Production · Engineering · Playback", image: img.controlRoom, focus: "60% 40%" },
    { n: "03", title: "Lighting", detail: "Design · Engineering · Master Electrician", image: img.lighting, focus: "50% 35%" },
    /* focus sits high in this frame on purpose: its lower half is an
       out-of-focus audience foreground, and cropping there gave LED an almost
       entirely black panel. */
    { n: "04", title: "LED", detail: "Wall technology · Programming", image: img.cameraEvent, focus: "55% 22%" },
    { n: "05", title: "Camera", detail: "Operation · Stationary and handheld", image: img.camera, focus: "45% 40%" },
    { n: "06", title: "Stage", detail: "Setup · Set strike · Scenic carpentry", image: img.crew, focus: "50% 55%" },
    { n: "07", title: "Projection", detail: "Projection · PowerPoint · Digital media", image: img.lighting, focus: "25% 60%" },
    { n: "08", title: "Technical", detail: "Direction · Project management · Labor coordination", image: img.console, focus: "30% 60%" },
    { n: "09", title: "Network", detail: "Computer network · Live stream · Vmix", image: img.controlRoom, focus: "25% 65%" },
  ],
};

export const whereWeWork = {
  eyebrow: "(02) — Where we work",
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
const CASE_STUDIES = "https://audiovisualnation.com/case-studies";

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

export const offices = [
  { city: "Main office", phone: "(833) 286-2739", tel: "+18332862739", email: "info@audiovisualnation.com" },
  { city: "Orlando, FL", phone: "1-833-AVN-CREW", tel: "+18332862739", email: "orlando@audiovisualnation.com" },
  { city: "Las Vegas, NV", phone: "1-833-AVN-GIGS", tel: "+18332864447", email: "vegas@audiovisualnation.com" },
  { city: "Dallas, TX", phone: "1-833-HIRE-AVN", tel: "+18334473286", email: "dallas@audiovisualnation.com" },
];

export const footer = {
  lines: ["Technical crews", "for events that", "cannot miss."],
};
