// Captures README screenshots (desktop and phone) of the running local site:
// `npm run serve` in one terminal, then `npm run screenshots`. Output: docs/screenshots/.
import { chromium, devices } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:8899';
const out = new URL('../docs/screenshots/', import.meta.url);
// The brief asks for every page in phone and desktop view
const PAGES = [['home', 'index.html'], ['countries', 'countries.html'], ['quiz', 'quiz.html'], ['compare', 'compare.html'], ['contact', 'contact.html']];
const VIEWS = [['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', devices['iPhone 13']]];
const SHOTS = PAGES.flatMap(([name, file]) => VIEWS.map(([view, device]) =>
  ({ name: `${name}-${view}`, path: `/${file}?lang=tr`, device })));

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
for (const shot of SHOTS) {
  const context = await browser.newContext({ ...shot.device, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(`${BASE}${shot.path}`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: new URL(`${shot.name}.png`, out).pathname });
  await context.close();
}
await browser.close();
console.log(`Saved ${SHOTS.length} screenshots to docs/screenshots/`);
