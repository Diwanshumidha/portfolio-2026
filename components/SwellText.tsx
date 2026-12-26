"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Splits text into letters that swell heavier (and lift a little) near the cursor.
 * Used for the nav logo; the hero name has its own loop because it also drifts.
 */
export function SwellText({ text, reach = 34, lift = 2.5, accent = true }: { text: string; reach?: number; lift?: number; accent?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const host = ref.current;
    if (!host || still) return;
    const letters = [...host.children] as HTMLElement[];
    const k = new Float32Array(letters.length);
    let mx: number | null = null;
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      let moving = false;
      letters.forEach((el, i) => {
        let t = 0;
        if (mx !== null) {
          const r = el.getBoundingClientRect();
          t = Math.exp(-(((r.left + r.width / 2 - mx) / reach) ** 2));
        }
        k[i] += (t - k[i]) * (1 - Math.exp(-14 * dt));
        if (Math.abs(t - k[i]) > 0.003) moving = true;
        el.style.fontVariationSettings = `'wght' ${Math.round(500 + 400 * k[i])}`;
        el.style.transform = `translateY(${-k[i] * lift}px)`;
        if (accent) el.style.color = k[i] > 0.5 ? "var(--hi)" : "";
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      go();
    };
    const leave = () => {
      mx = null;
      go();
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [still, reach, lift, accent]);

  return (
    <span ref={ref} aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i}>{ch}</span>
      ))}
    </span>
  );
}
