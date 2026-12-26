"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { hierarchy, pack } from "d3-hierarchy";
import { groupNames, tools, type Tool } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";

const places = (k: number) => `${k} ${k > 1 ? "places" : "place"}`;

type Leaf = { tool: Tool; x: number; y: number; r: number };

/** Packed circles sized by how many places each tool was used, in black and white. */
export function Toolbox() {
  const [selected, setSelected] = useState("Go");
  const [hovered, setHovered] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);
  const [broken, setBroken] = useState<Set<string>>(new Set());
  const packRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  const leaves = useMemo<Leaf[]>(() => {
    type Node = { children?: Tool[] } & Partial<Tool>;
    const root = hierarchy<Node>({ children: tools }).sum((d) => (d.usedIn ? d.usedIn.length + 0.7 : 0));
    return pack<Node>().size([100, 100]).padding(1.1)(root).leaves().map((l) => ({ tool: l.data as Tool, x: l.x, y: l.y, r: l.r }));
  }, []);

  // pop in when the cloud scrolls into view, then drop the stagger so hover is instant
  useEffect(() => {
    const el = packRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          setShown(true);
          setTimeout(() => setSettled(true), 1400);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const tool = tools.find((t) => t.name === selected)!;
  const hoverTool = hovered ? tools.find((t) => t.name === hovered) : undefined;
  const hoverLeaf = hovered ? leaves.find((l) => l.tool.name === hovered) : undefined;
  const canHover = () => window.matchMedia("(hover: hover)").matches;

  return (
    <div className="tb">
      <div>
        <div
          id="pack"
          ref={packRef}
          role="group"
          aria-label="Tools, sized by how often I've used them"
          className={[shown || still ? "in" : "", hovered ? "dim" : ""].join(" ")}
          onPointerLeave={() => setHovered(null)}
        >
          {leaves.map((l, i) => {
            const t = l.tool;
            const hasIcon = t.icon && !broken.has(t.name);
            const small = l.r < 6.2 && hasIcon;
            const fs = Math.min(l.r * 0.3, (l.r * 1.5) / Math.max(t.name.length * 0.55, 2.4));
            return (
              <button
                key={t.name}
                className={`bub g-${t.group}${small ? " sm" : ""}`}
                aria-pressed={selected === t.name}
                aria-label={`${t.name}, used in ${places(t.usedIn.length)}`}
                style={{
                  left: `${l.x}%`,
                  top: `${l.y}%`,
                  width: `${l.r * 2}%`,
                  height: `${l.r * 2}%`,
                  fontSize: `${fs.toFixed(2)}cqw`,
                  transitionDelay: settled ? "0s" : `${(i * 0.025).toFixed(3)}s,0s,0s`,
                }}
                onPointerEnter={() => {
                  setHovered(t.name);
                  if (canHover()) setSelected(t.name);
                }}
                onClick={() => setSelected(t.name)}
              >
                {hasIcon && (
                  // eslint-disable-next-line @next/next/no-img-element -- tiny local SVG logos, no optimisation needed
                  <img
                    src={`/img/logos/${t.icon}.svg`}
                    alt=""
                    loading="lazy"
                    onError={() => setBroken((b) => new Set(b).add(t.name))}
                  />
                )}
                <span className="nm">{t.name}</span>
              </button>
            );
          })}
          {hoverTool && hoverLeaf && (
            <span className="tip on" style={{ left: `${hoverLeaf.x}%`, top: `${hoverLeaf.y - hoverLeaf.r}%` }}>
              {hoverTool.name} · {places(hoverTool.usedIn.length)}
            </span>
          )}
        </div>
        <ul className="legend" aria-hidden="true">
          <li><i className="g-fe" />Frontend</li>
          <li><i className="g-be" />Backend and data</li>
          <li><i className="g-ai" style={{ outline: "1px solid #555" }} />AI and desktop</li>
          <li><i className="g-ops" />Cloud and ops</li>
        </ul>
      </div>
      <div className="tb-info" aria-live="polite">
        <span className="grp">{groupNames[tool.group]}</span>
        <h3>{tool.name}</h3>
        <span className="cnt">Used in {places(tool.usedIn.length)}</span>
        <ul>
          {tool.usedIn.map((u, i) => (
            <li key={u}>
              {u}
              <span>{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
