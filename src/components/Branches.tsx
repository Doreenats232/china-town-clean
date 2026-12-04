import { useState } from "react";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { BRANCHES, telHref, type Branch } from "../config";

export function Branches() {
  const [activeSlug, setActiveSlug] = useState(BRANCHES[0].slug);
  const active: Branch = BRANCHES.find((b) => b.slug === activeSlug) ?? BRANCHES[0];

  const bbox = [active.lng - 0.012, active.lat - 0.008, active.lng + 0.012, active.lat + 0.008].join(",");
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${active.lat},${active.lng}`;
  const directions = `https://www.google.com/maps/search/?api=1&query=${active.lat},${active.lng}`;

  return (
    <section id="branches" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Find us</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Our branches</h2>
        <p className="mt-3 max-w-xl text-ink/65">Visit any branch in Kampala and Wakiso. Select one to see it on the map.</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <ul className="space-y-3 lg:col-span-5">
            {BRANCHES.map((b) => {
              const selected = b.slug === active.slug;
              return (
                <li key={b.slug}>
                  <button
                    type="button"
                    onClick={() => setActiveSlug(b.slug)}
                    aria-pressed={selected}
                    className={`w-full rounded-2xl border p-5 text-left transition ${
                      selected
                        ? "border-brand-600 bg-brand-50 shadow-[0_10px_28px_-16px_rgb(200_16_46/0.6)]"
                        : "border-ink/10 bg-white hover:border-brand-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-bold">{b.name}</h3>
                      <StatusPill status={b.status} />
                    </div>
                    <p className="mt-2 flex items-start gap-2 text-sm text-ink/65">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      {b.address}
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 text-sm text-ink/65">
                      <Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                      {b.hours}
                    </p>
                    {b.note && <p className="mt-2 text-xs font-medium text-brand-700">{b.note}</p>}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 lg:col-span-7">
            <iframe
              key={active.slug}
              title={`Map showing ${active.name}`}
              src={mapSrc}
              loading="lazy"
              className="h-[360px] w-full border-0 sm:h-[460px]"
            />
            <div className="flex flex-wrap items-center gap-3 p-5">
              <div className="mr-auto min-w-0">
                <p className="font-bold">{active.name}</p>
                <p className="truncate text-sm text-ink/60">{active.address}</p>
              </div>
              <a
                href={directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
              </a>
              {active.phone && (
                <a
                  href={telHref(active.phone)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 px-5 text-sm font-bold text-ink/80 transition hover:border-brand-600 hover:text-brand-600"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" /> {active.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusPill({ status }: { status: Branch["status"] }) {
  const open = status === "open";
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wide ${
        open ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
      }`}
    >
      {open ? "Open" : "Opening soon"}
    </span>
  );
}
