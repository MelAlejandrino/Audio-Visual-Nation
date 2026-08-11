/**
 * Timeline invariants for GetStartedScene. Run it with `node`:
 *
 *   node components/scenes/getStarted.timeline.check.mjs
 *
 * The scene hands three labels over three photographic states inside one pinned
 * viewport, and the ordering errors are a few hundredths of scroll progress wide
 * — too small to localise by eye ("the labels switch too early") and instant to
 * catch by arithmetic. It has caught two real bugs.
 *
 * The ramps below MIRROR the constants in GetStartedScene.tsx; they are not
 * imported because that file is a client component full of JSX and Framer hooks.
 * **Copy any number you change over by hand and re-run this.**
 */
import assert from "node:assert/strict";

/* Piecewise-linear with clamping — the same thing useTransform does. */
const at = (stops, out, p) => {
  if (p <= stops[0]) return out[0];
  if (p >= stops[stops.length - 1]) return out[out.length - 1];
  for (let i = 0; i < stops.length - 1; i++) {
    if (p >= stops[i] && p <= stops[i + 1]) {
      const t = (p - stops[i]) / (stops[i + 1] - stops[i]);
      return out[i] + t * (out[i + 1] - out[i]);
    }
  }
};

// ---- mirrored from GetStartedScene.tsx -------------------------------------
const TRACK_SVH = 360; // SceneTrack height; scrub distance is TRACK_SVH - 100.
const SLAB_RANGE = [0, 0.2, 0.3, 0.4];
const SLAB_FADE = [0.26, 0.38];
const STAGES = [
  { opacity: { at: [0, 0.26, 0.34], to: [1, 1, 0] } },
  { opacity: { at: [0.4, 0.48, 0.66, 0.74], to: [0, 1, 1, 0] } },
  { opacity: { at: [0.8, 0.88, 1], to: [0, 1, 1] } },
];
const slabOpacity = (p) => at(SLAB_FADE, [1, 0], p);
const crewOpacity = (p) => at([0.66, 0.78], [1, 0], p);
const crewScale = (p) => at([0, 0.22, 0.48, 0.66, 1], [0.88, 0.88, 1.2, 1.28, 1.4], p);
const groupScale = (p) => at(SLAB_RANGE, [0.98, 1.08, 1.18, 1.24], p);
const label = (i, p) => at(STAGES[i].opacity.at, STAGES[i].opacity.to, p);

const step = 0.002;
const ps = [];
for (let p = 0; p <= 1.0000001; p += step) ps.push(Math.round(p * 10000) / 10000);

// 1. No two labels visible at once — stacked in one slot, so overlap = ghosting.
for (const p of ps) {
  const lit = [0, 1, 2].map((i) => label(i, p)).filter((o) => o > 0.02);
  assert.ok(lit.length <= 1, `two labels visible at p=${p}: ${lit}`);
}

// 2. Exactly one label is fully lit at each stage's plateau, and there is always
//    a label somewhere (no long dead gap).
for (const [i, p] of [[0, 0.1], [1, 0.5], [2, 0.9]]) {
  assert.equal(label(i, p), 1, `label ${i} not full at p=${p}`);
}
/* Two deliberate label-free beats, ~0.06 each: one over the tear, one over the
   lights coming up. The image has the stage to itself during both transitions,
   which is the point — but they must not grow into dead air. */
const dead = ps.filter((p) => [0, 1, 2].every((i) => label(i, p) < 0.02));
assert.ok(dead.length * step < 0.18, `dead label gap too long: ${dead.length * step}`);

// 3. THE BUG THAT WAS REPORTED. A label must never caption the previous image.
//    The threshold is >0 and not ">0.3": at 120px of Anton even a 15%-opaque
//    title is plainly readable, and the first fix set the slab fade to end
//    *after* label 02 began, which passed a lenient check and still looked wrong.
for (const p of ps) {
  if (label(1, p) > 0) {
    assert.equal(slabOpacity(p), 0, `slabs still visible under label 02 at p=${p}`);
  }
  if (label(2, p) > 0) {
    assert.equal(crewOpacity(p), 0, `crew still visible under label 03 at p=${p}`);
  }
}

// 4. The crew must stay hidden behind the aperture until the tear opens, or it
//    gives itself away. Same base box, both centred, so scale decides.
for (const p of ps.filter((p) => p <= SLAB_FADE[0])) {
  assert.ok(
    groupScale(p) - crewScale(p) > 0.06,
    `crew could peek at p=${p}: group ${groupScale(p).toFixed(3)} vs crew ${crewScale(p).toFixed(3)}`,
  );
}

// 5. Each stage plateau shows exactly one image layer.
assert.equal(slabOpacity(0.1), 1, "slabs should be whole in stage 01");
assert.equal(slabOpacity(0.5), 0, "slabs should be gone in stage 02");
assert.equal(crewOpacity(0.5), 1, "crew should be present in stage 02");
assert.equal(crewOpacity(0.9), 0, "crew should be gone in stage 03");

// 6. Transitions need real scroll distance, not just a wide progress window — a
//    window costs `window * (TRACK_SVH - 100)` svh of scrolling. At 220svh a
//    0.06 label handover was 7svh, which reads as a snap however small the
//    travel. Anything under ~15svh is too fast to feel like a transition.
const scrub = TRACK_SVH - 100;
const svh = (w) => w * scrub;
const handovers = [
  ["label 01 out", 0.34 - 0.26],
  ["label 02 in", 0.48 - 0.4],
  ["label 02 out", 0.74 - 0.66],
  ["label 03 in", 0.88 - 0.8],
  ["the tear", SLAB_FADE[1] - SLAB_FADE[0]],
];
for (const [name, w] of handovers) {
  assert.ok(svh(w) >= 15, `${name} is only ${svh(w).toFixed(1)}svh of scroll — too fast`);
}

// 7. Every settled hold must still have something moving slowly inside it, or the
//    extra track length reads as frozen. (This is the failure that made an earlier
//    300svh cut feel stuck.) Checked via the two layers that carry the holds.
for (const [name, a, b, fn] of [
  ["stage 01 (aperture grows)", 0.02, 0.24, groupScale],
  ["stage 02 (crew grows)", 0.5, 0.64, crewScale],
]) {
  assert.ok(Math.abs(fn(b) - fn(a)) > 0.02, `${name} is static across its hold`);
}

console.log(
  `timeline OK — labels never caption the previous image; ` +
    `slowest handover ${Math.min(...handovers.map(([, w]) => svh(w))).toFixed(0)}svh`,
);
