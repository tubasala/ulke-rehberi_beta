# 0009. English page URLs and storage keys

- Status: Accepted
- Date: 2026-12-14
- Supersedes the URL and storage-key exceptions in [0007](0007-language-policy.md)
- Note: paths below predate [0010](0010-course-folder-structure.md); the redirect script is now
  `js/redirect.js` at the repository root, and storage keys carry the `dunyaRehberi.` prefix.

## Context

ADR 0007 kept two Turkish page file names (`oyun.html`, `karsilastir.html`) and the Turkish
`localStorage` keys (`tema`, `dil`, `bayrakEnYuksek`, `iletisimTaslak`) to avoid breaking links
and saved preferences. The project owner asked for English everywhere in the code, and both
concerns can be handled without keeping the Turkish names.

## Decision

- Pages are `quiz.html` and `compare.html`. The old files stay as small redirect pages
  (`noindex`, canonical to the new URL, `<meta http-equiv="refresh">` plus
  `assets/js/redirect.js`, which keeps the query string and hash).
- Storage keys are `theme`, `locale`, `quizBestScore` and `contactDraft`, defined in
  `core/storage-keys.js`. The storage adapter moves values from the old keys once.
- The interface text stays Turkish by default with English available (ADR 0005); that is
  content, not code.

## Consequences

- Code, URLs and stored data names are consistently English.
- Two redirect files remain in `site/` for as long as old links may exist.
- Renaming a key again needs a new entry in `LEGACY_STORAGE_KEYS`.
