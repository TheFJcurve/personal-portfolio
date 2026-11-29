# sargun.ca

Personal portfolio: a single static page built with Next.js (App Router, static export) and Tailwind CSS, hosted on GitHub Pages.

## Editing content

All content lives in typed data files in `src/content/`; components only render it.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, headline, bio, email, socials, About cards |
| `experience.ts` | Jobs (co-ops), newest first |
| `projects.ts` | Projects, in display order |
| `skills.ts` | Skill groups |
| `education.ts` | Degree, terms (oldest first), courses, subject colours |
| `sections.ts` | Section order and nav labels |
| `types.ts` | The data models |

Co-op terms in `education.ts` link to jobs via `experienceId`.

## Scripts

```sh
npm run dev       # local dev server
npm run build     # static export to out/ + image optimization
npm start         # serve out/ locally
npm run lint
npm run deploy    # build and push out/ to the gh-pages branch (sargun.ca)
```
