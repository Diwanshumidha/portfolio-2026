import type { CSSProperties, ReactNode } from "react";

type Tag = "h2" | "h3" | "p";

/**
 * A heading whose lines rise one after another from behind a mask when it
 * scrolls into view. Pass one array item per line.
 */
export function Lines({ as: As = "h2", className = "", lines }: { as?: Tag; className?: string; lines: ReactNode[] }) {
  return (
    <As className={`lines ${className}`.trim()}>
      {lines.map((line, i) => (
        <span key={i} className="mask">
          <span className="line" style={{ "--i": i } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </As>
  );
}

/** Small label above a section: the dash draws in, then the text fades. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow reveal">
      <span>{children}</span>
    </p>
  );
}

/**
 * Pills with a light that travels around the border. They pop in one by one
 * when the group scrolls into view; each starts its loop at a different point.
 */
export function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((t, i) => (
        <span key={t} className="chip" style={{ "--i": i, "--d": `-${((i * 1.7) % 6).toFixed(1)}s` } as CSSProperties}>
          <span>{t}</span>
        </span>
      ))}
    </div>
  );
}

/** Sets the stagger index (--i) on a child of a .zoom or .stagger group. */
export const idx = (i: number) => ({ "--i": i }) as CSSProperties;
