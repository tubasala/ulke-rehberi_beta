// Shared Playwright fixture: every external request is answered locally, so end-to-end tests
// are deterministic and never depend on third-party uptime.
import { test as base, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const IMAGE = await readFile(new URL('../../favicon.svg', import.meta.url));

/** @param {any} body */
const json = body => ({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });

/** @param {import('@playwright/test').Page} page */
async function stubExternalServices(page) {
  await page.route(/^https:\/\/(flagcdn\.com|(upload|thumb)\.wikimedia\.org)\//, route =>
    route.fulfill({ status: 200, contentType: 'image/svg+xml', body: IMAGE }));
  await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route =>
    route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
  await page.route(/^https:\/\/geocoding-api\.open-meteo\.com\//, route =>
    route.fulfill(json({ results: [{ latitude: 41.0, longitude: 29.0 }] })));
  await page.route(/^https:\/\/api\.open-meteo\.com\//, route =>
    route.fulfill(json({ current: { temperature_2m: 21.4, weather_code: 2 } })));
  await page.route(/^https:\/\/api\.worldbank\.org\//, route => {
    const codes = new URL(route.request().url()).pathname.split('/')[3].split(';');
    const isLife = route.request().url().includes('SP.DYN.LE00.IN');
    return route.fulfill(json([{ page: 1 }, codes.map((code, i) => ({ countryiso3code: code, value: isLife ? 70 + i : 20 + i, date: '2024' }))]));
  });
  await page.route(/^https:\/\/(tr|en)\.wikipedia\.org\/w\/api\.php/, route =>
    route.fulfill(json({ query: { pages: { 1: { extract: 'Test extract.', fullurl: 'https://en.wikipedia.org/wiki/Test', thumbnail: { source: 'https://thumb.wikimedia.org/test.jpg' } } } } })));
  await page.route(/^https:\/\/en\.wikipedia\.org\/api\/rest_v1\/page\/media-list\//, route =>
    route.fulfill(json({ items: [{ type: 'image', title: 'File:Test_photo.jpg', srcset: [{ src: '//thumb.wikimedia.org/test.jpg' }] }] })));
}

export const test = base.extend({
  page: async ({ page }, use) => {
    await stubExternalServices(page);
    await use(page);
  }
});

export { expect };

export const PAGES = [
  { path: 'index.html', ready: '#dailyCard:not([hidden])' },
  { path: 'countries.html', ready: '#countryList li' },
  { path: 'quiz.html', ready: '#quizOptions button' },
  { path: 'compare.html', ready: '#comparisonTable:not([hidden])' },
  { path: 'contact.html', ready: '#contactForm' },
  { path: '404.html', ready: 'h1' }
];
