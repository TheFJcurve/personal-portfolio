import { aboutCards } from "@/content";
import Section from "../Section";
import { aboutIcons } from "../ui/icons";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {aboutCards.map(({ icon, title, lines }) => {
          const Icon = aboutIcons[icon];
          return (
            <article
              key={title}
              className="rounded-lg border border-accent-600 p-5 text-center transition duration-300 hover:scale-105 hover:bg-accent-600 hover:text-white"
            >
              <Icon aria-hidden className="mx-auto mb-2" size={25} />
              <h3 className="mb-3 text-2xl font-bold">{title}</h3>
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
