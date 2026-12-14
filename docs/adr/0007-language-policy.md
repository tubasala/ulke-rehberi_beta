# 0007. Language policy: English for code, Turkish-first UI

- Status: Superseded in part by [0009](0009-english-urls-and-storage-keys.md) (URLs and storage keys)
- Date: 2026-12-14

## Context

Identifiers, comments and commit messages mixed Turkish and English (`bayrakEnYuksek`,
`dcInit`, `karsilastir.js`), which makes the code harder to read for anyone outside the original
author and for tooling.

## Decision

- English for identifiers, code comments, commit messages, technical documentation and ADRs.
- Commit messages follow Conventional Commits and explain what changed and why.
- The user interface is Turkish by default with an English translation (see
  [0005](0005-i18n-catalogs-and-intl.md)). Turkish file names that are public URLs
  (`oyun.html`, `karsilastir.html`) stay, so existing links keep working.
- `README.md` is written for the course hand-in.

## Consequences

- Consistent vocabulary between code, tests and documentation.
- Existing `localStorage` keys keep their names so saved preferences survive the change.
