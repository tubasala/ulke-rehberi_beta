---
name: commit-change
description: Commit a finished step in Dünya Rehberi. Use every time work is ready to commit – it runs the checks, stages only the related files and writes a Conventional Commit in English that explains what changed and why.
---

# Commit a change

1. **Checks.** `npm run readme` (refreshes the README's line references), then `npm run check`
   (lint, types, tests). Never commit red. Judge by the exit code (`npm run check; echo $?`),
   not by searching the output: Stylelint marks errors with ✖, not the word "error". If an unrelated, older
   file still fails lint during a migration, run the linters on the touched files and say so
   in the body.
2. **Scope.** `git status --short`. Stage only files of this step by name (`git add <paths>`);
   never `git add .`. Leave unrelated changes for their own commit. No secrets, no `.idea/`.
3. **Checklist.** If the step changes an item in `docs/quality-checklist.md`, update its status
   in the same commit. If it is a structural decision, add an ADR (`write-adr`).
4. **Message** (write to a temp file, commit with `git commit -F <file>`):
   ```
   <type>(<scope>): <imperative summary, ≤ 72 chars>

   What changed:
   - <file or area>: <change, with the user-visible effect>

   Why:
   <the problem it solves, with concrete evidence: bug seen, rule violated, test that failed>

   Refs: <ADR or doc paths, if any>

   Co-Authored-By: <attribution line given by the environment>
   ```
   Types: feat, fix, refactor, perf, test, docs, style, chore, ci. Say honestly whether tests
   were written first, and what was verified in the browser.
5. **Do not push** unless the user asked for it in this session; report the commit hash.
