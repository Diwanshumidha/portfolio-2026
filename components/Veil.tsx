import type { CSSProperties } from "react";

/**
 * Opening veil: "Diwanshu" rises letter by letter over a light screen, then a
 * circle opens from the centre onto the hero. Pure CSS, so it plays before
 * hydration; it hides itself when done and is skipped for reduced motion.
 */
export function Veil() {
  return (
    <div className="veil" aria-hidden="true">
      <div className="veil-in">
        <div className="veil-name">
          {[..."Diwanshu"].map((ch, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {ch}
            </span>
          ))}
        </div>
        <div className="veil-line" />
        <div className="veil-role">Full-stack engineer</div>
      </div>
    </div>
  );
}
