---
name: add-ui-string
description: Add or change a user-visible text in Dünya Rehberi. Use whenever a change shows new text to the user (label, message, button, aria-label, error), so the text exists in every locale catalog and is wired through t() or data-i18n.
---

# Add a UI string

1. Pick a key: `area.thing` in lowerCamelCase segments, e.g. `compare.loading`,
   `contact.errors.email`. Reuse an existing key if the meaning is identical.
2. Add the Turkish message to `site/assets/js/i18n/tr.js` and the English one to `site/assets/js/i18n/en.js`, at the
   same position. Use `{name}` placeholders for values.
3. Write the message so the inserted value needs no grammatical suffix
   (`"{city}: {temp} °C"`, not `"{city}'da {temp} °C"`).
4. Use it:
   - JavaScript: `t('compare.loading')` or `t('daily.weather', { city, temp })`.
   - Static HTML: keep the Turkish text in the element and add `data-i18n="key"`;
     for attributes use `data-i18n-attr="aria-label:key"` (several separated by `;`).
5. Run `npm test`. `tests/unit/i18n/i18n.test.js` fails if a key is missing in a catalog or if
   HTML references an unknown key.
6. Check the page in both languages (`?lang=tr`, `?lang=en`).
