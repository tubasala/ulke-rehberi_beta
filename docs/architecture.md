# Architecture

Dünya Rehberi is a static, multi-page site (vanilla HTML, CSS and JavaScript ES modules) served
by GitHub Pages. There is no build step: the files in `site/` are exactly the files the browser
loads. `package.json` exists only for development tools (linters, tests, type checking).

## Repository layout

```
site/                     Deployed as-is to GitHub Pages (ADR 0008)
  *.html                  One file per page; file names are public URLs
  404.html                Served by GitHub Pages for unknown paths
  favicon.svg, manifest.webmanifest, robots.txt, sitemap.xml, .well-known/security.txt
  assets/
    css/style.css         The single stylesheet
    js/                   ES modules, layered as below
    data/countries.json   Country snapshot (ADR 0004)
    images/               Social preview image and app icons (generated)
tests/
  unit/                   node:test: core/, adapters/, i18n/, data and SEO checks
  e2e/                    Playwright: accessibility, security, features
scripts/                  Developer scripts (image rendering)
docs/                     Architecture, ADRs, quality checklist
.claude/                  Project skills and preview configuration for Claude Code
.github/workflows/        CI and Pages deployment
```

## Maturity review (starting point)

| Area | Before | Target |
|---|---|---|
| Structure | One script per page, shared state in global scope, logic mixed with DOM and `fetch` | Ports and adapters: pure core, adapters for I/O, thin UI layer, one composition root per page |
| Testability | Nothing testable without a browser and network | Core and adapters run in Node with fakes; UI covered by end-to-end tests |
| Tests | None | `node:test` unit tests written first (TDD), Playwright smoke tests, data schema test |
| i18n | Turkish strings hard-coded in HTML and JS, English country data shown in a Turkish UI | Message catalogs (tr, en), `Intl.DisplayNames` for country, language and currency names, language switcher |
| Types | None | JSDoc types checked by `tsc --checkJs` |
| Quality gates | None | ESLint, Stylelint, html-validate, type check, tests; all in CI |
| Docs | README only, with unfilled placeholders | README (Turkish, course hand-in), this file, decision log, JSDoc on public functions |
| Security | No CSP; `textContent` only (good) | CSP and referrer policy via `<meta>`, lint rule that forbids `innerHTML` |
| Accessibility | Custom modals without focus management, `div role="button"` | Native `<dialog>`, real buttons, skip link, described form errors |

## Layers

```
site/assets/js/
  core/       Pure domain logic. No DOM, no fetch, no storage. Unit tested in Node.
  ports.js    JSDoc type definitions of what the core and UI need from the outside world.
  adapters/   Implementations of the ports: country snapshot, Open-Meteo, World Bank, Wikipedia, localStorage.
  i18n/       Message catalogs and locale-aware formatting (Intl).
  ui/         DOM helpers and views. Receives ports as arguments; never calls fetch directly.
  pages/      Composition roots: one per HTML page, wires adapters into views.
  content/    Editorial content (stories, places) per locale.
```

Dependency rule: `core` imports nothing outside `core`. `adapters` import `core` types only.
`ui` imports `core` and `i18n`. Only `pages/*` import concrete adapters.

Why: the same core functions (search, quiz generation, daily pick, validation) are exercised by
fast tests with fake ports, and an API can be replaced (e.g. a different weather provider) by
writing one adapter without touching the views.

## Data flow (example: countries page)

1. `pages/countries.js` creates `createCountryRepository()` and passes it to the view.
2. The view asks the port for all countries, then calls `core/countries.js` to search, filter
   and sort them for the current locale.
3. The view renders cards with DOM helpers (`textContent` only).

## Testing strategy

- **Unit (TDD)**: every core module has a test file under `tests/unit/core/`, written before the code.
- **Adapters**: tested with a fake `fetch` (status codes, malformed payloads, timeouts).
- **i18n**: every key exists in every catalog; every `data-i18n` key in the HTML exists.
- **Data**: `site/assets/data/countries.json` matches the schema the core expects.
- **End to end**: Playwright drives the real pages in the system Chrome (no browser download).

Run everything with `npm run check`.

## Decisions

The web quality checklist (WCAG 2.2 AA, i18n, SEO, performance, security) with the status of each item is in [quality-checklist.md](quality-checklist.md).

Architecture decision records live in [docs/adr](adr/README.md). Contribution rules and coding guidelines are in [CONTRIBUTING.md](../CONTRIBUTING.md).
