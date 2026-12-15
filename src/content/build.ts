import type { Course, DateRange, Education, Experience, Profile, Project, Season, SkillGroup, Term, YearMonth } from "./types";

export type RawContent = {
  profile: Profile;
  experiences: readonly Experience[];
  projects: readonly Project[];
  skillGroups: readonly SkillGroup[];
  education: Education;
};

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

export class ContentError extends Error {
  constructor(readonly problems: string[]) {
    super(`Invalid content:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    this.name = "ContentError";
  }
}

const START_MONTH: Record<Season, number> = { Winter: 0, Spring: 4, Fall: 8 };

const parse = (ym: YearMonth) => ({ year: Number(ym.slice(0, 4)), month: Number(ym.slice(5)) - 1 });
const termStart = (t: Term) => new Date(t.year, START_MONTH[t.season]);
const termWhen = (t: Term) => `${t.season} ${t.year}`;
const listJoin = (items: string[]) => new Intl.ListFormat("en-GB").format(items);
const monthName = (year: number, month: number, style: "short" | "long" = "short") =>
  new Date(year, month).toLocaleString("en", { month: style });

export function formatRange({ start, end }: DateRange): string {
  const a = parse(start);
  const b = parse(end);
  return a.year === b.year
    ? `${monthName(a.year, a.month)} to ${monthName(b.year, b.month)} ${b.year}`
    : `${monthName(a.year, a.month)} ${a.year} to ${monthName(b.year, b.month)} ${b.year}`;
}

function duplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  return [...new Set(values.filter((v) => seen.has(v) || !seen.add(v)))];
}

export function buildContent(raw: RawContent, today = new Date()) {
  const { profile, education } = raw;
  const terms = education.terms;
  const problems: string[] = [];
  const check = (label: string, values: readonly string[]) =>
    duplicates(values).forEach((d) => problems.push(`duplicate ${label} "${d}"`));
  check("experience id", raw.experiences.map((e) => e.id));
  check("project slug", raw.projects.map((p) => p.slug));
  check("term id", terms.map((t) => t.id));
  for (const p of raw.projects) {
    if (p.media?.length && !p.architecture) problems.push(`project "${p.slug}" has media but is not featured, so it would not show`);
  }

  const byId = new Map(raw.experiences.map((e) => [e.id, e]));
  const coops = terms.filter((t) => t.kind === "coop");
  const coopNumber = (t: Term) => coops.findIndex((c) => c === t) + 1;
  for (const t of coops) {
    if (!byId.has(t.experienceId)) problems.push(`term ${t.id} references unknown experience "${t.experienceId}"`);
  }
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
    coopTerms: `Co-op ${listJoin(coops.filter((t) => t.experienceId === e.id).map((t) => String(coopNumber(t))))}`,
  }));

  const current = terms.findLast((t) => termStart(t) <= today);
  const timeline = terms.map((t): TimelineTerm => {
    const employer = t.kind === "coop" ? name(byId.get(t.experienceId)!) : undefined;
    const label = t.kind === "coop" ? `Co-op ${coopNumber(t)}` : t.id;
    return {
      id: t.id,
      short: `${t.season[0]}${String(t.year).slice(2)}`,
      label,
      employer,
      title: employer ? `${label} at ${employer}, ${termWhen(t)}` : `${label} term, ${termWhen(t)}`,
      courses: termStart(t) > today ? [] : t.courses,
      now: t === current,
      future: termStart(t) > today,
    };
  });

  const month = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const isCurrent = (e: Experience) => e.dates.start <= month && month <= e.dates.end;
  const org = (e: Experience) => ({ "@type": "Organization", name: e.company });
  const end = parse(education.dates.end);
  const summary = `${education.degree}: ${listJoin(education.specializations)} specialization, with minors in ${education.minors.join(" and in ")}. Graduating ${monthName(end.year, end.month, "long")} ${end.year}.`;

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
