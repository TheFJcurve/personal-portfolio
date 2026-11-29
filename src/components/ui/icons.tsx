import { AiFillInstagram } from "react-icons/ai";
import { FaBook, FaBriefcase, FaExternalLinkAlt, FaGithub, FaLinkedin, FaUniversity, FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PiProjectorScreenChart } from "react-icons/pi";
import { SiDevpost } from "react-icons/si";
import type { AboutIcon, LinkKind, SocialPlatform } from "@/content";
import type { IconType } from "react-icons";

export const socialIcons: Record<SocialPlatform, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  devpost: SiDevpost,
  instagram: AiFillInstagram,
  email: MdEmail,
};

export const linkIcons: Record<LinkKind, IconType> = {
  github: FaGithub,
  website: FaExternalLinkAlt,
  devpost: SiDevpost,
  video: FaYoutube,
  docs: FaBook,
  other: FaExternalLinkAlt,
};

export const aboutIcons: Record<AboutIcon, IconType> = {
  books: FaBook,
  education: FaUniversity,
  projects: PiProjectorScreenChart,
  work: FaBriefcase,
};
