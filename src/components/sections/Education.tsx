import { content, subjectColors, subjectFallbackColor, subjectOf } from "@/content";
import Icon from "../ui/Icon";

export default function EducationSection() {
  const { education, timeline } = content;

  return (
    <>
      <div className="rounded-2xl border border-accent-600 p-6 text-left transition duration-300 hover:scale-[1.02]">
        <h3 className="text-lg font-bold">{education.institution}</h3>
        <p className="font-semibold">{education.degree}</p>
        <p className="mt-3">{education.when}</p>
        <p>{education.specializations.join(", ")} Specialization</p>
        <p>
          {education.minors.map((m) => `${m} Minor`).join(", ")}
        </p>
      </div>

      <ol className="relative mt-8 ml-4 border-l-2 border-accent-600 md:ml-6">
        {timeline.map(({ term, title, when }) => {
          return (
            <li key={term.id} className="mb-8 ml-8">
              <span className="absolute -left-4.25 flex h-8 w-8 items-center justify-center rounded-full border-2 border-accent-600 bg-white dark:bg-black">
                <Icon name={term.kind === "study" ? "university" : "briefcase"} size={14} />
              </span>
              <div className="rounded-lg border border-accent-600 bg-white p-4 text-left dark:bg-black">
                <h3 className="font-bold">{title}</h3>
                <p className="text-sm text-ink-500">{when}</p>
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
    </>
  );
}
