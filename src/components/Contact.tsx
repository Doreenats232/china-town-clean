import { useRef, useState } from "react";
import { Clock, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { BRAND, telHref, waHref } from "../config";

const TOPICS = [
  "General question",
  "Product or price question",
  "Feedback or complaint",
  "Business or partnership",
  "Job or vacancy",
  "Other",
];

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState<"" | "email" | "whatsapp">("");

  function send(channel: "email" | "whatsapp") {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const body = `Name: ${name}\nContact: ${contact}\nTopic: ${topic}\n\n${message}`;

    if (channel === "email") {
      window.location.href = `mailto:${BRAND.contactEmail}?subject=${encodeURIComponent(`[Website] ${topic} from ${name}`)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(waHref(`Hello China Town,\n\n${body}`), "_blank", "noopener,noreferrer");
    }
    setSent(channel);
    form.reset();
  }

  return (
    <section id="contact" className="scroll-mt-16 bg-brand-50/50 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Get in touch</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Contact China Town</h2>
          <p className="mt-4 text-ink/65">
            Send us a message and it will go straight to our team. You can also call or chat on WhatsApp.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={waHref("Hello China Town, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-[#25D366] p-5 text-white shadow-[0_18px_34px_-18px_rgb(37_211_102/0.9)] transition hover:-translate-y-0.5"
            >
              <MessageCircle className="h-7 w-7 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-lg font-bold">Chat on WhatsApp</span>
                <span className="block text-sm text-white/90">{BRAND.whatsapp}</span>
              </span>
            </a>

            <ul className="grid gap-3 sm:grid-cols-2">
              {BRAND.phones.map((p) => (
                <li key={p.number}>
                  <a href={telHref(p.number)} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand-100 transition hover:ring-brand-400">
                    <Phone className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block truncate font-bold">{p.number}</span>
                      <span className="block text-xs text-ink/55">{p.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand-100">
              <Clock className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              <p className="text-sm text-ink/75">Branch hours: {BRAND.hours}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100 sm:p-8 lg:col-span-7">
          <h3 className="font-display text-2xl font-extrabold">Send us a message</h3>
          <p className="mt-1 text-sm text-ink/60">
            {BRAND.contactEmail
              ? "Choose email to send it to our inbox, or WhatsApp for a faster reply."
              : "Your message opens in WhatsApp so our team gets it straight away."}
          </p>

          <form ref={formRef} onSubmit={(e) => e.preventDefault()} className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Your name" name="name" required autoComplete="name" />
            <Field label="Phone or email" name="contact" required autoComplete="email" />
            <label className="block text-sm font-semibold sm:col-span-2">
              Topic
              <select
                name="topic"
                defaultValue={TOPICS[0]}
                className="mt-1.5 h-12 w-full rounded-xl border border-ink/15 bg-white px-3 font-normal outline-none focus:border-brand-600"
              >
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold sm:col-span-2">
              Message
              <textarea
                name="message"
                required
                rows={5}
                placeholder="How can we help?"
                className="mt-1.5 w-full resize-y rounded-xl border border-ink/15 px-3 py-2.5 font-normal outline-none focus:border-brand-600"
              />
            </label>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button
                type="button"
                onClick={() => send("whatsapp")}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send on WhatsApp
              </button>
              {BRAND.contactEmail && (
                <button
                  type="button"
                  onClick={() => send("email")}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-bold text-white transition hover:bg-brand-700"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Send by email
                </button>
              )}
            </div>

            {sent && (
              <p role="status" className="flex items-center gap-2 text-sm font-semibold text-emerald-700 sm:col-span-2">
                <Send className="h-4 w-4" aria-hidden="true" />
                {sent === "email" ? "Your email app has opened with your message." : "WhatsApp has opened with your message."}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        name={name}
        className="mt-1.5 h-12 w-full rounded-xl border border-ink/15 px-3 font-normal outline-none focus:border-brand-600"
        {...rest}
      />
    </label>
  );
}
