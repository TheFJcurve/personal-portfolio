import type { SectionConfig } from "@/content";

type Props = Pick<SectionConfig, "id" | "title"> & { children: React.ReactNode };

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-16">
      <h2 id={`${id}-heading`} className="text-center text-lg font-bold">
        {title}
      </h2>
      <hr className="my-3 border-ink-200 dark:border-ink-700" />
      {children}
    </section>
  );
}
