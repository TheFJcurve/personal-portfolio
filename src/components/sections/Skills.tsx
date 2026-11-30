import { content } from "@/content";

export default function Skills() {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {content.skillGroups.map((group) => (
          <article
            key={group.id}
            className="rounded-lg border border-accent-600 p-5 transition duration-300 hover:scale-105 hover:bg-accent-600 hover:text-white"
          >
            <h3 className="mb-4 font-bold">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-left text-sm">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 border-b border-current/20 pb-1 before:shrink-0 before:text-xs before:content-['✓']"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
