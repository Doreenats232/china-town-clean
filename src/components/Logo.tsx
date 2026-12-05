import { BRAND } from "../config";

const MARK = ["M50 5 92 47 78 61", "M50 95 8 53 22 39", "M50 28 72 50 50 72 28 50Z"];

/** The China Town maze-diamond mark. animate = draws itself, then light streaks chase along the lines. */
export function LogoMark({ className = "", animate = false, color = "currentColor" }: { className?: string; animate?: boolean; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`${animate ? "logo-draw" : ""} ${className}`} fill="none" stroke={color} strokeWidth={animate ? 4 : 8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {MARK.map((d) => (
        <path key={d} d={d} className="base" opacity={animate ? 0.3 : 1} />
      ))}
      {animate &&
        MARK.map((d, i) => (
          <path key={"c" + d} d={d} pathLength={100} className={`chase chase-${i}`} strokeWidth={5} />
        ))}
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
