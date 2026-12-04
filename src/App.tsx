import { MessageCircle } from "lucide-react";
import { BRAND, SHOW_SHOP, waHref } from "./config";
import { CartProvider } from "./lib/cart";
import { Branches } from "./components/Branches";
import { CartDrawer } from "./components/Cart";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Shop } from "./components/Shop";
import { Socials } from "./components/Socials";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <Header />

        <main id="main">
          <Hero />
          {SHOW_SHOP && <Shop />}
          <Branches />
          <Socials />
          <Contact />
        </main>

        <Footer />

        {SHOW_SHOP && <CartDrawer />}

        <a
          href={waHref("Hello China Town, I have a question.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${BRAND.name} on WhatsApp`}
          className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-8px_rgb(37_211_102/0.9)] transition hover:scale-105"
        >
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
        </a>
      </div>
    </CartProvider>
  );
}
