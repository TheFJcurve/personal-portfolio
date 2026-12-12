export type Link = { label: string; href: string };

export type YearMonth = `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

export type DateRange = { start: YearMonth; end: YearMonth };

export type Profile = {
  name: string;
  role: string;
  headline: string;
  quote: string;
  email: string;
  photo: { src: string; alt: string; width: number; height: number };
  socials: Link[];
  siteUrl: string;
};

export type SkillGroup = { title: string; skills: string[] };

export type Highlight = { title: string; body: string };

export type Experience = {
  id: string;
  company: string;
  shortName?: string;
  role: string;
  location?: string;
  dates: DateRange;
  note?: string;
  recognition?: string;
  summary: string;
  highlights: Highlight[];
  stack: string[];
};

export type Project = {
  slug: string;
  title: string;
  where: string;
  links: Link[];
  tagline?: string;
  stack: string;
  architecture?: string;
};

export type Season = "Winter" | "Spring" | "Fall";

export type Course = { code: string; title: string };

type TermBase = { id: string; season: Season; year: number; courses: Course[] };

export type StudyTerm = TermBase & { kind: "study" };

export type CoopTerm = TermBase & { kind: "coop"; number: number; experienceId: string };

export type Term = StudyTerm | CoopTerm;

export type Education = {
  institution: string;
  degree: string;
  dates: DateRange;
  specializations: string[];
  minors: string[];
  terms: Term[];
};
