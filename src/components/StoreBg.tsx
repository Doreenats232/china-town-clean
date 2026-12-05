/** Real China Town storefront photo, used as a full-bleed background layer. */
const base = import.meta.env.BASE_URL;

export function StoreBg({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <img
      src={`${base}store-1280.jpg`}
      srcSet={`${base}store-800.jpg 800w, ${base}store-1280.jpg 1280w`}
      sizes="100vw"
      alt=""
      aria-hidden="true"
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={`pointer-events-none absolute inset-x-0 top-0 w-full select-none object-cover ${className.includes("h-") ? "" : "h-full"} ${className}`}
    />
  );
}
