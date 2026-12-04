import { useMemo, useState } from "react";
import { Baby, CookingPot, Package, Plus, Search, Shirt, Smartphone, Sparkles, Watch, type LucideIcon } from "lucide-react";
import { CATEGORIES, PRODUCTS, getCategory, type Product } from "../data/products";
import { useCart } from "../lib/cart";

const ICONS: Record<string, LucideIcon> = { Smartphone, Shirt, CookingPot, Sparkles, Watch, Baby };

export const formatUGX = (n: number) => `UGX ${n.toLocaleString("en-US")}`;

export function Shop() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (!q || `${p.name} ${p.description}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <section id="shop" className="scroll-mt-16 bg-brand-50/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Example items</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Shop the range</h2>
            <p className="mt-3 max-w-xl text-ink/65">
              A sample catalogue to preview the shopping experience. Prices are placeholders.
            </p>
          </div>

          <label className="relative block w-full md:w-80">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-600" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search items"
              className="h-12 w-full rounded-full border border-brand-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10"
            />
          </label>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Categories">
          {[{ slug: "all", name: "All items", icon: "Package" }, ...CATEGORIES].map((c) => {
            const active = category === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.slug)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-brand-600 text-white shadow-[0_8px_18px_-8px_rgb(200_16_46/0.8)]"
                    : "bg-white text-ink/75 ring-1 ring-brand-100 hover:text-brand-600"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {items.length === 0 ? (
          <p className="mt-16 text-center text-ink/60">No items match your search.</p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { add, qtyOf } = useCart();
  const category = getCategory(product.category);
  const Icon = (category && ICONS[category.icon]) || Package;
  const inCart = qtyOf(product.slug);
  const discount =
    product.compareAtUgx && product.compareAtUgx > product.priceUgx
      ? Math.round((1 - product.priceUgx / product.compareAtUgx) * 100)
      : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative grid h-40 place-items-center bg-gradient-to-br from-brand-50 to-brand-100 sm:h-48">
        <Icon className="h-14 w-14 text-brand-600 transition duration-300 group-hover:scale-110" strokeWidth={1.4} aria-hidden="true" />
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-wide text-white">
            Featured
          </span>
        )}
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[0.6rem] font-bold text-white">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[0.65rem] font-bold uppercase tracking-wider text-brand-600">{category?.name}</p>
        <h3 className="mt-1 font-semibold leading-snug">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink/60">{product.description}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-base font-extrabold sm:text-lg">{formatUGX(product.priceUgx)}</p>
            {product.compareAtUgx && product.compareAtUgx > product.priceUgx && (
              <p className="text-xs text-ink/45 line-through">{formatUGX(product.compareAtUgx)}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => add(product.slug)}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-brand-600 px-3.5 text-xs font-bold text-white transition hover:bg-brand-700 sm:px-4 sm:text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {inCart > 0 ? `In cart (${inCart})` : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
