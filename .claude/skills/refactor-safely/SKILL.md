---
name: refactor-safely
description: Restructure Dünya Rehberi code without changing behaviour – extracting a module, removing duplication, renaming, moving logic between layers. Use whenever a change is meant to keep behaviour identical.
---

# Refactor safely

1. **Baseline.** `npm test` green and the page working before you start. If the code you touch
   has no test, write a characterisation test first (in `core/` via `tdd-core`, otherwise note
   what you will check in the browser).
2. **One kind of change per step**: move, *or* rename, *or* extract, *or* simplify. Run the
   tests after each step. Never mix a refactor with a behaviour change in one commit.
3. **Know the targets**:
   - Duplication across pages → a shared module in `ui/` (DOM) or `core/` (rules).
   - Logic inside a view that does not need the DOM → `core/`, with tests.
   - `fetch`/`localStorage` outside `adapters/` → behind a port (`add-adapter`).
   - Turkish text in JS → catalog key (`add-ui-string`).
   - Magic numbers/strings → named constants next to their use.
   - Functions doing two things → two functions; nested conditions → early returns.
4. **Check the reach** before renaming or moving: `grep -rn "<name>" js tests *.html` and update
   every caller, import and test. Keep public URLs and `localStorage` keys unchanged.
5. **Delete** what became unused (old scripts, CSS selectors, catalog keys) in the same commit.
6. `npm run check`, `verify-in-browser` for the pages touched, then `commit-change` with type
   `refactor` and a body that states "no behaviour change" and how that was verified.
