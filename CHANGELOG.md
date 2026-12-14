# Changelog

All notable changes to this project. Format: [Keep a Changelog](https://keepachangelog.com/);
the commit history has the details and the reasons for each change.

## [Unreleased] – quality overhaul

### Added
- English interface next to Turkish, with localized country, language, currency and continent
  names; language switch that keeps the current page state.
- Search without diacritics and in both languages; list, filter and sort state in the URL.
- Comparison and country-list state in shareable URLs.
- Pause button for animations; dark mode that follows the system; theme applied before first
  paint.
- 404 page, web app manifest and icons, social preview image, sitemap, robots.txt,
  structured data, `security.txt`, Content Security Policy.
- 89 unit tests, 59 end-to-end tests (including a WCAG 2.2 AA audit with axe in both languages
  and themes), linting, strict type checking and a CI pipeline that gates deployment.
- Architecture overview, decision records, contributing guide, security policy, quality
  checklist and project skills for Claude Code.

### Changed
- JavaScript reorganised into ES modules with ports and adapters; served files moved to `site/`.
- Stylesheet rewritten around contrast-checked tokens; native `<dialog>` for all dialogs.
- Globe draws in about 13 fills per frame instead of about 1,600 and stops when not visible.

### Fixed
- Contact form claimed "message received" although nothing was sent.
- Compare page could stay on "loading" forever after quick changes.
- Searching "Almanya" or "cote" found nothing; unknown population sorted as zero.
- Weather line used a wrong Turkish suffix ("Bishkek'da").
- Look-alike flags could appear as options in the same quiz question.
- Blocked browser storage stopped the theme toggle and the quiz.
- Accessibility: focus not returned from dialogs, low-contrast focus ring and field borders,
  `div role="button"`, visible empty button, horizontal scroll at 320 px, duplicate button names.
- Developer instructions ("open with Live Server") shown to visitors on network errors.
