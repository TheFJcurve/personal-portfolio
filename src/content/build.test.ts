import { describe, expect, it } from "vitest";
import { buildContent, ContentError, type RawContent } from "./build";
import { education } from "./education";
import { experiences } from "./experience";
import { personalAboutCards, profile } from "./profile";
import { projects } from "./projects";
import { sections } from "./sections";
import { skillGroups } from "./skills";
import type { Education, Experience, Project, Term } from "./types";

const real: RawContent = { profile, personalAboutCards, experiences, projects, skillGroups, education, sections };

const job = (id: string, extra: Partial<Experience> = {}): Experience => ({
  id,
  company: `${id} Inc`,
  highlights: [],
  stack: [],
  ...extra,
});

const project = (slug: string, extra: Partial<Project> = {}): Project => ({
  slug,
  title: slug,
  tagline: "",
  context: "Personal project",
  team: "solo",
  description: "",
  features: [],
  stack: [],
  links: [],
  featured: false,
  ...extra,
});

const study = (id: "1A" | "1B" | "2A", season: Term["season"], year: number, codes: string[] = []): Term => ({
  id,
  kind: "study",
  season,
  year,
  courses: codes.map((code) => ({ code, title: code })),
});

const coop = (number: number, experienceId: string, season: Term["season"], year: number): Term => ({
  id: `COOP${number}`,
  kind: "coop",
  number,
  experienceId,
  season,
  year,
  courses: [],
});

const withEducation = (terms: Term[]): Education => ({ ...education, terms });

function fixture(over: Partial<RawContent> = {}): RawContent {
  return {
    ...real,
    experiences: [job("acme", { role: "Dev", recognition: "Outstanding evaluation" }), job("globex")],
    projects: [project("one")],
    education: withEducation([
      study("1A", "Fall", 2022, ["CS 135"]),
      coop(1, "globex", "Winter", 2023),
      coop(2, "acme", "Spring", 2023),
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

describe("buildContent with the real site content", () => {
  it("is valid", () => {
    expect(problemsOf(real)).toEqual([]);
  });

  it("links every co-op term to a job", () => {
    const { timeline } = buildContent(real);
    for (const entry of timeline.filter((e) => e.term.kind === "coop")) {
      expect(entry.experience).toBeDefined();
      expect(entry.title).toContain(entry.experience!.company);
    }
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

  it("rejects terms out of chronological order", () => {
    const raw = fixture({ education: withEducation([study("1B", "Winter", 2023), study("2A", "Fall", 2022)]) });
    expect(problemsOf(raw)).toContain("term 2A (Fall 2022) is not after 1B (Winter 2023)");
  });

  it("rejects co-op numbers that skip", () => {
    const raw = fixture({ education: withEducation([coop(2, "acme", "Fall", 2022)]) });
    expect(problemsOf(raw)).toContain("term COOP2 should be co-op number 1, found 2");
  });

  it("rejects a project tied to an unknown course", () => {
    expect(problemsOf(fixture({ projects: [project("p", { course: "CS 999" })] }))).toContain(
      'project "p" references unknown course "CS 999"',
    );
  });

  it("reports every problem at once", () => {
    const raw = fixture({
      projects: [project("x"), project("x", { course: "CS 999" })],
      education: withEducation([coop(1, "nope", "Fall", 2022)]),
    });
    expect(problemsOf(raw)).toHaveLength(3);
  });
});

describe("derived facts", () => {
  const content = buildContent(fixture());

  it("puts the newest term first in the timeline", () => {
    expect(content.timeline.map((e) => e.term.id)).toEqual(["COOP2", "COOP1", "1A"]);
  });

  it("gives each job its co-op terms and a date when none is stored", () => {
    const globex = content.experiences.find((e) => e.id === "globex")!;
    expect(globex.coopTerms.map((t) => t.id)).toEqual(["COOP1"]);
    expect(globex.when).toBe("Winter 2023");
  });

  it("derives the About experience card from the jobs", () => {
    const card = content.aboutCards.find((c) => c.title === "Experience")!;
    expect(card.lines).toEqual(["2 co-op employers", "acme Inc", "1 Outstanding evaluation"]);
  });

  it("dates a course project from the term the course was taken in", () => {
    const c = buildContent(fixture({ projects: [project("p", { course: "CS 135" })] }));
    expect(c.projects[0].when).toBe("CS 135 · 1A term, Fall 2022");
  });

  it("builds the site description and domain from the profile and jobs", () => {
    expect(content.site.domain).toBe("sargun.ca");
    expect(content.site.description).toContain(`${profile.role} with experience at acme Inc.`);
  });

  it("keeps the email out of the structured-data profile links", () => {
    expect(content.site.personJsonLd.sameAs).not.toContainEqual(expect.stringContaining("mailto:"));
  });
});
