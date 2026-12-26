"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import { useReducedMotion } from "@/lib/useReducedMotion";
import wideSrc from "@/public/img/hero-wide.jpg";
import tallSrc from "@/public/img/hero-tall.jpg";

// The hero photo is the largest thing on the first screen: a landscape crop for wide
// screens and a portrait crop for phones, each resized and converted (AVIF/WebP) per
// device by Next's image optimizer, and preloaded at high priority for its screen only.
const PHOTO_ALT = "Black and white portrait of Diwanshu, smiling, in glasses";
const WIDE_MEDIA = "(min-width: 901px)";
const TALL_MEDIA = "(max-width: 900px)";
const wide = getImageProps({ src: wideSrc, alt: PHOTO_ALT, sizes: "100vw" }).props;
const tall = getImageProps({ src: tallSrc, alt: PHOTO_ALT, sizes: "100vw" }).props;

const NAME = "Diwanshu · Diwanshu · ";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  preload(wide.src, { as: "image", imageSrcSet: wide.srcSet, imageSizes: "100vw", media: WIDE_MEDIA, fetchPriority: "high" });
  preload(tall.src, { as: "image", imageSrcSet: tall.srcSet, imageSizes: "100vw", media: TALL_MEDIA, fetchPriority: "high" });

  // photo zooms and fades as you scroll away
  useEffect(() => {
    const photo = photoRef.current;
    if (!photo || still) return;
    const onScroll = () => {
      const y = window.scrollY, h = window.innerHeight;
      if (y > h * 1.2) return;
      photo.style.transform = `scale(${1 + (y / h) * 0.12}) translateY(${y * 0.15}px)`;
      photo.style.opacity = String(1 - Math.min(0.7, (y / h) * 0.8));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [still]);

  // the name drifts, speeds up and leans with scrolling, letters swell near the cursor
  useEffect(() => {
    const hero = heroRef.current, track = trackRef.current;
    if (!hero || !track || still) return;
    const letters = [...track.querySelectorAll("span")] as HTMLElement[];
    const weights = new Float32Array(letters.length);
    let x = 0, dir = -1, boost = 0, lastY = window.scrollY;
    let mx = -9999, my = -9999, inHero = false, visible = true, raf = 0, last = performance.now();

    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; inHero = true; };
    const onLeave = () => { inHero = false; };
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (dy) dir = dy > 0 ? -1 : 1;
      boost = Math.min(40, boost + Math.abs(dy) * 0.6);
    };
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; });
    io.observe(hero);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        const w = (track.firstElementChild as HTMLElement).offsetWidth;
        x += dir * (60 + boost * 22) * dt;
        if (x <= -w) x += w;
        if (x > 0) x -= w;
        boost *= Math.exp(-3.2 * dt);
        const skew = -dir * Math.min(12, boost * 0.35);
        track.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
        const reach = window.innerWidth * 0.14;
        letters.forEach((el, i) => {
          let target = 0;
          if (inHero) {
            const r = el.getBoundingClientRect();
            if (r.right > -200 && r.left < window.innerWidth + 200) {
              const d = Math.hypot(r.left + r.width / 2 - mx, (r.top + r.height / 2 - my) * 0.6);
              target = Math.exp(-((d / reach) ** 2));
            }
          }
          weights[i] += (target - weights[i]) * (1 - Math.exp(-10 * dt));
          const k = weights[i];
          if (k > 0.002 || el.dataset.on) {
            el.style.fontVariationSettings = `'wght' ${Math.round(500 + 380 * k)}`;
            el.style.transform = `translateY(${-k * 0.06}em) scale(${1 + k * 0.04})`;
            el.dataset.on = k > 0.002 ? "1" : "";
          }
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [still]);

  return (
    <header className="hero" id="top" ref={heroRef}>
      <div className="photo-in">
        <div className="photo" ref={photoRef}>
          <picture>
            <source media={WIDE_MEDIA} srcSet={wide.srcSet} sizes="100vw" />
            <source media={TALL_MEDIA} srcSet={tall.srcSet} sizes="100vw" />
            <img {...wide} alt={PHOTO_ALT} loading="eager" fetchPriority="high" decoding="async" />
          </picture>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track" ref={trackRef}>
          {[0, 1, 2].map((copy) => (
            <div key={copy}>
              {[...NAME].map((ch, i) => (
                <span key={i}>{ch === " " ? "\u00a0" : ch}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <h1 className="sr-only">Diwanshu, full-stack engineer</h1>
      <div className="meta">
        <p>Based in India</p>
        <h2>
          <span className="mask">
            <span style={{ "--i": 0 } as CSSProperties}>Full-stack engineer</span>
          </span>
          <span className="mask">
            <span style={{ "--i": 1 } as CSSProperties}>Backend, product &amp; AI tools</span>
          </span>
        </h2>
      </div>
      <span className="scroll-cue" aria-hidden="true" />
    </header>
  );
}
