import "server-only";
import { buildContent } from "./build";
import { education } from "./education";
import { experiences } from "./experience";
import { personalAboutCards, profile } from "./profile";
import { projects } from "./projects";
import { sections } from "./sections";
import { skillGroups } from "./skills";

export * from "./types";
export type { Content, ResolvedExperience, ResolvedProject, Site, TimelineEntry } from "./build";
export { subjectColors, subjectFallbackColor, subjectOf } from "./education";
export { TOP_ANCHOR } from "./sections";

export const content = buildContent({
  profile,
  personalAboutCards,
  experiences,
  projects,
  skillGroups,
  education,
  sections,
});
