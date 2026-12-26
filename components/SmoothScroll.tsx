"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** The page's Lenis instance, or null before it mounts (or on the server). */
export const getLenis = () => lenis;

/**
 * Inertia smooth scrolling for the whole page. Lenis moves the native scroll
 * position, so sticky elements and scroll listeners keep working. It turns
 * itself off for visitors who prefer reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      smoothKeyboard: true,
      stopInertiaOnNavigate: true,
      // in-page links (#work, #contact…) glide too, landing just below the navbar
      anchors: { offset: -64, duration: 1.4 },
    });
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
