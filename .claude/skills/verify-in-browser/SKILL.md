---
name: verify-in-browser
description: Check a Dünya Rehberi page in a real browser after a change – behaviour, both languages, both themes, mobile width, keyboard and dialogs, console errors. Use before committing any change to HTML, CSS or UI JavaScript.
---

# Verify in the browser

1. Start the server with the preview tool (configuration `site` in `.claude/launch.json`,
   http://localhost:8899) or `npm run serve`. Never open files via `file://`.
2. For each page touched, check and note the result:
   - **Console**: no errors or CSP violations after load and after interaction.
   - **Behaviour**: the feature changed works; loading and error states show text.
   - **Languages**: `?lang=tr` and `?lang=en` – no untranslated keys (a key shows as
     `area.name`), `<html lang>` matches.
   - **Themes**: light and dark (theme button); text readable, focus ring visible.
   - **Mobile**: viewport 375 × 812 and 320 px wide – no horizontal scroll
     (`document.documentElement.scrollWidth === innerWidth`), menu button works.
   - **Keyboard**: Tab through the page; skip link first; every control reachable with a
     visible focus; dialogs open with Enter, trap focus, close with Escape and return focus.
3. Use scripted checks (`javascript_exec`) for counts and states, a screenshot for layout.
4. Reset the viewport to desktop when done. Report what was checked and what was not.
