# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## Project

Dünya Rehberi: a static, multi-page country guide (CEN303 final project). Vanilla HTML, one CSS
file, JavaScript ES modules, no build step, hosted on GitHub Pages. UI in Turkish (default) and
English.

## Commands

```bash
npm run serve       # static server on http://localhost:8899 (modules need HTTP, not file://)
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

## Skills (`.claude/skills/`)

Use the matching skill for each kind of work; they encode this repository's workflow.

| Skill | When |
|---|---|
| `tdd-core` | Any domain rule (search, sorting, quiz, daily pick, validation): failing test first |
| `add-adapter` | Anything that needs `fetch` or `localStorage`: port, adapter, fake-fetch tests, CSP |
| `build-page` | New page or migrating a page: HTML skeleton, shell, composition root, view |
| `add-ui-string` | Any user-visible text: key in every catalog, `t()` or `data-i18n` |
| `refactor-safely` | Behaviour-preserving restructuring, one kind of change per step |
| `verify-in-browser` | Before committing HTML/CSS/UI changes: languages, themes, mobile, keyboard |
| `commit-change` | Every commit: checks, scoped staging, "What changed / Why" message |
| `write-adr` | Structural decisions (new layer, dependency, external API, policy) |

## Gotchas

- `localStorage` key names live in `js/core/storage-keys.js`. The old Turkish keys are
  migrated once by `adapters/storage.js`; renaming a key needs another entry in `LEGACY_STORAGE_KEYS`.
- Page file names are public URLs. `oyun.html` and `karsilastir.html` are redirects to `quiz.html`
  and `compare.html` for old links ([ADR 0009](docs/adr/0009-english-urls-and-storage-keys.md)); keep them.
- `data.json` is a snapshot ([ADR 0004](docs/adr/0004-local-country-snapshot.md)); some
  territories have `population: null`, empty `capital`, `languages` or `currencies`.
- A new external host must be added to the CSP `<meta>` in every HTML page, or requests fail.
- `README.md` is the course hand-in, written in Turkish. Its requirements table (file and line of
  every CEN303 requirement) is generated from `scripts/requirements-map.js`: run `npm run readme`
  after any edit that moves lines; `tests/unit/readme.test.js` fails until you do.
- The public site URL `https://tubasala.github.io/ulke-rehberi_beta/` is written in every page's
  canonical and Open Graph tags, `sitemap.xml`, `js/file-notice.js` and `tests/unit/seo.test.js`; change
  all of them together if the site moves. Regenerate `img/` with `npm run images` after a brand change.
- Track web quality items (WCAG, SEO, performance, security) in [docs/quality-checklist.md](docs/quality-checklist.md); update an item's status in the commit that changes it.
