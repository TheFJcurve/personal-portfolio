import SiteNav from "@/components/SiteNav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ExperienceSection from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import EducationSection from "@/components/sections/Education";
import { profile, sections, type SectionId } from "@/content";

const sectionComponents: Record<SectionId, React.ComponentType> = {
  about: About,
  experience: ExperienceSection,
  projects: Projects,
  skills: Skills,
  education: EducationSection,
};

export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        <Hero />
        {sections.map(({ id }) => {
          const Component = sectionComponents[id];
          return <Component key={id} />;
        })}
      </main>
      <footer className="mx-auto mt-16 max-w-6xl border-t border-ink-200 px-4 py-6 text-center text-xs text-ink-500 dark:border-ink-700">
        Made by {profile.name}
      </footer>
    </>
  );
}
