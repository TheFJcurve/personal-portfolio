import type { AboutIcon, LinkKind, SocialPlatform } from "@/content/types";

export type IconName =
  | "github"
  | "linkedin"
  | "devpost"
  | "instagram"
  | "email"
  | "external"
  | "video"
  | "book"
  | "university"
  | "briefcase"
  | "projects"
  | "moon"
  | "sun"
  | "menu"
  | "close";

export const socialIcon: Record<SocialPlatform, IconName> = {
  github: "github",
  linkedin: "linkedin",
  devpost: "devpost",
  instagram: "instagram",
  email: "email",
};

export const linkIcon: Record<LinkKind, IconName> = {
  github: "github",
  website: "external",
  devpost: "devpost",
  video: "video",
  docs: "book",
  other: "external",
};

export const aboutIcon: Record<AboutIcon, IconName> = {
  books: "book",
  education: "university",
  projects: "projects",
  work: "briefcase",
};

export const spriteId = (name: IconName) => `i-${name}`;

type Props = { name: IconName; size?: number | string; className?: string };

export default function Icon({ name, size = "1em", className }: Props) {
  return (
    <svg width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <use href={`#${spriteId(name)}`} />
    </svg>
  );
}
