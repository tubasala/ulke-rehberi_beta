# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## Project

Dünya Rehberi: a static, multi-page country guide (CEN303 final project). Vanilla HTML, one CSS
file, JavaScript ES modules, no build step, hosted on GitHub Pages. UI in Turkish (default) and
English.

## Commands

```bash
npm run serve       # static server on http://localhost:8080 (modules need HTTP, not file://)
npm test            # unit tests (node:test)
npm run test:e2e    # Playwright end-to-end tests
npm run lint        # ESLint + Stylelint + html-validate
npm run typecheck   # tsc on JSDoc types
npm run check       # everything; must pass before every commit
```

## Architecture rules

Read [docs/architecture.md](docs/architecture.md) before structural changes.

- `js/core/` is pure: no DOM, no `fetch`, no `localStorage`. Unit tested in Node.
- I/O lives in `js/adapters/`, behind the ports typed in `js/ports.js`.
- Views in `js/ui/` receive ports as arguments; only `js/pages/*` import concrete adapters.
- User-visible strings go through `t()` from `js/i18n/`; add every key to `tr.js` and `en.js`.
- DOM writes use `textContent` / `createElement` only (lint enforces the `innerHTML` ban).

## Conventions

- English for code, comments, commits and docs ([ADR 0007](docs/adr/0007-language-policy.md)).
- Conventional Commits with a "What changed / Why" body; see [CONTRIBUTING.md](CONTRIBUTING.md).
- Test-first for behaviour in `core/`, `i18n/` and adapters.
- Significant decisions get an ADR (skill: `write-adr`). New UI strings: skill `add-ui-string`.

## Gotchas

- Keep existing `localStorage` keys (`tema`, `bayrakEnYuksek`, `iletisimTaslak`) so saved user
  preferences survive.
- Public page file names (`oyun.html`, `karsilastir.html`) are URLs; do not rename them.
- `data.json` is a snapshot ([ADR 0004](docs/adr/0004-local-country-snapshot.md)); some
  territories have `population: null`, empty `capital`, `languages` or `currencies`.
- A new external host must be added to the CSP `<meta>` in every HTML page, or requests fail.
- `README.md` is the course hand-in; keep its requirements table accurate.
- Track web quality items (WCAG, SEO, performance, security) in [docs/quality-checklist.md](docs/quality-checklist.md); update an item's status in the commit that changes it.
