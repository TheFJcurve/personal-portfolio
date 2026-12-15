# sargun.ca

Personal portfolio: a single static page built with Next.js (App Router, static export) and Tailwind CSS, hosted on GitHub Pages. Light and dark themes follow the visitor's system setting, with a toggle in the header.

## Editing content

All content lives in typed data files in `src/content/`. `buildContent` (`src/content/build.ts`) validates it and works out the derived facts, and components read only the result (`content`). A broken reference, such as a co-op term pointing at an unknown job, fails the build. See `GLOSSARY.md` for the terms used.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, intro, story, email, socials |
| `experience.ts` | Jobs, newest first, with three highlights each |
| `projects.ts` | Projects in display order; ones with `architecture` are featured, and featured ones with `media` get a slideshow |
| `skills.ts` | Skill groups for the About section |
| `education.ts` | Degree and terms (oldest first) with their courses |
| `types.ts` | The data models |

Slideshow images and videos live in `public/projects/<slug>/`. Use pre-sized WebP for images (about 1280 px wide) and MP4 or WebM with a WebP `poster` still for videos. Each image or poster needs a 480×300 thumbnail beside it named `<name>-thumb.webp`; a test fails if a file is missing or outside its project's folder.

Co-op terms in `education.ts` link to jobs via `experienceId`, the only place that link is stored. Each job's dates and co-op terms, the timeline, the education summary line and the SEO description are derived, so don't hand-write those facts.

## Code

| File | Role |
| --- | --- |
| `src/app/page.tsx` | The page: About, Work, Academic Journey, Projects, Contact |
| `src/components/sections.tsx` | The server-rendered sections |
| `src/components/SiteNav.tsx` | Client: sticky header, active section, theme toggle, phone menu |
| `src/components/Timeline.tsx` | Client: the term timeline and its course panel |
| `src/app/globals.css` | Colour roles for light and dark, the timeline fill animation |

## Scripts

```sh
npm run dev       # local dev server
npm run build     # tests, static export to out/, image optimization
npm start         # serve out/ locally
npm test          # content validation + derived-fact tests
npm run lint
npm run deploy    # build and push out/ to the gh-pages branch (sargun.ca)
```
