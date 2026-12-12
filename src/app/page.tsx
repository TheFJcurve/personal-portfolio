import SiteNav from "@/components/SiteNav";
import { About, Contact, Education, Projects, Work } from "@/components/sections";
import { content } from "@/content";

export default function Home() {
  return (
    <>
      <SiteNav name={content.profile.name} />
      <main className="mx-auto max-w-290 px-5 md:px-10">
        <About />
        <Work />
        <Education />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-rule">
        <p className="mx-auto max-w-290 px-5 py-7 text-sm text-muted md:px-10">Made with love by {content.profile.name}</p>
      </footer>
    </>
  );
}
