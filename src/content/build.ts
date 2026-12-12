import type { Course, DateRange, Education, Experience, Profile, Project, Season, SkillGroup, Term, YearMonth } from "./types";

export type RawContent = {
  profile: Profile;
  experiences: readonly Experience[];
  projects: readonly Project[];
  skillGroups: readonly SkillGroup[];
  education: Education;
};

export type Job = Experience & { when: string; coopTerms: string };

export type TimelineTerm = {
  id: string;
  short: string;
  label: string;
  employer?: string;
  title: string;
  courses: Course[];
  now: boolean;
  future: boolean;
};

export type Content = {
  profile: Profile;
  site: { domain: string; description: string; personJsonLd: Record<string, unknown> };
  experiences: Job[];
  projects: readonly Project[];
  skillGroups: readonly SkillGroup[];
  education: Education & { summary: string };
  timeline: TimelineTerm[];
};

export class ContentError extends Error {
  constructor(readonly problems: string[]) {
    super(`Invalid content:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    this.name = "ContentError";
  }
}

const START_MONTH: Record<Season, number> = { Winter: 0, Spring: 4, Fall: 8 };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const parse = (ym: YearMonth) => ({ year: Number(ym.slice(0, 4)), month: Number(ym.slice(5)) - 1 });
const termStart = (t: Term) => new Date(t.year, START_MONTH[t.season]);
const termWhen = (t: Term) => `${t.season} ${t.year}`;
const listJoin = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

export function formatRange({ start, end }: DateRange): string {
  const a = parse(start);
  const b = parse(end);
  return a.year === b.year
    ? `${MONTHS[a.month]} to ${MONTHS[b.month]} ${b.year}`
    : `${MONTHS[a.month]} ${a.year} to ${MONTHS[b.month]} ${b.year}`;
}

function duplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  return [...new Set(values.filter((v) => seen.has(v) || !seen.add(v)))];
}

export function buildContent(raw: RawContent, today = new Date()): Content {
  const { profile, education } = raw;
  const terms = education.terms;
  const problems: string[] = [];
  const check = (label: string, values: readonly string[]) =>
    duplicates(values).forEach((d) => problems.push(`duplicate ${label} "${d}"`));
  check("experience id", raw.experiences.map((e) => e.id));
  check("project slug", raw.projects.map((p) => p.slug));
  check("term id", terms.map((t) => t.id));

  const byId = new Map(raw.experiences.map((e) => [e.id, e]));
  const coops = terms.filter((t) => t.kind === "coop");
  coops.forEach((t, i) => {
    if (!byId.has(t.experienceId)) problems.push(`term ${t.id} references unknown experience "${t.experienceId}"`);
    if (t.number !== i + 1) problems.push(`term ${t.id} should be co-op number ${i + 1}, found ${t.number}`);
  });
  terms.slice(1).forEach((b, i) => {
    const a = terms[i];
    if (termStart(b) <= termStart(a)) problems.push(`term ${b.id} (${termWhen(b)}) is not after ${a.id} (${termWhen(a)})`);
  });
  for (const e of raw.experiences) {
    if (e.dates.end < e.dates.start) problems.push(`experience "${e.id}" ends before it starts`);
    if (!coops.some((t) => t.experienceId === e.id)) problems.push(`experience "${e.id}" has no co-op term`);
  }
  if (problems.length > 0) throw new ContentError(problems);

  const name = (e: Experience) => e.shortName ?? e.company;
  const experiences = raw.experiences.map((e) => ({
    ...e,
    when: formatRange(e.dates),
    coopTerms: `Co-op ${listJoin(coops.filter((t) => t.experienceId === e.id).map((t) => String(t.number)))}`,
  }));

  const started = terms.filter((t) => termStart(t) <= today);
  const current = started.at(-1);
  const timeline = terms.map((t): TimelineTerm => {
    const employer = t.kind === "coop" ? name(byId.get(t.experienceId)!) : undefined;
    const label = t.kind === "coop" ? `Co-op ${t.number}` : t.id;
    return {
      id: t.id,
      short: `${t.season[0]}${String(t.year).slice(2)}`,
      label,
      employer,
      title: employer ? `${label} at ${employer}, ${termWhen(t)}` : `${label} term, ${termWhen(t)}`,
      courses: t.courses,
      now: t === current,
      future: termStart(t) > today,
    };
  });

  const month = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const isCurrent = (e: Experience) => e.dates.start <= month && month <= e.dates.end;
  const org = (e: Experience) => ({ "@type": "Organization", name: e.company });
  const end = parse(education.dates.end);
  const summary = `${education.degree}: ${listJoin(education.specializations)} specialization, with minors in ${education.minors.join(" and in ")}. Graduating ${LONG_MONTHS[end.month]} ${end.year}.`;

  return {
    profile,
    site: {
      domain: new URL(profile.siteUrl).host,
      description: `${profile.name}: ${profile.headline}. ${profile.role} with experience at ${listJoin(raw.experiences.map(name))}.`,
      personJsonLd: {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        url: profile.siteUrl,
        email: `mailto:${profile.email}`,
        image: new URL(profile.photo.src, profile.siteUrl).href,
        jobTitle: profile.role,
        worksFor: raw.experiences.filter(isCurrent).map(org),
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: education.institution },
          ...raw.experiences.filter((e) => !isCurrent(e)).map(org),
        ],
        knowsAbout: raw.skillGroups.flatMap((g) => g.skills),
        sameAs: profile.socials.map((s) => s.href),
      },
    },
    experiences,
    projects: raw.projects,
    skillGroups: raw.skillGroups,
    education: { ...education, summary },
    timeline,
  };
}
