import { useState } from "react";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { BRAND, SHOW_SHOP, waHref } from "../config";
import { useCart } from "../lib/cart";
import { Logo } from "./Logo";

const NAV = [
  ...(SHOW_SHOP ? [{ href: "#shop", label: "Shop" }] : []),
  { href: "#branches", label: "Branches" },
  { href: "#socials", label: "Social media" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label={`${BRAND.name} home`} className="shrink-0">
          <Logo />
        </a>

        <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/75 transition hover:bg-brand-50 hover:text-brand-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={waHref("Hello China Town, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full border border-ink/10 px-3.5 text-sm font-semibold text-ink/80 transition hover:border-[#25D366] hover:text-[#128C7E] lg:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>

          {SHOW_SHOP && (
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${count} items`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full bg-brand-600 px-4 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgb(200_16_46/0.7)] transition hover:bg-brand-700"
            >
              <ShoppingBag className="h-4.5 w-4.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[0.7rem] font-bold text-brand-600">
                  {count}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-brand-100 bg-white px-4 py-3 md:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-3 py-3 text-base font-semibold text-ink/85 hover:bg-brand-50 hover:text-brand-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
