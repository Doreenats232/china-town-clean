// ─────────────────────────────────────────────────────────────
// China Town Uganda: central site configuration
// Edit contact details, socials and branches here.
// ─────────────────────────────────────────────────────────────

/** true = show the example shop (products, cart). false = clean site with no items. */
export const SHOW_SHOP = false;

export const BRAND = {
  name: "China Town",
  country: "Uganda",
  slogan: ["Cheaper.", "Satisfaction.", "Quality."],
  description:
    "Electronics, fashion, home and beauty at prices that make sense. Visit any branch near you, or follow us on social media for deals and new openings.",
  /** Official WhatsApp line (shown on the official Instagram and X pages). */
  whatsapp: "+256766550005",
  /**
   * Official China Town email address. Not yet publicly verified, so leave it empty
   * until you have it. When set, the contact form sends email to this address.
   * Example: "info@yourdomain.com"
   */
  contactEmail: "",
  phones: [
    { label: "Main line", number: "0393 100 550" },
    { label: "Freedom City", number: "0414 341 168" },
    { label: "Alternative", number: "0393 102 862" },
    { label: "Office", number: "+256 414 576 295" },
  ],
  hours: "Mon – Sun, 9:00 am – 9:00 pm",
  deliveryFeeUgx: 5000,
  freeDeliveryAboveUgx: 200000,
  announcement: "Free pickup at every branch. Follow us for deals and new openings.",
};

export type SocialId = "tiktok" | "instagram" | "snapchat" | "x" | "youtube";

export interface SocialLink {
  id: SocialId;
  platform: string;
  handle: string;
  url: string;
}

export const SOCIALS: SocialLink[] = [
  { id: "tiktok", platform: "TikTok", handle: "@mrchinatown3", url: "https://www.tiktok.com/@mrchinatown3" },
  { id: "instagram", platform: "Instagram", handle: "@mr_chinatown.ug", url: "https://www.instagram.com/mr_chinatown.ug/" },
  { id: "instagram", platform: "Instagram", handle: "@realchinatownuganda", url: "https://www.instagram.com/realchinatownuganda/" },
  { id: "snapchat", platform: "Snapchat", handle: "1xA9ViIl", url: "https://snapchat.com/t/1xA9ViIl" },
  { id: "x", platform: "X (Twitter)", handle: "@chinatownug_", url: "https://x.com/chinatownug_" },
  { id: "youtube", platform: "YouTube", handle: "@chinatownstores", url: "https://youtube.com/@chinatownstores" },
];

export type BranchStatus = "open" | "opening_soon";

export interface Branch {
  slug: string;
  name: string;
  area: string;
  address: string;
  phone?: string;
  hours: string;
  status: BranchStatus;
  note?: string;
  /** Photo file names inside public/branches/, e.g. ["lugogo-1.jpg"]. Empty = illustrated placeholder. */
  photos?: string[];
  lat: number;
  lng: number;
}

export const BRANCHES: Branch[] = [
  {
    slug: "lugogo",
    name: "Lugogo Mall",
    area: "Lugogo",
    address: "Lugogo Mall, Lugogo By-Pass, Kampala",
    phone: "0759 878 110",
    hours: "Mon – Sun, 9:00 am – 9:00 pm",
    status: "open",
    note: "Our flagship branch.",
    lat: 0.3267554,
    lng: 32.6068186,
  },
  {
    slug: "akamwesi",
    name: "Akamwesi Mall",
    area: "Kyebando",
    address: "179a Gayaza-Kampala Rd, Akamwesi Mall, Kyebando",
    phone: "0393 100 550",
    hours: "Mon – Sun, 9:00 am – 9:00 pm",
    status: "open",
    lat: 0.3626951,
    lng: 32.574733,
  },
  {
    slug: "freedom-city",
    name: "Freedom City Mall",
    area: "Entebbe Road",
    address: "Entebbe Road, Nankinga, Wakiso",
    phone: "0414 341 168",
    hours: "Mon – Sun, until 10:00 pm",
    status: "open",
    note: "Opened November 2025.",
    lat: 0.2736958,
    lng: 32.5659191,
  },
  {
    slug: "kyengera",
    name: "Kyengera Mall",
    area: "Kyengera",
    address: "Kyengera, Wakiso",
    phone: "0393 100 550",
    hours: "Call to confirm hours",
    status: "open",
    note: "Officially opened with a grand opening day.",
    lat: 0.2946117,
    lng: 32.5020999,
  },
  {
    slug: "kabalagala",
    name: "Kabalagala Branch",
    area: "Gaba Road",
    address: "Gaba Road, Kabalagala, Makindye Division, Kampala",
    hours: "Opening soon",
    status: "opening_soon",
    note: "Coming soon to Gaba Road.",
    lat: 0.3026439,
    lng: 32.595175,
  },
];

/** Opens a WhatsApp chat with the China Town line, optionally with a pre-filled message. */
export function waHref(text?: string): string {
  const digits = BRAND.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/** tel: link from any phone format, e.g. "0393 100 550" */
export function telHref(raw: string): string {
  return `tel:${raw.replace(/[^\d+]/g, "")}`;
}
