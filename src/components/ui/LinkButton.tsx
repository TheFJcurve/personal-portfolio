import type { Link } from "@/content";
import Icon, { linkIcon } from "./Icon";

export default function LinkButton({ link }: { link: Link }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md bg-accent-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-accent-700"
    >
      <Icon name={linkIcon[link.kind]} />
      {link.label}
    </a>
  );
}
