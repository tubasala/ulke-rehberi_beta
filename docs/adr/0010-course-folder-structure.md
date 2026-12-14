# 0010. Follow the course folder structure

- Status: Accepted
- Date: 2026-12-14
- Supersedes [0008](0008-separate-site-from-tooling.md)

## Context

ADR 0008 moved the served files into `site/assets/{css,js,images,data}` and deployed them with
a GitHub Actions workflow. The CEN303 brief, received afterwards, names the expected layout
explicitly ("düzenli klasör yapısı (css/, js/, img/)"), refers to the data file as `data.json`
three times, and describes deployment as "select the main branch in the Pages settings".
Graders will look for exactly these names.

## Decision

- Pages, `favicon.svg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml` and `.well-known/`
  live at the repository root; assets in `css/`, `js/`, `img/`; data in `data.json`.
- GitHub Pages deploys from the root of `main` (no deploy workflow). CI still runs every check.
- Tooling stays beside the site: `tests/`, `scripts/`, `docs/`, `package.json`. None of it is
  loaded by any page.

## Consequences

- The layout matches the brief and the "Deploy from a branch → main" setting works unchanged.
- Development files (tests, docs) are also published by Pages; they contain nothing secret and
  no page links to them.
- The submission zip is built from an explicit list of site files (`npm run package`), so it
  does not depend on the folder layout to exclude tooling.
