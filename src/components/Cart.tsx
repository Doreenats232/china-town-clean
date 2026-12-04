import { useRef, useState } from "react";
import { CheckCircle2, Mail, Minus, MessageCircle, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { BRAND, BRANCHES, waHref } from "../config";
import { getProduct } from "../data/products";
import { useCart } from "../lib/cart";
import { formatUGX } from "./Shop";

/** Slide-over cart with a simple order form. Orders are sent to China Town on WhatsApp or email. */
export function CartDrawer() {
  const { lines, subtotal, count, setQty, remove, clear, isOpen, setOpen } = useCart();
  const formRef = useRef<HTMLFormElement>(null);
  const openBranches = BRANCHES.filter((b) => b.status === "open");
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [branch, setBranch] = useState(openBranches[0]?.slug ?? "");
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const deliveryFee = mode === "delivery" && subtotal < BRAND.freeDeliveryAboveUgx ? BRAND.deliveryFeeUgx : 0;
  const total = subtotal + deliveryFee;

  function buildMessage(): { subject: string; body: string } | null {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return null;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const address = String(data.get("address") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();
    const branchName = BRANCHES.find((b) => b.slug === branch)?.name ?? "";

    const body = [
      "Order from the China Town website",
      "",
      ...lines.map((l) => `- ${l.qty} x ${getProduct(l.slug)?.name ?? l.slug} (${formatUGX((getProduct(l.slug)?.priceUgx ?? 0) * l.qty)})`),
      "",
      `Subtotal: ${formatUGX(subtotal)}`,
      deliveryFee ? `Delivery: ${formatUGX(deliveryFee)}` : "",
      `Total (estimate): ${formatUGX(total)}`,
      "",
      mode === "pickup" ? `Pickup at: ${branchName}` : `Delivery to: ${address}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      note ? `Note: ${note}` : "",
    ]
      .filter((x) => x !== "")
      .join("\n");

    return { subject: `Order from ${name} (website)`, body };
  }

  function send(channel: "whatsapp" | "email") {
    const message = buildMessage();
    if (!message) return;
    if (channel === "whatsapp") {
      window.open(waHref(message.body), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${BRAND.contactEmail}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(message.body)}`;
    }
    setSent(true);
  }

  function close() {
    setOpen(false);
    setSent(false);
  }

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" aria-label="Close cart" onClick={close} className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold">
            <ShoppingBag className="h-5 w-5 text-brand-600" aria-hidden="true" /> Your cart
          </h2>
          <button type="button" onClick={close} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5">
            <X className="h-5 w-5" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <CheckCircle2 className="h-14 w-14 text-brand-600" aria-hidden="true" />
            <h3 className="font-display text-2xl font-extrabold">Order ready to send</h3>
            <p className="text-ink/65">Your order details were opened in your chat or email app. Send it to confirm with China Town.</p>
            <button
              type="button"
              onClick={() => {
                clear();
                close();
              }}
              className="rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white hover:bg-brand-700"
            >
              Clear cart and close
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center text-ink/60">
            <ShoppingBag className="h-12 w-12 text-brand-200" aria-hidden="true" />
            <p>Your cart is empty. Add an example item to try the checkout.</p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto">
            <ul className="divide-y divide-ink/10 px-5">
              {lines.map((l) => (
                <li key={l.slug} className="flex items-center gap-3 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{getProduct(l.slug)?.name}</p>
                    <p className="text-xs text-ink/55">{formatUGX(getProduct(l.slug)?.priceUgx ?? 0)} each</p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-ink/10">
                      <button type="button" onClick={() => setQty(l.slug, l.qty - 1)} aria-label="Decrease" className="grid h-8 w-8 place-items-center">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{l.qty}</span>
                      <button type="button" onClick={() => setQty(l.slug, l.qty + 1)} aria-label="Increase" className="grid h-8 w-8 place-items-center">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <button type="button" onClick={() => remove(l.slug)} aria-label="Remove item" className="rounded-full p-2 text-ink/40 hover:text-brand-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>

            <form ref={formRef} onSubmit={(e) => e.preventDefault()} className="space-y-4 border-t border-ink/10 px-5 py-5">
              <div className="grid grid-cols-2 gap-2 rounded-full bg-brand-50 p-1 text-sm font-semibold">
                {(["pickup", "delivery"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-full py-2 capitalize transition ${mode === m ? "bg-brand-600 text-white" : "text-ink/70"}`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {mode === "pickup" ? (
                <label className="block text-sm font-semibold">
                  Pick up at
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink/15 bg-white px-3 font-normal outline-none focus:border-brand-600"
                  >
                    {openBranches.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="block text-sm font-semibold">
                  Delivery address
                  <input
                    name="address"
                    required
                    placeholder="Area, street and landmark"
                    className="mt-1.5 h-11 w-full rounded-xl border border-ink/15 px-3 font-normal outline-none focus:border-brand-600"
                  />
                </label>
              )}

              <label className="block text-sm font-semibold">
                Your name
                <input name="name" required className="mt-1.5 h-11 w-full rounded-xl border border-ink/15 px-3 font-normal outline-none focus:border-brand-600" />
              </label>
              <label className="block text-sm font-semibold">
                Phone number
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="0777 000 000"
                  className="mt-1.5 h-11 w-full rounded-xl border border-ink/15 px-3 font-normal outline-none focus:border-brand-600"
                />
              </label>
              <label className="block text-sm font-semibold">
                Note (optional)
                <input name="note" className="mt-1.5 h-11 w-full rounded-xl border border-ink/15 px-3 font-normal outline-none focus:border-brand-600" />
              </label>
            </form>

            <div className="mt-auto space-y-3 border-t border-ink/10 bg-white px-5 py-5">
              <div className="flex justify-between text-sm text-ink/70">
                <span>Items ({count})</span>
                <span>{formatUGX(subtotal)}</span>
              </div>
              {mode === "delivery" && (
                <div className="flex justify-between text-sm text-ink/70">
                  <span>Delivery</span>
                  <span>{deliveryFee ? formatUGX(deliveryFee) : "Free"}</span>
                </div>
              )}
              <div className="flex justify-between font-extrabold">
                <span>Total</span>
                <span>{formatUGX(total)}</span>
              </div>
              <button
                type="button"
                onClick={() => send("whatsapp")}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-bold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send order on WhatsApp
              </button>
              {BRAND.contactEmail && (
                <button
                  type="button"
                  onClick={() => send("email")}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/15 text-sm font-bold text-ink/80 hover:border-brand-600 hover:text-brand-600"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Send order by email
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
