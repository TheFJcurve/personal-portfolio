import { FaBriefcase, FaUniversity } from "react-icons/fa";
import { education, experiences, subjectColors, subjectFallbackColor, subjectOf } from "@/content";
import type { Term } from "@/content";
import { formatDateRange } from "@/lib/format";
import Section from "../Section";

const companyById = new Map<string, string>(experiences.map((e) => [e.id, e.company]));

function termTitle(term: Term) {
  return term.kind === "study"
    ? `${term.label} Term`
    : `Co-op ${term.number}: ${companyById.get(term.experienceId) ?? term.experienceId}`;
}

export default function EducationSection() {
  const terms = [...education.terms].reverse() as Term[];

  return (
    <Section id="education" title="Academic Journey">
      <div className="rounded-2xl border border-accent-600 p-6 text-left transition duration-300 hover:scale-[1.02]">
        <h3 className="text-lg font-bold">{education.institution}</h3>
        <p className="font-semibold">{education.degree}</p>
        <p className="mt-3">{formatDateRange(education.dates)}</p>
        <p>{education.specializations.join(", ")} Specialization</p>
        <p>
          {education.minors.map((m) => `${m} Minor`).join(", ")}
        </p>
      </div>

      <ol className="relative mt-8 ml-4 border-l-2 border-accent-600 md:ml-6">
        {terms.map((term) => {
          const Icon = term.kind === "study" ? FaUniversity : FaBriefcase;
          return (
            <li key={term.id} className="mb-8 ml-8">
              <span className="absolute -left-[17px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent-600 bg-white dark:bg-black">
                <Icon aria-hidden size={14} />
              </span>
              <div className="rounded-lg border border-accent-600 bg-white p-4 text-left dark:bg-black">
                <h3 className="font-bold">{termTitle(term)}</h3>
                <p className="text-sm text-ink-500">
                  {term.season} {term.year}
                </p>
                {term.courses.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {term.courses.map((c) => (
                      <li
                        key={c.code}
                        className="rounded-lg border-2 px-3 py-1"
                        style={{ borderColor: subjectColors[subjectOf(c.code)] ?? subjectFallbackColor }}
                      >
                        <span className="font-semibold">{c.code}</span>: {c.title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
