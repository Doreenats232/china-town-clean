import { BRAND } from "../config";

/** China Town wordmark with a red badge. Use tone="light" on dark backgrounds. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "light" ? "text-white" : "text-ink";
  const sub = tone === "light" ? "text-white/60" : "text-brand-600";
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 shadow-[0_6px_16px_-6px_rgb(200_16_46/0.8)] ring-1 ring-white/25">
        <span className="font-display text-[15px] font-black leading-none tracking-tight text-white">CT</span>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.2rem] font-extrabold tracking-tight ${text}`}>{BRAND.name}</span>
        <span className={`mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.28em] ${sub}`}>{BRAND.country}</span>
      </span>
    </span>
  );
}
