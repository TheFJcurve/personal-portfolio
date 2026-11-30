import type { IconType } from "react-icons";
import { AiFillInstagram } from "react-icons/ai";
import {
  FaBars,
  FaBook,
  FaBriefcase,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaMoon,
  FaSun,
  FaTimes,
  FaUniversity,
  FaYoutube,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PiProjectorScreenChart } from "react-icons/pi";
import { SiDevpost } from "react-icons/si";
import { spriteId, type IconName } from "./Icon";

const glyphs: Record<IconName, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  devpost: SiDevpost,
  instagram: AiFillInstagram,
  email: MdEmail,
  external: FaExternalLinkAlt,
  video: FaYoutube,
  book: FaBook,
  university: FaUniversity,
  briefcase: FaBriefcase,
  projects: PiProjectorScreenChart,
  moon: FaMoon,
  sun: FaSun,
  menu: FaBars,
  close: FaTimes,
};

export default function IconSprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        {(Object.entries(glyphs) as [IconName, IconType][]).map(([name, Glyph]) => (
          <symbol key={name} id={spriteId(name)}>
            <Glyph size="100%" />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}
