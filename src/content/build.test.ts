import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildContent, ContentError, formatRange, type RawContent } from "./build";
import { education } from "./education";
import { experiences } from "./experience";
import { profile } from "./profile";
import { thumbnailPath } from "./media";
import { projects } from "./projects";
import { skillGroups } from "./skills";
import type { Education, Experience, Project, Term } from "./types";

const real: RawContent = { profile, experiences, projects, skillGroups, education };

const job = (id: string, extra: Partial<Experience> = {}): Experience => ({
  id,
  company: `${id} Inc`,
  logo: "",
  role: "Dev",
  dates: { start: "2023-01", end: "2023-04" },
  summary: "",
  highlights: [],
  stack: [],
  ...extra,
});

const project = (slug: string): Project => ({ slug, title: slug, where: "", links: [], stack: "" });

const study = (id: string, season: Term["season"], year: number, codes: string[] = []): Term => ({
  id,
  kind: "study",
  season,
  year,
  courses: codes.map((code) => ({ code, title: code })),
});

const coop = (number: number, experienceId: string, season: Term["season"], year: number): Term => ({
  id: `COOP${number}`,
  kind: "coop",
  experienceId,
  season,
  year,
  courses: [],
});

const withEducation = (terms: Term[]): Education => ({ ...education, terms });

function fixture(over: Partial<RawContent> = {}): RawContent {
  return {
    ...real,
    experiences: [job("acme", { shortName: "Acme" }), job("globex", { dates: { start: "2023-05", end: "2024-04" } })],
    projects: [project("one")],
    education: withEducation([
      study("1A", "Fall", 2022, ["CS 135"]),
      coop(1, "globex", "Winter", 2023),
      coop(2, "acme", "Spring", 2023),
      coop(3, "acme", "Fall", 2023),
      study("2B", "Winter", 2024),
    ]),
    ...over,
  };
}

function problemsOf(raw: RawContent): string[] {
  try {
    buildContent(raw);
    return [];
  } catch (e) {
    if (e instanceof ContentError) return e.problems;
    throw e;
  }
}

describe("the real site content", () => {
  it("is valid", () => {
    expect(problemsOf(real)).toEqual([]);
  });
});

describe("project media files", () => {
  const files = (projects as readonly Project[]).flatMap((p) =>
    (p.media ?? []).flatMap((slide) => {
      const files = slide.kind === "video" ? [slide.src, slide.poster] : [slide.src];
      return [...files, thumbnailPath(slide)].map((file): [string, string] => [p.slug, file]);
    }),
  );

  it("names every image and poster .webp, so each has a separate -thumb.webp", () => {
    const stills = (projects as readonly Project[]).flatMap((p) => (p.media ?? []).map((slide) => (slide.kind === "video" ? slide.poster : slide.src)));
    for (const still of stills) expect(still).toMatch(/\.webp$/);
  });

  it.each(files)("%s: %s is in public/projects/<slug>/", (slug, file) => {
    expect(file.startsWith(`/projects/${slug}/`)).toBe(true);
    expect(existsSync(`public${file}`)).toBe(true);
  });
});

describe("validation", () => {
  it("rejects a co-op term pointing at an unknown job", () => {
    const raw = fixture({ education: withEducation([coop(1, "initech", "Fall", 2022)]) });
    expect(problemsOf(raw)).toContain('term COOP1 references unknown experience "initech"');
  });

  it("rejects duplicate project slugs", () => {
    expect(problemsOf(fixture({ projects: [project("x"), project("x")] }))).toContain('duplicate project slug "x"');
  });

  it("rejects media on a project that is not featured", () => {
    const media = [{ kind: "image" as const, src: "/a.webp", alt: "a", caption: "a", width: 1, height: 1 }];
    expect(problemsOf(fixture({ projects: [{ ...project("x"), media }] }))).toContain(
      'project "x" has media but is not featured, so it would not show',
    );
  });

  it("rejects terms out of chronological order", () => {
    const raw = fixture({ education: withEducation([study("1B", "Winter", 2023), study("2A", "Fall", 2022)]) });
    expect(problemsOf(raw)).toContain("term 2A (Fall 2022) is not after 1B (Winter 2023)");
  });

  it("rejects a job with no co-op term", () => {
    const raw = fixture({ experiences: [...fixture().experiences, job("initech")] });
    expect(problemsOf(raw)).toContain('experience "initech" has no co-op term');
  });

  it("reports every problem at once", () => {
    const raw = fixture({ projects: [project("x"), project("x")], education: withEducation([coop(1, "nope", "Fall", 2022)]) });
    expect(problemsOf(raw)).toHaveLength(4);
  });
});

describe("derived facts", () => {
  const content = buildContent(fixture(), new Date(2023, 9, 15));

  it("formats date ranges the way the Work section reads", () => {
    expect(formatRange({ start: "2026-05", end: "2026-12" })).toBe("May to Dec 2026");
    expect(formatRange({ start: "2024-09", end: "2025-04" })).toBe("Sep 2024 to Apr 2025");
  });

  it("lists each job's co-op terms", () => {
    expect(content.experiences.find((e) => e.id === "acme")!.coopTerms).toBe("Co-op 2 and 3");
    expect(content.experiences.find((e) => e.id === "globex")!.coopTerms).toBe("Co-op 1");
  });

  it("labels timeline terms and marks now and future from the date", () => {
    const t = content.timeline;
    expect(t.map((e) => e.short)).toEqual(["F22", "W23", "S23", "F23", "W24"]);
    expect(t.find((e) => e.now)!.id).toBe("COOP3");
    expect(t.filter((e) => e.future).map((e) => e.id)).toEqual(["2B"]);
    expect(t[2].title).toBe("Co-op 2 at Acme, Spring 2023");
    expect(t[0].title).toBe("1A term, Fall 2022");
  });

  it("builds the site description and keeps email out of sameAs", () => {
    expect(content.site.domain).toBe("sargun.ca");
    expect(content.site.description).toContain(`${profile.role} with experience at Acme and globex Inc.`);
    expect(content.site.personJsonLd.sameAs).not.toContainEqual(expect.stringContaining("mailto:"));
  });

  it("lists the current job, past employers and skills in the Person data", () => {
    const ld = buildContent(fixture(), new Date(2023, 2, 15)).site.personJsonLd;
    expect(ld.worksFor).toEqual([{ "@type": "Organization", name: "acme Inc" }]);
    expect(ld.alumniOf).toContainEqual({ "@type": "Organization", name: "globex Inc" });
    expect(ld.knowsAbout).toContain("Python");
  });

  it("writes the education summary line", () => {
    expect(content.education.summary).toBe(
      "Bachelor of Computer Science, Honours Co-op: Artificial Intelligence specialization, with minors in Statistics and in Combinatorics and Optimization. Graduating April 2027.",
    );
  });
});
