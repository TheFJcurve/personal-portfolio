# sargun.ca

Personal portfolio: a single static page built with Next.js (App Router, static export) and Tailwind CSS, hosted on GitHub Pages.

## Editing content

All content lives in typed data files in `src/content/`. `buildContent` (`src/content/build.ts`) validates it and works out every relation and derived fact, and components read only the result (`content`). A broken reference, such as a co-op term pointing at an unknown job, fails the build. See `GLOSSARY.md` for the terms used.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, headline, bio, email, socials, About cards |
| `experience.ts` | Jobs (co-ops), newest first |
| `projects.ts` | Projects, in display order |
| `skills.ts` | Skill groups |
| `education.ts` | Degree, terms (oldest first), courses, subject colours |
| `sections.ts` | Section order, nav labels and headings |
| `types.ts` | The data models |

Co-op terms in `education.ts` link to jobs via `experienceId`. That is the only place the link is stored. The About Experience and Education cards, the SEO description and the OG card are derived from the data, so don't hand-write those facts.

## Scripts

```sh
npm run dev       # local dev server
npm run build     # static export to out/ + image optimization
npm start         # serve out/ locally
npm test          # content validation + derived-fact tests
npm run lint
npm run deploy    # build and push out/ to the gh-pages branch (sargun.ca)
```
