# Glossary

Domain terms used in code, data and reviews.

- **Content module**: `src/content`. Raw facts in the data files go through `buildContent`, which validates them and resolves relations and derived facts. Components read only the resolved `content`. It is server-only.
- **Raw content**: the facts as written in the data files, each stored once.
- **Term**: one four-month academic period, either a study term (`1A`–`4B`) or a co-op term (`COOP<n>`). Terms are stored oldest first.
- **Co-op term**: a term spent working. It points to exactly one Experience via `experienceId`; that link lives only on the term.
- **Experience**: a job. Its co-op terms and display dates are derived from the terms that point to it.
- **Timeline**: the resolved terms, newest first, each with its title, date and Experience.
- **Project**: personal, club, hackathon or course work. A course project names its `course`, and its date is derived from the term that course was taken in.
- **Section**: a top-level part of the single page. The Section registry (`sections.ts`) owns each Section's id, nav label and heading.
- **Icon sprite**: every glyph drawn once in the layout. `<Icon name>` references a glyph by name.
