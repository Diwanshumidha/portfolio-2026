"use client";

import { useEffect, useState } from "react";
import { links, nav } from "@/lib/content";
import { getLenis } from "./SmoothScroll";
import { SwellText } from "./SwellText";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // clear at the very top, a blurred bar once scrolling, tucked away while scrolling down
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 4);
      setSolid(y > window.innerHeight * 0.8);
      setAway(y > window.innerHeight * 0.9 && y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // underline the section in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? null : e.target.id);
        }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...nav.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // phone menu: lock scroll, close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) getLenis()?.stop();
    else getLenis()?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cls = [scrolled && "scrolled", solid && "solid", away && !open && "away", open && "open"].filter(Boolean).join(" ");

  return (
    <>
      <nav className={cls} onFocus={() => setAway(false)}>
        <a href="#top" className="logo" aria-label="Diwanshu, back to top">
          <SwellText text="Diwanshu" />
        </a>
        <div className="nav-r">
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={active === n.id ? "on" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="nav-sep" aria-hidden="true" />
          <span className="nav-ext">
            <a href={links.github}>GitHub</a>/<a href={links.linkedin}>LinkedIn</a>
          </span>
        </div>
        <button className="menu-btn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen((o) => !o)}>
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
      </nav>
      <div className={`sheet${open ? " open" : ""}`} id="sheet" aria-hidden={!open}>
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {n.label}
          </a>
        ))}
        <p>
          <a href={links.github} style={{ font: "inherit", border: 0, padding: 0 }} tabIndex={open ? 0 : -1}>
            GitHub
          </a>
          <a href={links.linkedin} style={{ font: "inherit", border: 0, padding: 0 }} tabIndex={open ? 0 : -1}>
            LinkedIn
          </a>
        </p>
      </div>
    </>
  );
}
