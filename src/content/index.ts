import "server-only";
import { buildContent } from "./build";
import { education } from "./education";
import { experiences } from "./experience";
import { profile } from "./profile";
import { projects } from "./projects";
import { skillGroups } from "./skills";

export type { Content, Job, TimelineTerm } from "./build";
export * from "./types";

export const content = buildContent({ profile, experiences, projects, skillGroups, education });
