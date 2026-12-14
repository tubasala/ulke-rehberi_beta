# 0006. Test strategy and tooling

- Status: Accepted
- Date: 2026-12-14

## Context

The project had no tests and no automated checks. Tests must run fast locally and in CI, and
must not depend on live third-party APIs.

## Decision

| Level | Tool | Scope |
|---|---|---|
| Unit | `node:test` (built into Node) | `core/`, `i18n/`, adapters with a fake `fetch`; written test-first (TDD) |
| Data | `node:test` | `data.json` matches the schema the core expects |
| End to end | Playwright | Real pages in Chrome; external APIs stubbed at the network layer |
| Static | ESLint, Stylelint, html-validate, `tsc --checkJs` | Every JS, CSS and HTML file |

Locally Playwright uses the installed Chrome (`channel: 'chrome'`), so no browser download is
needed; CI installs Playwright's Chromium. `npm run check` runs the full suite and CI runs it on
every push and pull request.

## Consequences

- Core behaviour is specified by tests before it is written; regressions show up in seconds.
- Types come from JSDoc comments, which are more verbose than TypeScript syntax but keep the
  no-build rule from [0002](0002-no-build-step-native-es-modules.md).
- End-to-end tests are slower and run after unit tests.
