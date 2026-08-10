"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cta, nav } from "@/lib/content";

/**
 * Channels, not tokens: useTransform interpolates numerically, so it needs the
 * components rather than a var(). Keep these in step with --color-ground and
 * --color-signal in globals.css.
 */
const GROUND = "8, 8, 10";
const RULE = "75, 111, 255";

/**
 * Quiet while the page performs. It compresses slightly and picks up a surface
 * once the page has moved — it never becomes a floating pill.
 */
export function Nav() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Reaches opacity fast and lands high: full-bleed photography passes under
  // this bar within the first screen, and a lit concert frame is bright enough
  // to wash out light type. A slow ramp to a thin wash leaves the nav unreadable.
  const background = useTransform(scrollY, [0, 120], [`rgba(${GROUND}, 0)`, `rgba(${GROUND}, 0.92)`]);
  // The rule is signal blue and arrives with the surface — the one line of light
  // that stays on screen the whole way down.
  const borderColor = useTransform(scrollY, [0, 120], [`rgba(${RULE}, 0)`, `rgba(${RULE}, 0.55)`]);
  const paddingBlock = useTransform(scrollY, [0, 240], [20, 10]);

  // With motion off the settled, legible state is the only state.
  const style = reduce
    ? { background: `rgba(${GROUND}, 0.92)`, borderColor: `rgba(${RULE}, 0.55)`, paddingBlock: 12 }
    : { background, borderColor, paddingBlock };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={style} className="border-b backdrop-blur-[3px]">
        <div className="mx-auto flex w-full max-w-[1280px] items-center gap-6 px-6">
          <a
            href="#top"
            className="font-condensed text-xl uppercase tracking-[0.01em] text-ink transition-colors duration-150 hover:text-signal-hot"
          >
            <span className="underline-reveal">Audio Visual Nation</span>
          </a>

          <nav aria-label="Primary" className="ml-auto hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mono text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                <span className="underline-reveal">{item.label}</span>
              </a>
            ))}
          </nav>

          <a
            href={cta.primary.href}
            className="press mono ml-auto rounded-[2px] border border-rule-strong px-4 py-2.5 text-ink hover:border-signal hover:bg-signal/15 hover:text-signal-hot md:ml-0"
          >
            {cta.primary.label} <span className="arrow">↗</span>
          </a>
        </div>
      </motion.div>
    </header>
  );
}
