export type LinkKind = "github" | "website" | "devpost" | "video" | "docs" | "other";

export type Link = {
  label: string;
  href: string;
  kind: LinkKind;
};

export type SocialPlatform = "github" | "linkedin" | "devpost" | "instagram" | "email";

export type Social = {
  platform: SocialPlatform;
  href: string;
  label: string;
};

export type YearMonth = `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

export type DateRange = { start: YearMonth; end: YearMonth | "present" };

export type Period = DateRange | { label: string };

export type Feature = { title: string; body: string };

export type StackGroup = { category: string; items: string[] };

export type Profile = {
  name: string;
  headline: string;
  role: string;
  email: string;
  bio: string[];
  photo: { src: string; alt: string; width: number; height: number };
  socials: Social[];
  siteUrl: string;
};

export type AboutIcon = "books" | "education" | "projects" | "work";

export type AboutCard = { icon: AboutIcon; title: string; lines: string[] };

export type SkillGroup = {
  id: string;
  title: string;
  skills: string[];
};

export type Experience = {
  id: string;
  company: string;
  shortName?: string;
  companyUrl?: string;
  companyBlurb?: string;
  role?: string;
  location?: string;
  dates?: DateRange;
  summary?: string;
  highlights: Feature[];
  stack: string[];
  tools?: string[];
  recognition?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  motivation?: string;
  context: string;
  event?: string;
  team: "solo" | "team";
  period?: Period;
  course?: string;
  description: string;
  features: { heading?: string; items: Feature[] }[];
  contributions?: string[];
  stack: StackGroup[];
  links: Link[];
  award?: string;
  featured: boolean;
  notes?: string[];
};

export type Season = "Fall" | "Winter" | "Spring";

export type Course = {
  code: string;
  title: string;
};

export type StudyTermLabel = "1A" | "1B" | "2A" | "2B" | "3A" | "3B" | "4A" | "4B";

export type TermId = StudyTermLabel | `COOP${number}`;

type TermBase = {
  id: TermId;
  season: Season;
  year: number;
  courses: Course[];
};

export type StudyTerm = TermBase & { id: StudyTermLabel; kind: "study" };

export type CoopTerm = TermBase & {
  kind: "coop";
  number: number;
  experienceId: string;
};

export type Term = StudyTerm | CoopTerm;

export type Education = {
  institution: string;
  degree: string;
  dates: DateRange;
  specializations: string[];
  minors: string[];
  terms: Term[];
};

export type SectionId = "about" | "experience" | "projects" | "skills" | "education";

export type SectionConfig = { id: SectionId; label: string; title: string };
