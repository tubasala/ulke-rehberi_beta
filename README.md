# Dünya Rehberi · World Guide

A multi-page country guide in Turkish and English: country of the day with live weather, a
searchable list of 250 countries, a flag quiz, a side-by-side comparison with World Bank
indicators, world clocks and little-known facts. CEN303 final project.

**Live site:** https://tubasala.github.io/ulke-rehberi_beta/ ·
**Repository:** https://github.com/tubasala/ulke-rehberi_beta

| Home (desktop) | Countries | Compare (dark, English) |
|---|---|---|
| ![Home page with the spinning globe and world clocks](docs/screenshots/home-desktop.png) | ![Country list with search, continent filter and sort](docs/screenshots/countries-desktop.png) | ![Two countries side by side in dark mode](docs/screenshots/compare-desktop-dark.png) |

| Home (phone) | Flag quiz (phone) |
|---|---|
| <img src="docs/screenshots/home-phone.png" alt="Home page on a phone" width="260"> | <img src="docs/screenshots/quiz-phone.png" alt="Flag quiz on a phone" width="260"> |

## Türkçe özet

Dünya Rehberi; günün ülkesi (başkentte canlı hava durumu), 250 ülkelik aranabilir liste, bayrak
oyunu, Dünya Bankası verileriyle ülke karşılaştırma, dünya saatleri ve az bilinen bilgiler sunan
çok sayfalı bir rehberdir. Arayüz Türkçe ve İngilizcedir; açık/koyu tema, klavye ve ekran okuyucu
desteği (WCAG 2.2 AA) vardır. Ders gereksinimlerinin hangi dosyada karşılandığı aşağıdaki
[tabloda](#cen303-requirements) gösterilmiştir.

## Features

| Page | What it does |
|---|---|
| `index.html` | Country of the day (same for everyone on a given date) with live weather in its capital; dotted globe saying hello in 20 languages (pausable); 8 world clocks; five little-known facts with credited Wikipedia photos and sources; five must-see places that change daily |
| `countries.html` | Search in Turkish or English, with or without diacritics; filter by continent; sort by name or population; details dialog with neighbours and places to visit; state kept in the URL |
| `quiz.html` | 10-question flag quiz; look-alike flags never appear together; best score saved |
| `compare.html` | Two countries side by side: population, share aged 0–14, life expectancy, live local time, languages, currencies, neighbours; shareable URL |
| `contact.html` | Validated form with accessible error messages and a saved draft (demo: nothing is sent) |

Everywhere: Turkish and English (`?lang=en`), light and dark theme following the system,
keyboard and screen-reader support, works at 320 px wide.

## Getting started

Requirements: Node.js 22+, Python 3, Google Chrome (for end-to-end tests).

```bash
npm ci
npm run serve      # http://localhost:8899 
npm run check      # lint, type check, unit and end-to-end tests
```

The site has no build step. Modules and `fetch` need HTTP, so open it through the server, not by
double-clicking a file.

| Command | Runs |
|---|---|
| `npm run lint` | ESLint, Stylelint, html-validate |
| `npm run typecheck` | `tsc` on JSDoc types (strict) |
| `npm test` | 89 unit tests: domain, adapters, i18n, data schema, SEO tags |
| `npm run test:e2e` | 59 Playwright tests: features, WCAG 2.2 AA audit with axe, CSP, keyboard, reflow |
| `npm run images` | Re-renders the social preview image and app icons |
| `npm run screenshots` | Re-captures the screenshots above (server must be running) |

## Project structure

```
*.html, css/, js/, img/, data.json   The site, as GitHub Pages serves it
tests/unit/      node:test unit tests        tests/e2e/   Playwright end-to-end tests
docs/            Architecture, decision records (ADR), quality checklist, screenshots
scripts/         Image and screenshot generators
.github/         CI and Pages deployment     .claude/     Project skills for Claude Code
```

The JavaScript follows ports and adapters: pure domain logic in `js/core/`, I/O in
`adapters/`, views in `ui/`, one composition root per page in `pages/`. Details:
[docs/architecture.md](docs/architecture.md) · decisions: [docs/adr](docs/adr/README.md) ·
quality status: [docs/quality-checklist.md](docs/quality-checklist.md) · contributing:
[CONTRIBUTING.md](CONTRIBUTING.md) · security: [SECURITY.md](SECURITY.md).

## CEN303 requirements

Where each requirement of the course brief is met.

| Requirement | Where |
|---|---|
| Semantic tags, viewport, alt text, shared menu | every `*.html` (header, nav, main, section, article, dialog, footer) |
| Form with validation attributes (`required`, `type=email`, `minlength`) | `contact.html` |
| One external stylesheet with `:root` variables | `css/style.css` (section 1, tokens) |
| Flexbox and Grid | `style.css`: `.site-header`, `.nav-links` (flex); `.grid`, `.hero-inner`, `.controls` (grid) |
| Two breakpoints (900 px, 600 px) and a mobile menu | `style.css` section 7; `js/ui/shell.js` |
| transition/animation, `:hover`, `:focus` | `style.css`: `.card`, `@keyframes pop`, `flag-in`, `:focus-visible` |
| `addEventListener` (click, input, change, submit, keydown) | `js/ui/*.js` |
| Dynamic elements with `createElement` | `js/ui/dom.js`, `countries-page.js` |
| Search, filter, sort | `js/core/countries.js`, used by `ui/countries-page.js` |
| `classList` (menu, dark mode) | `js/ui/shell.js` |
| `fetch` + `async/await`, loading and error states | `js/adapters/*.js`; status messages in every view |
| `localStorage` (theme, language, form draft, best score) | `js/adapters/storage.js`, `ui/shell.js`, `ui/contact-page.js`, `ui/quiz-page.js` |
| JS form validation, error next to field, success message | `js/core/validation.js`, `ui/contact-page.js` |
| Canvas animation | `js/ui/globe-view.js` |
| SVG and `Intl.DateTimeFormat`, `setInterval` | `js/ui/clocks-view.js` |
| Safe coding: `textContent` only | all of `js/`; `innerHTML` is forbidden by an ESLint rule |

## Data and APIs (all keyless)

| Source | Used for | Licence / terms |
|---|---|---|
| [mledoze/countries](https://github.com/mledoze/countries) (REST Countries v3.1 data) + [World Bank population](https://github.com/datasets/population) | `data.json` snapshot ([why a snapshot](docs/adr/0004-local-country-snapshot.md)) | ODbL / CC BY 4.0 |
| [Open-Meteo](https://open-meteo.com) | Capital coordinates and current weather | CC BY 4.0 |
| [World Bank API](https://data.worldbank.org) | Life expectancy (`SP.DYN.LE00.IN`), population aged 0–14 (`SP.POP.0014.TO.ZS`) | CC BY 4.0 |
| [Wikipedia](https://www.wikipedia.org) / Wikimedia Commons | Place summaries, story photos (each photo links to its author and licence) | CC BY-SA |
| [flagcdn.com](https://flagcdn.com) | Flag images | free use |
| `Intl.DisplayNames` (browser) | Country, language and currency names in Turkish and English | — |

The facts on the home page were read in Britannica, the CIA World Factbook, CNN, Vatican News,
EBSCO, ESA, the World Economic Forum, the IMF and others, and summarised in our own words; each
fact lists its sources in its dialog.

## Deployment

`.github/workflows/ci.yml` runs every check on each push and pull request;
GitHub Pages publishes the `main` branch root (Settings → Pages → Deploy from a branch → `main`).

## AI use statement

The first version of the code was generated with Claude (Anthropic). It was then reviewed and
restructured with Claude Code: layered architecture, tests, accessibility, internationalisation,
security and documentation, step by step in the commits of the `quality-overhaul` branch.

> **To do (author):** describe your own contribution here: what you reviewed, tested, changed
> and decided yourself.
