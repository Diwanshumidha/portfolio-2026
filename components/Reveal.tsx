"use client";

import { useEffect } from "react";

/**
 * Adds `.in` once to animated groups as they scroll into view: `.reveal` (fade up),
 * `.lines` (masked heading lines), `.chips`, `.zoom`, `.stagger`, `.fit`. Mount once per page.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal, .lines, .chips, .zoom, .stagger, .fit").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
