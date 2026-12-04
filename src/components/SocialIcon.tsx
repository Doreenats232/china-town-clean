import { siInstagram, siSnapchat, siTiktok, siWhatsapp, siX, siYoutube } from "simple-icons";
import type { SocialId } from "../config";

type IconData = { path: string; hex: string; title: string };

const ICONS: Record<SocialId | "whatsapp", IconData> = {
  tiktok: siTiktok,
  instagram: siInstagram,
  snapchat: siSnapchat,
  x: siX,
  youtube: siYoutube,
  whatsapp: siWhatsapp,
};

/** Official brand logo (Simple Icons), rendered as an inline SVG. */
export function SocialIcon({ id, className }: { id: SocialId | "whatsapp"; className?: string }) {
  const icon = ICONS[id];
  return (
    <svg role="img" aria-label={`${icon.title} logo`} viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
}

/** Brand colour for a platform (Snapchat's yellow is kept as-is). */
export function brandColor(id: SocialId | "whatsapp"): string {
  return `#${ICONS[id].hex}`;
}
