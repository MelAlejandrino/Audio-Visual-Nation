"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

/**
 * Lenis owns scrolling for the whole page. It drives real scrollTop, so
 * Framer Motion's useScroll and native anchor targets both keep working —
 * this adds inertia, it does not virtualise the scroll position.
 *
 * With reduced motion requested we hand scrolling straight back to the browser.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        wheelMultiplier: 1,
        smoothWheel: true,
        // in-page nav (#capability, #request-crew) routes through Lenis
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
