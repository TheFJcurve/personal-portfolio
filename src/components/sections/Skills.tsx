import { FaCheck } from "react-icons/fa";
import { skillGroups } from "@/content";
import Section from "../Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article
            key={group.id}
            className="rounded-lg border border-accent-600 p-5 transition duration-300 hover:scale-105 hover:bg-accent-600 hover:text-white"
          >
            <h3 className="mb-4 font-bold">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-left text-sm">
              {group.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 border-b border-current/20 pb-1">
                  <FaCheck aria-hidden className="shrink-0" size={10} />
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
