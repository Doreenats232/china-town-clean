import { BRAND } from "../config";

/**
 * The real China Town mark, redrawn from the shop sign: a square frame with an opening
 * at the bottom and a maze-like "double arch" inside, turned 45 degrees into a diamond.
 * Drawn in a 600-unit square, then rotated and fitted into a 100-unit box.
 */
const FRAME = { d: "M215 580H20V20H580V580H395", w: 40 };
const MAZE = { d: "M130 300V130H248V472H370V130H472V300", w: 46 };
const MARK = [FRAME, MAZE];

/** animate = the mark draws itself, then a full white line keeps sweeping across it. */
export function LogoMark({ className = "", animate = false, color = "currentColor" }: { className?: string; animate?: boolean; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`${animate ? "logo-draw" : ""} ${className}`} fill="none" stroke={color} strokeLinecap="butt" strokeLinejoin="miter" aria-hidden="true">
      <g transform="translate(50 50) rotate(-45) scale(0.1133) translate(-300 -300)">
        {MARK.map((m) => (
          <path key={m.d} d={m.d} strokeWidth={m.w} pathLength={100} className="base" opacity={animate ? 0.6 : 1} />
        ))}
        {animate &&
          MARK.map((m, i) => (
            <path key={"c" + m.d} d={m.d} strokeWidth={m.w} pathLength={100} className={`chase chase-${i}`} />
          ))}
      </g>
    </svg>
  );
}

/** China Town wordmark with a red badge. Use tone="light" on dark backgrounds. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "light" ? "text-white" : "text-ink";
  const sub = tone === "light" ? "text-white/60" : "text-brand-600";
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 shadow-[0_6px_16px_-6px_rgb(200_16_46/0.8)] ring-1 ring-white/25">
        <LogoMark className="h-6 w-6 text-white" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.2rem] font-extrabold tracking-tight ${text}`}>{BRAND.name}</span>
        <span className={`mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.28em] ${sub}`}>{BRAND.country}</span>
      </span>
    </span>
  );
}
