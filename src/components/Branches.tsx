import { useCallback, useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ChevronLeft, ChevronRight, Clock, Crosshair, ExternalLink, Loader2, MapPin, Navigation, Phone } from "lucide-react";
import { BRANCHES, telHref, type Branch } from "../config";

type LL = [number, number];
interface Route { km: number; min: number; approx: boolean }

const km = (a: LL, b: LL) => {
  const r = (x: number) => (x * Math.PI) / 180;
  const h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const photoUrl = (f: string) => `${import.meta.env.BASE_URL}branches/${f}`;

export function Branches() {
  const [slug, setSlug] = useState(BRANCHES[0].slug);
  const [me, setMe] = useState<LL | null>(null);
  const [routeOn, setRouteOn] = useState(false);
  const [route, setRoute] = useState<Route | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const active = BRANCHES.find((b) => b.slug === slug) ?? BRANCHES[0];

  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const pins = useRef<Record<string, L.Marker>>({});
  const meMarker = useRef<L.Marker | null>(null);
  const routeLayer = useRef<L.LayerGroup | null>(null);

  // build the map once
  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { zoomControl: false, scrollWheelZoom: false }).setView([active.lat, active.lng], 12);
    L.control.zoom({ position: "bottomright" }).addTo(m);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 19,
      attribution: "© OpenStreetMap contributors © CARTO",
    }).addTo(m);
    routeLayer.current = L.layerGroup().addTo(m);
    BRANCHES.forEach((b) => {
      pins.current[b.slug] = L.marker([b.lat, b.lng], { title: b.name, keyboard: true, icon: pinIcon(b, false) })
        .addTo(m)
        .on("click", () => setSlug(b.slug));
    });
    map.current = m;
    return () => {
      m.remove();
      map.current = null;
      pins.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // highlight the chosen pin and move there
  useEffect(() => {
    BRANCHES.forEach((b) => {
      const p = pins.current[b.slug];
      if (p) {
        p.setIcon(pinIcon(b, b.slug === slug));
        p.setZIndexOffset(b.slug === slug ? 1000 : 0);
      }
    });
    if (!routeOn) map.current?.flyTo([active.lat, active.lng], 14, { duration: 0.8 });
  }, [slug, routeOn, active.lat, active.lng]);

  // you-are-here dot
  useEffect(() => {
    if (!map.current || !me) return;
    meMarker.current?.remove();
    meMarker.current = L.marker(me, { icon: L.divIcon({ className: "", html: '<div class="ct-me"></div>', iconSize: [18, 18] }), interactive: false }).addTo(map.current);
  }, [me]);

  // draw the route
  useEffect(() => {
    const m = map.current;
    const layer = routeLayer.current;
    if (!m || !layer) return;
    layer.clearLayers();
    setRoute(null);
    if (!routeOn || !me) return;
    const dest: LL = [active.lat, active.lng];
    const ctrl = new AbortController();
    const fit = (b: L.LatLngBounds) => {
      const wide = window.innerWidth >= 640;
      m.fitBounds(b, { paddingTopLeft: [wide ? 60 : 30, 50], paddingBottomRight: [wide ? 60 : 30, wide ? 190 : 40] });
    };
    setBusy(true);
    fetch(`https://router.project-osrm.org/route/v1/driving/${me[1]},${me[0]};${dest[1]},${dest[0]}?overview=full&geometries=geojson`, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((j) => {
        const x = j.routes?.[0];
        if (!x) throw new Error("no route");
        const line = x.geometry.coordinates.map((c: number[]) => [c[1], c[0]] as LL);
        L.polyline(line, { color: "#000", weight: 11, opacity: 0.55, lineCap: "round" }).addTo(layer);
        const main = L.polyline(line, { color: "#ff2a3d", weight: 6, opacity: 1, lineCap: "round", lineJoin: "round" }).addTo(layer);
        L.polyline(line, { color: "#fff", weight: 2, opacity: 0.9, className: "route-flow" }).addTo(layer);
        setRoute({ km: x.distance / 1000, min: Math.round(x.duration / 60), approx: false });
        fit(main.getBounds());
      })
      .catch((e) => {
        if (e?.name === "AbortError") return;
        const d = km(me, dest);
        const l = L.polyline([me, dest], { color: "#ff2a3d", weight: 4, dashArray: "8 10" }).addTo(layer);
        setRoute({ km: d, min: Math.round((d / 25) * 60), approx: true });
        fit(l.getBounds());
      })
      .finally(() => setBusy(false));
    return () => ctrl.abort();
  }, [routeOn, me, active.lat, active.lng]);

  const locate = useCallback((then: (p: LL) => void) => {
    if (me) return then(me);
    if (!navigator.geolocation) return setMsg("Your browser can't share your location. Use Open in Google Maps instead.");
    setMsg("Finding your location…");
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const p: LL = [pos.coords.latitude, pos.coords.longitude];
        setMe(p);
        setMsg("");
        setBusy(false);
        then(p);
      },
      (err) => {
        setBusy(false);
        setMsg(err.code === 1 ? "Location is blocked. Allow location for this site in your browser, then try again." : "Couldn't get your location. Check GPS or internet and try again.");
      },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  }, [me]);

  const findNearest = () =>
    locate((p) => {
      const open = BRANCHES.filter((b) => b.status === "open");
      const best = open.reduce((a, b) => (km(p, [b.lat, b.lng]) < km(p, [a.lat, a.lng]) ? b : a));
      setSlug(best.slug);
      setRouteOn(true);
      setMsg(`Nearest open branch: ${best.name}`);
    });
  const showRoute = () => locate(() => setRouteOn(true));
  const pick = (s: string) => {
    setSlug(s);
    setRouteOn(false);
  };

  return (
    <section id="branches" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Find us</p>
        <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Our branches</h2>
        <p className="mt-3 max-w-xl text-ink/65">Tap a branch to see photos and details, or let us find the closest one and show you the route.</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={findNearest}
            disabled={busy}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-bold text-white shadow-[0_14px_28px_-12px_rgb(200_16_46/0.9)] transition hover:bg-brand-700 disabled:opacity-70"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Crosshair className="h-4 w-4" aria-hidden="true" />}
            Find my nearest branch
          </button>
          <p className="text-sm font-medium text-ink/70" role="status">{msg}</p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {BRANCHES.map((b) => {
              const sel = b.slug === slug;
              return (
                <li key={b.slug}>
                  <button
                    type="button"
                    onClick={() => pick(b.slug)}
                    aria-pressed={sel}
                    className={`w-full rounded-2xl border p-4 text-left transition ${sel ? "border-brand-600 bg-brand-600 text-white" : "border-ink/10 bg-white hover:border-brand-300"}`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-bold">{b.name}</span>
                      <span className={`text-xs font-semibold ${sel ? "text-white/85" : "text-brand-600"}`}>
                        {me ? `${km(me, [b.lat, b.lng]).toFixed(1)} km` : b.status === "open" ? "Open" : "Soon"}
                      </span>
                    </span>
                    <span className={`mt-1 block text-sm ${sel ? "text-white/80" : "text-ink/60"}`}>{b.area}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-3xl bg-[#0b0b10] ring-1 ring-ink/10">
              <div ref={el} className="h-[420px] w-full sm:h-[600px]" role="application" aria-label="Map of China Town branches" />
              {route && (
                <div className="absolute left-3 top-3 z-[500] rounded-2xl bg-black/80 px-4 py-2.5 text-white shadow-lg backdrop-blur">
                  <p className="text-lg font-extrabold leading-tight">{route.min} min · {route.km.toFixed(1)} km</p>
                  <p className="text-[0.7rem] text-white/65">{route.approx ? "Straight line (route unavailable)" : "Driving, without traffic"} to {active.name}</p>
                </div>
              )}
              <div className="p-3 sm:absolute sm:bottom-4 sm:left-4 sm:z-[500] sm:w-[340px] sm:p-0">
                <BranchCard b={active} routing={routeOn} onRoute={showRoute} busy={busy} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function pinIcon(b: Branch, on: boolean) {
  return L.divIcon({ className: "", html: `<div class="ct-pin${b.status === "opening_soon" ? " soon" : ""}${on ? " on" : ""}"></div>`, iconSize: [34, 34], iconAnchor: [17, 34] });
}

function BranchCard({ b, routing, onRoute, busy }: { b: Branch; routing: boolean; onRoute: () => void; busy: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [b.slug]);
  const photos = b.photos ?? [];
  const n = Math.max(photos.length, 1);
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}&travelmode=driving`;
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-12px_rgb(0_0_0/0.6)] ring-1 ring-black/10">
      <div className="relative h-36 bg-brand-50">
        {photos.length ? <img src={photoUrl(photos[i % n])} alt={`${b.name} store`} className="h-full w-full object-cover" /> : <StoreArt name={b.name} />}
        {photos.length > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => setI((i + n - 1) % n)} className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" aria-label="Next photo" onClick={() => setI((i + 1) % n)} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white"><ChevronRight className="h-4 w-4" /></button>
          </>
        )}
        <span className={`absolute right-2 top-2 rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wide ${b.status === "open" ? "bg-emerald-500 text-white" : "bg-amber-400 text-black"}`}>{b.status === "open" ? "Open" : "Opening soon"}</span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-extrabold leading-tight">China Town · {b.name}</h3>
        <p className="mt-1.5 flex items-start gap-2 text-sm text-ink/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{b.address}</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-ink/70"><Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />{b.hours}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={onRoute} disabled={busy} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-70">
            <Navigation className="h-4 w-4" aria-hidden="true" /> {routing ? "Route shown" : "Route"}
          </button>
          <a href={gmaps} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/15 px-4 text-sm font-bold text-ink/80 hover:border-brand-600 hover:text-brand-600">
            <ExternalLink className="h-4 w-4" aria-hidden="true" /> Google Maps
          </a>
          {b.phone && (
            <a href={telHref(b.phone)} aria-label={`Call ${b.name}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/80 hover:border-brand-600 hover:text-brand-600">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/** Placeholder storefront until real photos are added in config. */
function StoreArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 340 144" className="h-full w-full" role="img" aria-label={`${name} storefront illustration`} preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6e8" /><stop offset="1" stopColor="#fff5f5" /></linearGradient></defs>
      <rect width="340" height="144" fill="url(#sk)" />
      <rect x="40" y="38" width="260" height="90" rx="6" fill="#fff" stroke="#c8102e" strokeWidth="3" />
      <rect x="40" y="38" width="260" height="30" rx="6" fill="#c8102e" />
      <text x="170" y="59" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="sans-serif">CHINA TOWN</text>
      <rect x="62" y="82" width="70" height="46" fill="#ffc9ce" /><rect x="208" y="82" width="70" height="46" fill="#ffc9ce" />
      <rect x="148" y="78" width="44" height="50" fill="#7f0b1c" />
      <rect x="0" y="128" width="340" height="16" fill="#e9d5d7" />
    </svg>
  );
}
