import { StoreBg } from "./StoreBg";
import { ArrowUpRight } from "lucide-react";
import { SOCIALS } from "../config";
import { SocialIcon, brandColor } from "./SocialIcon";

export function Socials() {
  return (
    <section id="socials" className="relative scroll-mt-16 overflow-hidden bg-ink py-20 text-white">
      <StoreBg className="object-[50%_30%] opacity-40 h-full" />
      <div className="absolute inset-0 bg-ink/70" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">Follow us</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Visit us on our social media
          </h2>
          <p className="mt-3 text-white/65">
            New arrivals, deals, branch openings and behind-the-scenes videos. Follow China Town on the platforms below.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOCIALS.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/10 hover:ring-white/25"
              >
                <span
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-lg ring-1 ring-white/25"
                  style={{ backgroundColor: brandColor(s.id) }}
                >
                  <SocialIcon
                    id={s.id}
                    className={`h-7 w-7 ${s.id === "snapchat" ? "text-ink" : "text-white"}`}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{s.platform}</span>
                  <span className="block truncate text-sm text-white/60">{s.handle}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
