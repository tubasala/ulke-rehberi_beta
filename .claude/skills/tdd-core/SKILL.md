---
name: tdd-core
description: Add or change domain behaviour in Dünya Rehberi test-first. Use for any rule that does not need the DOM, fetch or storage (search, sorting, quiz rules, daily picks, validation, formatting decisions) – it belongs in site/assets/js/core/ and starts with a failing test.
---

# Test-driven change in `site/assets/js/core/`

`core/` is pure: no `document`, `window`, `fetch`, `localStorage`. If the logic needs one of
those, split it: the decision goes to `core/`, the I/O to an adapter or view.

1. **Red.** Open or create `tests/unit/core/<module>.test.js`. Write the smallest test that states
   the new behaviour, using `node:test` and `node:assert/strict`:
   ```js
   import { test } from 'node:test';
   import assert from 'node:assert/strict';
   import { thing } from '../../../site/assets/js/core/<module>.js';

   test('thing: behaviour in plain words', () => {
     assert.deepEqual(thing(input), expected);
   });
   ```
   Name tests `function: behaviour`. Cover the edge cases the data really has (`population:
   null`, empty `capital`, Turkish letters, ties). Build fixtures inline; keep them minimal.
2. Run `npm test` and **see it fail for the right reason** (missing export or wrong value, not
   a typo). Note the failure in the commit body.
3. **Green.** Write the least code in `site/assets/js/core/<module>.js` that passes. Export only what callers
   need. Add JSDoc types to every export; reuse `Country` from `core/types.js`.
4. **Refactor** with the tests green: names, duplication, magic numbers into named constants.
   Use the `refactor-safely` skill for anything larger.
5. Inject sources of non-determinism instead of calling them: pass `random` (default
   `Math.random`) and `date` (default `new Date()`), so tests can fix them.
6. `npx eslint site/assets/js/core tests` and `npm test` must pass. Commit with the `commit-change` skill;
   the body says the test was written first.
