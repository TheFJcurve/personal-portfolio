import ExportedImage from "next-image-export-optimizer";
import { content, type Highlight, type Project } from "@/content";
import MediaPreview from "./MediaPreview";
import Timeline from "./Timeline";

const { profile, education, skillGroups, experiences, projects, timeline } = content;

const button = "inline-flex min-h-12 items-center rounded-full px-6 font-semibold no-underline";
const h2 = "mb-10 text-[40px] font-bold leading-[1.1] tracking-[-0.015em]";
const row = "flex flex-wrap gap-x-12 gap-y-6 border-t border-rule py-10";
const meta = "flex flex-[0_0_15rem] flex-col gap-1 text-[15px]";
const body = "min-w-0 flex-[999_1_35rem]";
const h3 = "text-[28px] leading-[1.2] font-bold";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-24 pb-10">
      <h2 id={`${id}-title`} className={h2}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Facets({ items }: { items: readonly Highlight[] }) {
  return (
    <dl className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-x-8 gap-y-6">
      {items.map((h) => (
        <div key={h.title}>
          <dt className="font-bold">{h.title}</dt>
          <dd className="mt-1.5 text-base text-muted">{h.body}</dd>
        </div>
      ))}
    </dl>
  );
}

function Links({ links }: { links: Project["links"] }) {
  return (
    <span className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px]">
      {links.map((l) => (
        <a key={l.href} href={l.href}>
          {l.label}
        </a>
      ))}
    </span>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-16 pb-18 md:pt-26">
      <h1 id="about-title" className="max-w-[17em] text-4xl leading-[1.08] font-semibold tracking-[-0.02em] md:text-[64px] md:leading-[1.06]">
        <span className="mb-4 block text-lg font-bold tracking-normal text-muted md:text-xl">
          {profile.name} | {profile.role}
        </span>{" "}
        I use <em className="font-serif text-[1.12em] font-normal tracking-normal">technology</em> to make lives{" "}
        <span className="text-red">easier</span>, so people can{" "}
        <u className="decoration-[0.07em] underline-offset-[0.12em]">focus</u> on what they do{" "}
        <strong className="font-extrabold">best</strong>.
      </h1>
      <div className="mt-16 flex flex-wrap items-start gap-x-16 gap-y-8">
        <ExportedImage
          src={profile.photo.src}
          alt={profile.photo.alt}
          width={profile.photo.width}
          height={profile.photo.height}
          priority
          sizes="(min-width: 768px) 220px, 120px"
          className="size-30 rounded-xl bg-slot object-cover md:size-55"
        />
        <div className="max-w-[42em] min-w-0 flex-[999_1_32rem]">
          <blockquote className="font-serif text-2xl leading-[1.3] italic md:text-[28px]">
            <p>&ldquo;{profile.quote}&rdquo;</p>
          </blockquote>
          <p className="mt-6 text-muted">{education.summary}</p>
          <dl className="mt-9 grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_1fr] sm:gap-y-3">
            {skillGroups.map((g) => (
              <div key={g.title} className="contents">
                <dt className="font-bold max-sm:mt-2">{g.title}</dt>
                <dd className="text-base text-muted">{g.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={`mailto:${profile.email}`} className={`${button} bg-ink text-on-ink`}>
              Email me
            </a>
            <a href={profile.resume} className={`${button} border border-ink`}>
              Resume (PDF)
            </a>
            <div className="flex gap-x-4 whitespace-nowrap max-[359px]:flex-wrap sm:gap-x-6">
              {profile.socials.map((s) => (
                <a key={s.href} href={s.href}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <Section id="work" title="Work">
      {experiences.map((j) => (
        <article key={j.id} className={`${row} last:border-b`}>
          <div className={meta}>
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized webp; plain img stays lazy */}
            <img src={j.logo} alt={`${j.company} logo`} width={156} height={156} loading="lazy" decoding="async" className="mb-3 size-39 rounded-xl ring-1 ring-rule" />
            <span className="font-semibold">{j.when}</span>
            {[j.location, j.coopTerms, j.note].filter(Boolean).map((m) => (
              <span key={m} className="text-muted">
                {m}
              </span>
            ))}
          </div>
          <div className={body}>
            <h3 className={h3}>{j.company}</h3>
            <p className="mt-1 text-muted">{j.role}</p>
            {j.recognition && (
              <p className="mt-3.5 flex items-center gap-2 text-[15px] font-semibold">
                <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" className="fill-red">
                  <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.6L12 17.2l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z" />
                </svg>
                {j.recognition}
              </p>
            )}
            <p className="mt-5 max-w-[40em] text-lg">{j.summary}</p>
            <Facets items={j.highlights} />
            <p className="mt-6 text-[15px] text-muted">{j.stack.join(", ")}</p>
          </div>
        </article>
      ))}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <Timeline terms={timeline} />
    </Section>
  );
}

const stacks = [
  ["Photos", "Immich"],
  ["Media", "Jellyfin"],
  ["Assistant", "Open WebUI, Ollama"],
  ["Search", "SearXNG, Crawl4AI"],
  ["Git", "Forgejo, runner"],
  ["Files", "Nextcloud"],
  ["Backups", "Kopia"],
  ["Monitoring", "Grafana, Loki, Uptime Kuma"],
];

function HomeServerDiagram() {
  return (
    <figure aria-label="How the home server is laid out" className="@container flex w-full min-w-0 flex-col gap-3 rounded-[10px] border-[1.5px] border-ink bg-surface p-5 text-sm">
      <figcaption className="flex justify-between font-bold">
        Arch Linux box <span className="font-medium text-muted">Some of the 15 stacks</span>
      </figcaption>
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 rounded-md bg-ink px-3.5 py-3 text-on-ink">
        <b className="font-semibold">Nginx Proxy Manager</b>
        <span>Let&apos;s Encrypt TLS</span>
        <b className="font-semibold">Authentik</b>
        <span>single sign-on</span>
      </div>
      <ul className="grid grid-cols-2 gap-2 text-[13px] leading-[1.3] @lg:grid-cols-4">
        {stacks.map(([role, service]) => (
          <li key={role} className="rounded-md border border-rule p-2.5">
            <b className="block">{role}</b>
            <span className="text-muted">{service}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 rounded-md bg-red px-3.5 py-2.5 text-white">
        <b>GPU and Processing</b>
        <span>Jellyfin transcoding, Immich ML, Ollama</span>
      </div>
    </figure>
  );
}

const facets = (p: Project) => [
  { title: "Stack", body: p.stack },
  { title: "Architecture", body: p.architecture! },
];

export function Projects() {
  const featured = projects.filter((p) => p.architecture);
  const smaller = projects.filter((p) => !p.architecture);
  return (
    <Section id="projects" title="Projects">
      {featured.map((p) =>
        p.slug === "home-server" ? (
          <article key={p.slug} className="border-t border-rule py-10">
            <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
              <div className="flex min-w-0 flex-[1.4_1_32rem]">
                <HomeServerDiagram />
              </div>
              <div className="min-w-0 flex-[1_1_21rem]">
                <h3 className={h3}>{p.title}</h3>
                <p className="mt-1.5 text-[15px] font-semibold">{p.where}</p>
                <p className="mt-3.5 text-lg">{p.tagline}</p>
                <p className="mt-6">
                  <Links links={p.links} />
                </p>
              </div>
            </div>
            <Facets items={facets(p)} />
          </article>
        ) : (
          <article key={p.slug} className={row}>
            <div className={meta}>
              <span className="font-semibold">{p.where}</span>
              <Links links={p.links} />
              {p.media?.length ? <MediaPreview title={p.title} media={p.media} /> : null}
            </div>
            <div className={body}>
              <h3 className={h3}>{p.title}</h3>
              <p className="mt-3 max-w-[40em] text-lg">{p.tagline}</p>
              <Facets items={facets(p)} />
            </div>
          </article>
        ),
      )}
      <h3 className="mt-16 mb-2 text-xl font-bold">Earlier and smaller</h3>
      <ul className="border-t border-rule">
        {smaller.map((p) => (
          <li key={p.slug} className="border-b border-rule py-4">
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-1">
              <span className="font-semibold">{p.title}</span>
              <span className="text-[15px] text-muted">{p.where}</span>
            </div>
            <p className="mt-1 text-[15px] text-muted">{p.stack}</p>
            {p.links.length > 0 && (
              <div className="mt-2">
                <Links links={p.links} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-30 pb-24">
      <h2 id="contact-title" className="max-w-[14em] text-4xl leading-[1.08] font-bold tracking-[-0.02em] md:text-[52px]">
        Have a role or a project in mind? Write to me.
      </h2>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href={`mailto:${profile.email}`} className={`${button} min-h-13 bg-red px-7 text-lg text-white`}>
          Email me
        </a>
        <a href={profile.resume} className={`${button} min-h-13 border border-ink px-7 text-lg`}>
          Resume (PDF)
        </a>
      </div>
    </section>
  );
}
