# Web quality checklist

What a modern public website is expected to get right, adapted to a static site on GitHub Pages
(no server, so no HTTP response headers of our own). Each item names how it is verified.
Status: ✅ done · 🟡 partial · ⬜ open · ➖ not applicable (reason given). Update the status in the commit that changes it.

## Accessibility: WCAG 2.2 level AA

| Item | Success criterion | Verified by | Status |
|---|---|---|---|
| Every page has a language, a unique title and one `h1`; headings in order | 3.1.1, 2.4.2, 1.3.1 | html-validate, axe (all pages, tr/en) | ✅ |
| Language of parts: content in another language carries `lang` | 3.1.2 | `lang` on the language link and on Turkish place names | ✅ |
| Text contrast ≥ 4.5:1 (large text ≥ 3:1), UI components and focus ≥ 3:1, both themes | 1.4.3, 1.4.11 | token ratios in CSS; axe in both themes and languages | ✅ |
| Everything works with the keyboard; no traps; logical order | 2.1.1, 2.1.2, 2.4.3 | e2e keyboard tests | ✅ |
| Visible focus that is not hidden by the sticky header | 2.4.7, 2.4.11 | CSS `scroll-padding`, review | ✅ |
| Skip link to main content | 2.4.1 | e2e | ✅ |
| Dialogs: focus moves in, is contained, returns to the trigger; Escape closes | 2.4.3, 2.1.2 | native `<dialog>` + `autofocus`, e2e | ✅ |
| Form fields labelled, errors described in text and linked to the field | 3.3.1, 3.3.2, 1.3.1 | axe, e2e | ✅ |
| Status messages announced without moving focus | 4.1.3 | `role="status"`, axe | ✅ |
| Target size at least 24 × 24 CSS px | 2.5.8 | CSS: buttons ≥ 36 px, icon buttons 44 px | ✅ |
| Content reflows at 320 px without horizontal scrolling; works at 200 % zoom | 1.4.10, 1.4.4 | e2e at 320 px on every page | ✅ |
| Text spacing can be increased without loss of content | 1.4.12 | no fixed heights on text containers; not tested with a spacing bookmarklet | 🟡 |
| Motion respects `prefers-reduced-motion`; animation can be paused | 2.3.3, 2.2.2 | pause button (WCAG 2.2.2), reduced motion starts paused; e2e | ✅ |
| Images: informative ones have alt text, decorative ones `alt=""` | 1.1.1 | axe | ✅ |
| Name, role, value correct for custom controls (no `div role="button"`) | 4.1.2 | axe | ✅ |
| Automated audit with axe-core finds no violations | all | `npm run test:e2e` (20 page/locale/theme runs + open dialogs) | ✅ |

## Internationalisation

| Item | Verified by | Status |
|---|---|---|
| UI in Turkish and English from catalogs; switcher; `<html lang>` follows | i18n tests, e2e | ✅ |
| Country, language, currency names localized (Intl) | i18n tests | ✅ |
| Locale-aware numbers, dates, sorting, diacritic-insensitive search | core and i18n tests | ✅ |
| `hreflang` alternates for both languages | not used: English is rendered client-side from `?lang=en`, so alternates would contradict the static canonical; the language link carries `hreflang` | ➖ |

## Search and sharing

| Item | Verified by | Status |
|---|---|---|
| Meta description per page | tests/unit/seo.test.js (50–160 characters) | ✅ |
| Canonical URL | tests/unit/seo.test.js | ✅ |
| Open Graph and Twitter card tags with a preview image | tests/unit/seo.test.js; image rendered by `npm run images` | ✅ |
| Structured data (JSON-LD `WebSite`) | tests/unit/seo.test.js | ✅ |
| `robots.txt` and `sitemap.xml` | sitemap.xml (submit in Search Console); robots.txt is only read at the host root, which a project site cannot control | 🟡 |
| Custom `404.html` (GitHub Pages serves it) | tests/unit/seo.test.js, axe in e2e | ✅ |

## Performance (Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1)

| Item | Verified by | Status |
|---|---|---|
| Images have intrinsic size (`width`/`height` or `aspect-ratio`) to avoid layout shift | review | 🟡 |
| Below-the-fold images lazy-loaded; the main image is not | review | 🟡 |
| Fonts with `display=swap` and preconnect | review | ✅ |
| Animation loop pauses off-screen and in background tabs; speed independent of refresh rate | fill-call count measured in the browser | ✅ |
| No long tasks on input (search filtering stays under 50 ms for 250 countries) | e2e timing | ⬜ |
| Network calls have timeouts and loading states | adapter tests | ✅ |

## Installability and resilience

| Item | Verified by | Status |
|---|---|---|
| Favicon (SVG) and Apple touch icon | tests/unit/seo.test.js | ✅ |
| Web app manifest with name, icons, theme colour | tests/unit/seo.test.js (icons exist, maskable 512 px) | ✅ |
| `theme-color` and `color-scheme` meta; dark mode follows the system by default | review | ✅ |
| Useful message when JavaScript is off (`<noscript>`) | review | ⬜ |
| Print stylesheet for country details | review | ⬜ |
| 404 page styled for missing top-level paths (nested paths load it unstyled: relative asset URLs) | review | 🟡 |

## Security and privacy

| Item | Verified by | Status |
|---|---|---|
| Content Security Policy via `<meta>` listing every external host | e2e: no violations on any page (tr/en, dialogs open); inline script blocked | ✅ |
| `referrer` policy via `<meta>` | `<meta name="referrer">` on every page | ✅ |
| No `innerHTML`; external links `rel="noopener noreferrer"` | ESLint rule | ✅ |
| No secrets in the repository; keyless APIs only | ADR 0004 | ✅ |
| Third-party requests documented (fonts, flags, APIs) in README | SECURITY.md | ✅ |
| Image credits with author and licence (CC BY-SA) | link to each file page | ✅ |
| `security.txt` with a contact | only read at the host root; reporting is described in SECURITY.md | ➖ |

## Engineering

| Item | Verified by | Status |
|---|---|---|
| Lint (JS, CSS, HTML) and type check pass | `npm run check` | ✅ |
| Unit tests for core, adapters, i18n, data | `npm test` | ✅ |
| End-to-end tests for every page | tests/e2e/features.spec.js, accessibility, security | ✅ |
| CI runs all checks on push and pull request | .github/workflows/ci.yml | ✅ |
| Licence and changelog | CHANGELOG.md added; licence is the author's choice | 🟡 |
