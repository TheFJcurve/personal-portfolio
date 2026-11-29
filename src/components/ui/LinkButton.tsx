import type { Link } from "@/content";
import { linkIcons } from "./icons";

export default function LinkButton({ link }: { link: Link }) {
  const Icon = linkIcons[link.kind];
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md bg-accent-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-accent-700"
    >
      <Icon aria-hidden />
      {link.label}
    </a>
  );
}
