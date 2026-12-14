# 0003. Ports and adapters

- Status: Accepted
- Date: 2026-12-14

## Context

The original scripts mixed domain rules (search, quiz generation, daily pick, validation), DOM
updates and network calls in the same functions. Nothing could be tested without a browser and
the live APIs, and swapping an API meant editing view code.

## Decision

Organise `js/` in layers with a one-way dependency rule:

| Folder | Contains | May import |
|---|---|---|
| `core/` | Pure domain logic: no DOM, no `fetch`, no storage | `core/` |
| `ports.js` | JSDoc type definitions of external capabilities | nothing |
| `adapters/` | Port implementations: `data.json`, Open-Meteo, World Bank, Wikipedia, `localStorage` | `core/` |
| `i18n/` | Message catalogs, locale-aware formatting | `core/` |
| `ui/` | DOM helpers and views; receive ports as arguments | `core/`, `i18n/`, `ui/` |
| `pages/` | Composition roots, one per HTML page | everything |
| `content/` | Editorial content per locale | nothing |

## Consequences

- Core logic is unit tested in Node in milliseconds, with fake ports instead of network calls.
- An external service can be replaced by writing one adapter.
- More files and one level of indirection than a site of this size strictly needs; accepted for
  testability and as a teaching example.
