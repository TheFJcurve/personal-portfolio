import type { SectionConfig } from "./types";

export const sections = [
  { id: "about", label: "About", title: "About" },
  { id: "experience", label: "Experience", title: "Experience" },
  { id: "projects", label: "Projects", title: "Projects" },
  { id: "skills", label: "Skills", title: "Skills" },
  { id: "education", label: "Education", title: "Academic Journey" },
] as const satisfies readonly SectionConfig[];

export const TOP_ANCHOR = "top";
