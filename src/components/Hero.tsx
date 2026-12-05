import { ArrowRight, BadgeCheck, MapPin, MessageCircle, ShieldCheck, Tag } from "lucide-react";
import { LogoMark } from "./Logo";
import { StoreBg } from "./StoreBg";
import { BRAND, BRANCHES, SHOW_SHOP, waHref } from "../config";

export function Hero() {
  const openCount = BRANCHES.filter((b) => b.status === "open").length;
  const soonCount = BRANCHES.length - openCount;

  return (
    <section id="top" className="relative scroll-mt-16 overflow-hidden bg-brand-800 text-white">
      <StoreBg priority className="h-[20rem] object-[50%_30%] md:h-full" />
      <div className="absolute inset-x-0 top-0 h-[20rem] bg-gradient-to-b from-brand-900/20 via-transparent to-brand-800 md:hidden" aria-hidden="true" />
      <div className="absolute inset-0 hidden md:block md:bg-[linear-gradient(90deg,rgba(96,6,20,0.9)_0%,rgba(112,8,26,0.74)_38%,rgba(170,14,40,0.06)_100%)]" aria-hidden="true" />
      <div className="hero-grain absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 pb-20 pt-[15rem] sm:px-6 md:grid-cols-12 md:pb-28 md:pt-20 lg:px-8">
        <div className="reveal md:col-span-7">
          <LogoMark animate className="mb-5 h-32 w-32 text-white drop-shadow-[0_16px_30px_rgba(0,0,0,0.35)] sm:h-56 sm:w-56 md:h-72 md:w-72" />
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ring-white/25">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {openCount} open branches · {soonCount} opening soon
          </span>

          <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-extrabold leading-[0.95] tracking-tight">
            {BRAND.slogan.map((word, i) => (
              <span key={word} className={`block ${i === BRAND.slogan.length - 1 ? "text-white/70" : ""}`}>
                {word}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">{BRAND.description}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            {SHOW_SHOP && (
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-700 shadow-[0_14px_30px_-10px_rgb(0_0_0/0.4)] transition hover:-translate-y-0.5"
              >
                Browse the range
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href="#branches"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Find a branch
            </a>
            <a
              href={waHref("Hello China Town, I'd like to know more.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgb(37_211_102/0.8)] transition hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Quality checked
            </li>
            <li className="flex items-center gap-2">
              <Tag className="h-4 w-4" aria-hidden="true" /> {BRAND.announcement}
            </li>
          </ul>
        </div>

        <aside className="reveal md:col-span-5" style={{ animationDelay: "140ms" }}>
          <div className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur-md sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Our branches</p>
            <ul className="mt-4 divide-y divide-white/15">
              {BRANCHES.map((b) => (
                <li key={b.slug} className="flex items-center justify-between gap-4 py-3.5">
                  <span>
                    <span className="block font-semibold">{b.name}</span>
                    <span className="block text-xs text-white/70">{b.area}</span>
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide ${
                      b.status === "open" ? "bg-white text-brand-700" : "bg-white/15 text-white"
                    }`}
                  >
                    {b.status === "open" ? "Open" : "Soon"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-white/15 pt-4 text-sm text-white/80">Hours: {BRAND.hours}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
