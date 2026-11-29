import { projects } from "@/content";
import type { Project } from "@/content";
import { formatPeriod } from "@/lib/format";
import Section from "../Section";
import LinkButton from "../ui/LinkButton";
import Tag from "../ui/Tag";

function ProjectCard({ project }: { project: Project }) {
  const meta = [project.event ?? project.context, project.period && formatPeriod(project.period)]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      id={`project-${project.slug}`}
      className="flex flex-col rounded-3xl border border-accent-600 p-6 text-left transition duration-300 hover:scale-[1.02]"
    >
      <h3 className="text-xl font-bold">{project.title}</h3>
      <p className="mt-1 text-sm text-ink-500">{meta}</p>
      {project.award && (
        <p className="mt-2 inline-block self-start rounded-full bg-accent-600 px-3 py-0.5 text-sm text-white">
          {project.award}
        </p>
      )}
      <p className="mt-3">{project.tagline}</p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
        {project.stack.flatMap((g) => g.items).slice(0, 10).map((item) => (
          <Tag key={item}>{item}</Tag>
        ))}
      </ul>

      <details className="group mt-4">
        <summary className="cursor-pointer text-sm font-semibold text-accent-500 hover:underline">
          Details
        </summary>
        <div className="mt-3 space-y-4 text-sm">
          {project.motivation && (
            <p>
              <strong>Why: </strong>
              {project.motivation}
            </p>
          )}
          <p>{project.description}</p>
          {project.features.map((group, i) => (
            <div key={group.heading ?? i}>
              {group.heading && <h4 className="mb-1 font-semibold">{group.heading}</h4>}
              <ul className="list-disc space-y-1 pl-5">
                {group.items.map((f) => (
                  <li key={f.title}>
                    <strong>{f.title}:</strong> {f.body}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {project.contributions && (
            <div>
              <h4 className="mb-1 font-semibold">My contributions</h4>
              <ul className="list-disc space-y-1 pl-5">
                {project.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          <dl className="space-y-1">
            {project.stack.map((g) => (
              <div key={g.category}>
                <dt className="inline font-semibold">{g.category}: </dt>
                <dd className="inline">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          {project.notes?.map((n) => (
            <p key={n} className="italic text-ink-500">
              {n}
            </p>
          ))}
        </div>
      </details>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {project.links.length > 0 ? (
          project.links.map((link) => <LinkButton key={link.href} link={link} />)
        ) : (
          <span className="text-sm italic text-ink-500">Can&apos;t share the project :(</span>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
