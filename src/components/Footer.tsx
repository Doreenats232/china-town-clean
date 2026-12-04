import { MessageCircle } from "lucide-react";
import { BRAND, BRANCHES, SHOW_SHOP, SOCIALS, telHref, waHref } from "../config";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs font-display text-xl italic leading-snug text-white/90">
            {BRAND.slogan.join(" ")}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.platform} ${s.handle}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/85 transition hover:bg-white hover:text-brand-700"
              >
                <SocialIcon id={s.id} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SHOW_SHOP && (
              <li>
                <a className="text-white/80 hover:text-white" href="#shop">Example items</a>
              </li>
            )}
            <li><a className="text-white/80 hover:text-white" href="#branches">Our branches</a></li>
            <li><a className="text-white/80 hover:text-white" href="#socials">Social media</a></li>
            <li><a className="text-white/80 hover:text-white" href="#contact">Contact us</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Branches</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {BRANCHES.map((b) => (
              <li key={b.slug} className="flex items-center gap-2 text-white/80">
                {b.name}
                {b.status !== "open" && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-white/70">Soon</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {BRAND.phones.slice(0, 3).map((p) => (
              <li key={p.number}>
                <a className="text-white/85 hover:text-white" href={telHref(p.number)}>{p.number}</a>
                <span className="ml-2 text-xs text-white/50">{p.label}</span>
              </li>
            ))}
            {BRAND.contactEmail && (
              <li>
                <a className="text-white/85 hover:text-white" href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a>
              </li>
            )}
            <li>
              <a className="inline-flex items-center gap-2 font-semibold text-white hover:underline" href={waHref("Hello China Town!")} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp {BRAND.whatsapp}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} China Town Uganda. All rights reserved.</p>
          <p>{BRAND.hours}</p>
        </div>
      </div>
    </footer>
  );
}
