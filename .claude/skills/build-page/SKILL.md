---
name: build-page
description: Create a new page or migrate an old page of Dünya Rehberi to the module structure (HTML skeleton, site shell, i18n, composition root, view, native dialog). Use for any change that adds or restructures an HTML page or its main script.
---

# Build or migrate a page

Reference implementation: `site/countries.html`, `site/assets/js/pages/countries.js`, `site/assets/js/ui/countries-page.js`.

## HTML (`site/<name>.html`)

Copy the skeleton of `site/countries.html` and keep, in order:

- `<head>`: charset, viewport, `<title data-i18n>`, `<meta name="description"
  data-i18n-attr="content:…">`, `color-scheme`, `theme-color`, favicon, font preconnects and
  stylesheet, `site/assets/css/style.css`, `site/assets/js/theme-init.js` (classic), `site/assets/js/pages/<name>.js`
  (`type="module"`), plus the CSP and SEO tags every page shares.
- `<body>`: skip link → header (brand, menu button with `aria-controls`, nav list with
  `aria-current="page"` on this page, language link, theme button) → `<main id="main"
  tabindex="-1">` with exactly one `h1` → dialogs → footer.
- Every visible text: Turkish in the markup plus `data-i18n` (skill `add-ui-string`).
- Dialogs: `<dialog class="dialog" aria-labelledby="…Title">` containing `.modal-box`,
  `<form method="dialog">` with a `type="submit"` close button, a static `h2` with an id.
- Forms: `<label for>` on every control; error `<span id="…Err">` linked with
  `aria-describedby`; live filters use a `role="search"` region, not a `<form>`.
- One element per line, two-space indent. `npm run lint:html` must pass.

## JavaScript

- `site/assets/js/pages/<name>.js`: composition root only – create adapters, call
  `initShell(createLocalStore())`, call `mount<Name>Page({ …ports, i18n })`. No logic.
- `site/assets/js/ui/<name>-page.js`: `export async function mount<Name>Page(deps)`. Read elements with
  `byId`, build DOM with `el`/`image`/`externalLink`, text through `i18n.t`, names through
  `i18n.countryName` etc. Decisions go to `core/` (skill `tdd-core`).
- Loading and error states in a `role="status"` element; errors with `common.loadError` or a
  page-specific key, never developer instructions.
- Decorative images `alt=""`; informative ones `t('common.flagAlt', …)`.

## Finish

1. Remove the page's old script and any `common.js` include it had.
2. Add the page's nav link to every page if it is new.
3. `npm run check`; then the `verify-in-browser` skill; then `commit-change`.
