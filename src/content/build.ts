import { formatDateRange, formatPeriod } from "./format";
import type {
  AboutCard,
  CoopTerm,
  Education,
  Experience,
  Profile,
  Project,
  Season,
  SectionConfig,
  SkillGroup,
  Term,
} from "./types";

export type RawContent = {
  profile: Profile;
  personalAboutCards: readonly AboutCard[];
  experiences: readonly Experience[];
  projects: readonly Project[];
  skillGroups: readonly SkillGroup[];
  education: Education;
  sections: readonly SectionConfig[];
};

export type ResolvedExperience = Experience & {
  coopTerms: CoopTerm[];
  when?: string;
};

export type ResolvedProject = Project & { when?: string };

export type TimelineEntry = {
  term: Term;
  title: string;
  when: string;
  experience?: Experience;
};

export type Site = {
  domain: string;
  description: string;
  personJsonLd: Record<string, unknown>;
};

export type Content = {
  profile: Profile;
  site: Site;
  sections: readonly SectionConfig[];
  aboutCards: AboutCard[];
  experiences: ResolvedExperience[];
  projects: ResolvedProject[];
  skillGroups: readonly SkillGroup[];
  education: Education & { when: string };
  timeline: TimelineEntry[];
};

export class ContentError extends Error {
  constructor(readonly problems: string[]) {
    super(`Invalid content:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    this.name = "ContentError";
  }
}

const SEASON_ORDER: Record<Season, number> = { Winter: 0, Spring: 1, Fall: 2 };

const termWhen = (t: Term) => `${t.season} ${t.year}`;

function duplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const dupes = new Set<string>();
  for (const v of values) (seen.has(v) ? dupes : seen).add(v);
  return [...dupes];
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

export function buildContent(raw: RawContent): Content {
  const problems: string[] = [];
  const { profile, education } = raw;
  const terms = education.terms;

  const check = (label: string, values: readonly string[]) =>
    duplicates(values).forEach((d) => problems.push(`duplicate ${label} "${d}"`));
  check("experience id", raw.experiences.map((e) => e.id));
  check("project slug", raw.projects.map((p) => p.slug));
  check("term id", terms.map((t) => t.id));
  check("section id", raw.sections.map((s) => s.id));

  const experienceById = new Map(raw.experiences.map((e) => [e.id, e]));
  const coopTerms = terms.filter((t): t is CoopTerm => t.kind === "coop");

  coopTerms.forEach((t, i) => {
    if (!experienceById.has(t.experienceId)) {
      problems.push(`term ${t.id} references unknown experience "${t.experienceId}"`);
    }
    if (t.number !== i + 1) problems.push(`term ${t.id} should be co-op number ${i + 1}, found ${t.number}`);
  });

  for (let i = 1; i < terms.length; i++) {
    const a = terms[i - 1];
    const b = terms[i];
    const order = (t: Term) => t.year * 3 + SEASON_ORDER[t.season];
    if (order(b) <= order(a)) problems.push(`term ${b.id} (${termWhen(b)}) is not after ${a.id} (${termWhen(a)})`);
  }

  const studyTermByCourse = new Map<string, Term>();
  for (const t of terms) for (const c of t.courses) studyTermByCourse.set(c.code, t);

  for (const p of raw.projects) {
    if (p.course && !studyTermByCourse.has(p.course)) {
      problems.push(`project "${p.slug}" references unknown course "${p.course}"`);
    }
  }

  for (const e of raw.experiences) {
    if (e.dates && e.dates.end !== "present" && e.dates.end < e.dates.start) {
      problems.push(`experience "${e.id}" ends before it starts`);
    }
  }

  if (problems.length > 0) throw new ContentError(problems);

  const experiences: ResolvedExperience[] = raw.experiences.map((e) => {
    const own = coopTerms.filter((t) => t.experienceId === e.id);
    const when = e.dates ? formatDateRange(e.dates) : own.length > 0 ? own.map(termWhen).join(", ") : undefined;
    return { ...e, coopTerms: own, when };
  });

  const projects: ResolvedProject[] = raw.projects.map((p) => {
    if (p.period) return { ...p, when: formatPeriod(p.period) };
    if (p.course) {
      const t = studyTermByCourse.get(p.course)!;
      return { ...p, when: `${p.course} · ${t.id} term, ${termWhen(t)}` };
    }
    return { ...p };
  });

  const timeline: TimelineEntry[] = [...terms].reverse().map((term) => {
    if (term.kind === "study") return { term, title: `${term.id} Term`, when: termWhen(term) };
    const experience = experienceById.get(term.experienceId)!;
    return { term, title: `Co-op ${term.number}: ${experience.company}`, when: termWhen(term), experience };
  });

  const coopEmployers = experiences.filter((e) => e.coopTerms.length > 0);
  const detailedEmployers = coopEmployers.filter((e) => e.role).map((e) => e.shortName ?? e.company);
  const recognised = experiences.filter((e) => e.recognition).length;

  const aboutCards: AboutCard[] = [
    {
      icon: "work",
      title: "Experience",
      lines: [
        `${coopEmployers.length} co-op employers`,
        detailedEmployers.join(" · "),
        ...(recognised > 0 ? [`${recognised} Outstanding evaluation${recognised === 1 ? "" : "s"}`] : []),
      ],
    },
    {
      icon: "education",
      title: "Education",
      lines: [
        education.degree,
        `${listJoin(education.specializations)} Specialization`,
        `${listJoin(education.minors)} Minors`,
        education.institution,
      ],
    },
    ...raw.personalAboutCards,
  ];

  const description = `${profile.name}: ${profile.headline}. ${profile.role} with experience at ${listJoin(detailedEmployers)}.`;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    image: new URL(profile.photo.src, profile.siteUrl).href,
    jobTitle: profile.role,
    alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
    sameAs: profile.socials.filter((s) => s.platform !== "email").map((s) => s.href),
  };

  return {
    profile,
    site: { domain: new URL(profile.siteUrl).host, description, personJsonLd },
    sections: raw.sections,
    aboutCards,
    experiences,
    projects,
    skillGroups: raw.skillGroups,
    education: { ...education, when: formatDateRange(education.dates) },
    timeline,
  };
}
