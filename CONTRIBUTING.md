# Contributing

## Setup

Requirements: Node.js 22 or newer, Python 3 (for the local static server) and Google Chrome
(for end-to-end tests).

```bash
npm ci
npm run serve        # http://localhost:8899
npm run check        # lint, type check and all tests
```

The site has no build step. Edit the files and reload the browser.

## Workflow

1. Branch from `main`: `feat/…`, `fix/…`, `refactor/…`, `docs/…`, `chore/…`.
2. Change behaviour test-first (see [Testing](#testing)).
3. Run `npm run check`. It must pass before you commit.
4. Commit in small, self-contained steps. Each commit builds and passes the checks.
5. Open a pull request; CI runs the same checks.

### Commit messages

[Conventional Commits](https://www.conventionalcommits.org/) in English. The body says what
changed and why, so a reviewer can judge the commit without reading the diff first:

```
fix(compare): refresh the table when late statistics arrive

What changed:
- Re-render whenever statistics for a currently selected country arrive.

Why:
Changing both selections quickly left one column on "Loading…" forever,
because the response was checked against the selection it was requested for.
```

Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `chore`, `ci`.

## Coding guidelines

### General (clean code)

- One responsibility per module and per function; a function that needs "and" in its name does
  two things.
- Names say what a thing is or does; no abbreviations other than well-known ones (`url`, `id`).
- No magic numbers or strings: name them as constants next to their use.
- Return early instead of nesting conditions.
- Comments explain why, not what. Delete dead code instead of commenting it out.
- Follow the layer rules in [docs/architecture.md](docs/architecture.md): `core/` never touches
  the DOM, `fetch` or storage.
- Significant decisions get an ADR in [docs/adr](docs/adr/README.md).

### JavaScript

- ES modules, `const` by default, `let` only when reassigned, never `var`.
- Write to the DOM with `textContent` and `createElement` only. `innerHTML` is banned by lint.
- Every network call goes through an adapter, has a timeout and handles failure with a message
  the user can act on.
- Public functions carry JSDoc types; `npm run typecheck` must pass.
- Equality with `===`; `== null` only to test for both `null` and `undefined`.

### HTML

- Semantic elements first (`header`, `nav`, `main`, `section`, `article`, `dialog`, `button`);
  ARIA only where no element fits.
- Every form control has a `<label>`; errors are linked with `aria-describedby`.
- Informative images have meaningful `alt`; decorative images use `alt=""`.
- User-visible text carries a `data-i18n` key that exists in every catalog.

### CSS

- One stylesheet, organised in sections: tokens, base, layout, components, pages, utilities,
  media queries per component.
- Colours, radii and fonts only through custom properties defined in `:root` and `html.dark`.
- Visible focus on every interactive element; respect `prefers-reduced-motion` and
  `prefers-color-scheme`.
- Hover effects only inside `@media (hover: hover)`.

### Accessibility

Target WCAG 2.2 AA: text contrast at least 4.5:1, full keyboard operation, focus returned to the
trigger when a dialog closes, status updates announced through `role="status"`.

### Security

- Never commit secrets. Use keyless APIs only; see [ADR 0004](docs/adr/0004-local-country-snapshot.md).
- New external hosts must be added to the Content Security Policy in every page.
- External links open with `rel="noopener noreferrer"`.

### i18n

- Never hard-code user-visible text in JavaScript; use `t('key')`.
- Write messages so that inserted values need no grammatical suffix.
- Format numbers and dates with the helpers in `site/assets/js/i18n/`, never by hand.

## Testing

Red, green, refactor:

1. Write a failing test in `tests/` that describes the behaviour.
2. Write the least code that makes it pass.
3. Clean up with the test still green.

| Command | Runs |
|---|---|
| `npm test` | Unit, adapter, i18n and data tests (`node:test`) |
| `npm run test:e2e` | Playwright end-to-end tests against a local server |
| `npm run lint` | ESLint, Stylelint, html-validate |
| `npm run typecheck` | `tsc` on JSDoc types |
| `npm run check` | All of the above |

## Definition of done

- [ ] Behaviour covered by a test that failed before the change
- [ ] `npm run check` passes
- [ ] Works in light and dark mode, Turkish and English, at 375 px and desktop width
- [ ] Keyboard-only use works; no new console errors
- [ ] Docs updated (README, architecture or a new ADR) when behaviour or structure changed
