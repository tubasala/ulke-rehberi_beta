// Captures README screenshots (desktop and phone) of the running local site:
// `npm run serve` in one terminal, then `npm run screenshots`. Output: docs/screenshots/.
import { chromium, devices } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:8899';
const out = new URL('../docs/screenshots/', import.meta.url);
const SHOTS = [
  { name: 'home-desktop', path: '/index.html?lang=tr', device: { viewport: { width: 1280, height: 800 } } },
  { name: 'countries-desktop', path: '/countries.html?lang=tr', device: { viewport: { width: 1280, height: 800 } } },
  { name: 'compare-desktop-dark', path: '/karsilastir.html?lang=en', device: { viewport: { width: 1280, height: 800 }, colorScheme: 'dark' } },
  { name: 'home-phone', path: '/index.html?lang=tr', device: devices['iPhone 13'] },
  { name: 'quiz-phone', path: '/oyun.html?lang=en', device: devices['iPhone 13'] }
];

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
