"use client";

import { useEffect, useState } from "react";

/** Tabs above the stacked project cards; the one in view is underlined. */
export function WorkTabs({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id.replace(/^p-/, ""));
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((it) => {
      const el = document.getElementById(`p-${it.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="tabs">
      {items.map((it) => (
        <a key={it.id} href={`#p-${it.id}`} className={active === it.id ? "on" : undefined}>
          {it.label}
        </a>
      ))}
    </div>
  );
}
