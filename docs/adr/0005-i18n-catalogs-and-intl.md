# 0005. i18n with message catalogs and Intl

- Status: Accepted
- Date: 2026-12-14

## Context

The interface was Turkish, but country, language and currency names came from English data
("Germany", "Swedish", "Aruban florin"), so a Turkish user searching for "Almanya" found nothing.
UI strings were hard-coded across HTML and JavaScript, which made a second language impossible
and grammar errors easy (for example a fixed Turkish locative suffix after any city name).

## Decision

- Locales: Turkish (`tr`, default) and English (`en`). The choice comes from `?lang=`, then the
  saved preference, then the default; it is stored in `localStorage` and reflected in
  `<html lang>`.
- UI strings live in `js/i18n/tr.js` and `js/i18n/en.js` as flat key → message maps with
  `{placeholder}` interpolation. Messages are written so they need no grammatical suffixes on
  inserted values.
- Country, language and currency names come from `Intl.DisplayNames` for the active locale,
  falling back to the English names in `data.json` where Intl has none.
- Numbers and dates use `Intl.NumberFormat` and `Intl.DateTimeFormat`; sorting uses
  `Intl.Collator`; search folds case and diacritics, so "cote" finds "Côte d'Ivoire".
- Static HTML keeps the Turkish text, so pages are complete without JavaScript and for search
  engines. `data-i18n` attributes mark the elements to translate.

## Consequences

- Adding a language means adding one catalog and the content translations.
- Every key must exist in every catalog; a unit test enforces this, along with every
  `data-i18n` key used in the HTML.
- Editorial content (stories, places) must be translated by hand.
