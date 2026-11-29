import { experiences } from "@/content";
import type { Experience } from "@/content";
import { formatDateRange } from "@/lib/format";
import Section from "../Section";
import Tag from "../ui/Tag";

function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <article className="rounded-2xl border border-accent-600 p-6 text-left transition duration-300 hover:scale-[1.02]">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="text-xl font-bold">
            {exp.companyUrl ? (
              <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-500">
                {exp.company}
              </a>
            ) : (
              exp.company
            )}
          </h3>
          {exp.role && <p className="font-semibold text-accent-400">{exp.role}</p>}
        </div>
        <p className="text-sm text-ink-500">
          {[exp.dates && formatDateRange(exp.dates), exp.location].filter(Boolean).join(" · ")}
        </p>
      </header>

      {exp.companyBlurb && <p className="mt-3 text-sm text-ink-500">{exp.companyBlurb}</p>}
      {exp.summary && <p className="mt-3">{exp.summary}</p>}
      {exp.recognition && (
        <p className="mt-3 inline-block rounded-full bg-accent-600 px-3 py-0.5 text-sm text-white">
          {exp.recognition}
        </p>
      )}

      {exp.highlights.length > 0 && (
        <ul className="mt-4 list-disc space-y-2 pl-5">
          {exp.highlights.map((h) => (
            <li key={h.title}>
              <strong>{h.title}:</strong> {h.body}
            </li>
          ))}
        </ul>
      )}

      {exp.stack.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {[...exp.stack, ...(exp.tools ?? [])].map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-6">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.id} exp={exp} />
        ))}
      </div>
    </Section>
  );
}
