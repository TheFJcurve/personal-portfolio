# Glossary

Domain terms used in code, data and reviews.

- **Content module**: `src/content`. Raw facts in the data files go through `buildContent`, which validates them and derives what the page shows. Components read only the resulting `content`. It is server-only.
- **Raw content**: the facts as written in the data files, each stored once.
- **Term**: one four-month academic period, either a study term (`1A`–`4B`) or a co-op term (`COOP<n>`). Terms are stored oldest first, and each lists the courses taken in it.
- **Co-op term**: a term spent working. It points to exactly one Experience via `experienceId`; that link lives only on the term.
- **Experience**: a job. Its date line and co-op terms ("Co-op 5 and 6") are derived.
- **Timeline**: every term with its short season label ("F24"), panel title, courses, and whether it is the current or a future term, judged against the build date.
- **Project**: personal, club, hackathon or course work. A project with an `architecture` line is featured; the rest are listed as earlier and smaller work.
- **Colour role**: a named colour (`ground`, `ink`, `muted`, `rule`, `red`, `study`, `surface`, `on-ink`, `slot`) set once for light and once for dark in `globals.css`.
