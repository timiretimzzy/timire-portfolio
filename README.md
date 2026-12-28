# The Timire Machine

Personal portfolio of Tawanda Timire, drawn as the operator's manual and parts
catalogue for a machine from an alternate 1989.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173, shows owner notes for missing content
npm run build        # production build to dist/ (real URLs; host must rewrite to index.html)
npm run preview      # serve dist/ locally
npm run build:static # hash-routed build to dist-static/, works from any folder or file host
```

## Test it

```bash
npm test             # Vitest: data integrity, house rules, machine and navigation behaviour
npm run test:e2e     # Playwright against the production build (desktop + mobile projects)
npm run typecheck
```

`npm run test:e2e` builds the site, serves it with `vite preview`, and checks
every route (direct load and refresh), axe accessibility rules (WCAG 2.2 A/AA,
serious and critical), keyboard use of the machine, reduced motion, filters,
history, the 404 sheet, the contact links, and horizontal overflow at nine
widths from 320 to 2560 px. To use an existing Chromium binary, set
`PW_CHROMIUM=/path/to/chrome`; otherwise run `npx playwright install chromium` once.

## Deploy

Any static host. The build uses real paths (`/projects/zivvvo`), so unknown paths
must fall back to `index.html`:

- Netlify: `public/_redirects` is already included.
- Vercel: `vercel.json` is already included.
- Anything else (GitHub Pages, a plain folder): use `npm run build:static`.

## Owner CMS

The CMS is left out of the public build until its service is running. Build with
`VITE_CMS=on npm run build` to include the editor and load published content.

The private editor is served at `admin.timire.co.zw`. It uses a dedicated
PostgreSQL database, a single owner account, server-side sessions, and a
separate media directory. There is no public signup or third-party identity
provider. The first owner is enrolled with a one-use token generated on the
server after the CMS service has initialized its database tables:

```bash
npm run cms:setup-token
```

The command prints a random token valid for 30 minutes. Enter it on the admin
setup page with the owner username and a password of at least 14 characters.
The token is stored only as a hash and is consumed during successful setup.
The service reads `CMS_DATABASE_URL`, `CMS_PORT` (defaults to `4310`) and
`CMS_MEDIA_DIR` (defaults to `/var/lib/timire-cms/media`) from its process
environment; production credentials belong in a root-readable server
environment file, never in the repository.

The reverse proxy must expose `/api/admin/` on the admin host, forward
`/api/cms/public-content` on `timire.co.zw` to the same loopback CMS service,
and serve `/cms-media/` from the external media directory. The admin hostname
needs DNS and HTTPS before the login page is available. The public site keeps
its bundled content as a fallback if the CMS is temporarily unavailable.

The control room edits Profile, Work history, Education, Site index, Projects
and Articles as JSON sections. **Save draft** keeps changes private; **Publish**
copies the validated draft into the public edition. Markdown is sanitized
before display. JPEG, PNG and WebP uploads are limited to 5 MB and stored
outside the static site bundle; use the returned `/cms-media/...` path in a
profile portrait or project plate.

## Where things are

```
src/
  app/            routes, shell, section definitions
  components/
    Machine/      the index ring (SVG), readout unit, keys, paper tape
    Navigation/   binder tabs (wide) / index bar (narrow)
    TitleBlock/   footer drawn as a drawing title block
    ProjectArchive/ parts list table
    CaseStudy/    numbered case-study sections, owner notes (dev only)
    TechnicalDiagram/ Figs. 2 and 3
    Plate/        images, illustrations and reserved frames
    Evidence/     "as stated" / "verified" provenance marks
  pages/          one folder per sheet
  data/           profile.ts, projects.ts, articles.ts, types.ts   <- edit content here
  pages/Admin/    single-owner editorial control room
server/cms/       PostgreSQL-backed owner API, sessions and media validation
  content/articles/  Markdown articles with front matter
  styles/         tokens, typography, layout, textures, motion
scripts/plates/   generator for the dithered illustrations
public/images/    images, one folder per project (see docs/ASSETS.md)
docs/             ASSETS.md (public asset manifest)
tests/e2e/        Playwright
```

## Adding things

- **A project:** add a record to `src/data/projects.ts`. The parts list, archive
  filters, machine tape, mechanism pages and pager pick it up.
- **An article:** add `src/content/articles/my-slug.md` with front matter:

  ```
  ---
  title: The title
  date: 2026-11-01
  kind: essay            # essay | technical | research-summary | site-note
  series: rumblings      # optional; puts it on the Rumblings of a Fool shelf
  summary: One sentence.
  related: zivvvo, fiscalstack
  ---
  ```

- **A screenshot:** see `docs/ASSETS.md`.

## Editorial rules baked into the code

- Facts carry provenance: `stated` (from Tawanda), `verified` (checked), `pending`.
  A unit test fails if anything is marked verified beyond what has actually been checked.
- No emoji anywhere: a unit test scans the source.
- Illustrations can never be labelled as screenshots: a unit test checks.
- Missing material is tracked in data (`awaiting`) and shown only in dev builds.
