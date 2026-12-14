# 0008. Separate the deployed site from tooling

- Status: Superseded by [0010](0010-course-folder-structure.md)
- Date: 2026-12-14

## Context

GitHub Pages published the repository root. As the project gained tooling, the root mixed the
pages with `package.json`, `node_modules/` (locally), tests, scripts, documentation, `CLAUDE.md`
and editor configuration. Publishing the root would expose all of it as site content, and a
reader of the repository could not tell at a glance which files the browser loads. Assets were
spread over `css/`, `js/`, `img/` and a root-level `data.json`.

## Decision

| Path | Contents |
|---|---|
| `site/` | Everything that is served, and nothing else. Page files stay at its root so public URLs do not change. |
| `site/assets/{css,js,data,images}/` | Static assets grouped by type; `data.json` becomes `assets/data/countries.json`. |
| `tests/unit/`, `tests/e2e/` | Node unit tests and Playwright tests. |
| `scripts/`, `docs/`, `.claude/`, `.github/` | Developer scripts, documentation, assistant configuration, CI. |

GitHub Pages is deployed by a GitHub Actions workflow that uploads only `site/`
(`.github/workflows/pages.yml`). Local servers (`npm run serve`, Playwright, the Claude preview)
serve `site/` as their root.

## Consequences

- Only intended files are public; the repository layout explains itself.
- Page URLs are unchanged. The data file URL changed, which only the site itself uses.
- **One-time setup**: in the repository settings, Pages → Build and deployment → Source must be
  switched from "Deploy from a branch" to "GitHub Actions". Until then the old branch
  deployment would serve the repository root, where no `index.html` exists any more.
