# Security policy

## Reporting a vulnerability

Please report security problems privately through
[GitHub security advisories](https://github.com/tubasala/ulke-rehberi_beta/security/advisories/new),
not in a public issue. Reports in Turkish or English are welcome. You can expect a first answer
within a week.

## Scope and design

Dünya Rehberi is a static site with no server code, accounts or stored personal data on our
side. The measures below are checked automatically:

| Measure | Where | Checked by |
|---|---|---|
| Content Security Policy: scripts only from this site; network, image (incl. upload/thumb.wikimedia.org) and font hosts listed explicitly; no plugins; forms post only to this site | `<meta http-equiv="Content-Security-Policy">` in every page | `tests/e2e/security.spec.js` (no violations on any page) |
| DOM is written with `textContent` / `createElement` only (no `innerHTML`) | `js/` | ESLint rule in `eslint.config.js` |
| External links open with `rel="noopener noreferrer"` | `js/ui/dom.js` | code review |
| Referrer limited to the origin for cross-site requests | `<meta name="referrer">` | review |
| No API keys or secrets; only keyless public APIs | `js/adapters/` | [ADR 0004](docs/adr/0004-local-country-snapshot.md) |

GitHub Pages does not allow custom HTTP headers, so `frame-ancestors`, HSTS configuration and
other header-only protections are not available; HTTPS is enforced by GitHub Pages.

## Data stored in the browser

Only in the visitor's own `localStorage`, never sent anywhere: theme, language, best quiz score and a contact form draft (removed after a valid submission),
under keys prefixed `dunyaRehberi.` because all GitHub Pages sites of one user share an origin.

## Third-party requests

The browser contacts these services directly: Google Fonts (fonts), flagcdn.com (flags),
Open-Meteo (weather), World Bank API (indicators), Wikipedia and Wikimedia (place summaries and
photos). Each receives the visitor's IP address and, as referrer, only this site's origin.
