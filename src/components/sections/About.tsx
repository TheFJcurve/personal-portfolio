import { content } from "@/content";
import Icon, { aboutIcon } from "../ui/Icon";

export default function About() {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {content.aboutCards.map(({ icon, title, lines }) => {
          return (
            <article
              key={title}
              className="rounded-lg border border-accent-600 p-5 text-center transition duration-300 hover:scale-105 hover:bg-accent-600 hover:text-white"
            >
              <Icon name={aboutIcon[icon]} className="mx-auto mb-2" size={25} />
              <h3 className="mb-3 text-2xl font-bold">{title}</h3>
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </article>
          );
        })}
      </div>
    </>
  );
}
