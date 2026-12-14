// Search and sharing metadata. Crawlers do not run JavaScript, so these tags must be in the
// static HTML of every page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

export const SITE = 'https://tubasala.github.io/ulke-rehberi/';
const PAGES = ['index.html', 'countries.html', 'oyun.html', 'karsilastir.html', 'contact.html'];
const root = new URL('../../site/', import.meta.url);
const read = (/** @type {string} */ file) => readFile(new URL(file, root), 'utf8');

/** @param {string} html @param {RegExp} pattern */
const attr = (html, pattern) => html.match(pattern)?.[1];

for (const page of PAGES) {
  test(`${page}: canonical URL and language alternates`, async () => {
    const html = await read(page);
    const url = `${SITE}${page === 'index.html' ? '' : page}`;
    assert.equal(attr(html, /<link rel="canonical" href="([^"]+)">/), url);
    assert.equal(attr(html, /<link rel="alternate" hreflang="tr" href="([^"]+)">/), `${url}?lang=tr`);
    assert.equal(attr(html, /<link rel="alternate" hreflang="en" href="([^"]+)">/), `${url}?lang=en`);
    assert.equal(attr(html, /<link rel="alternate" hreflang="x-default" href="([^"]+)">/), url);
  });

  test(`${page}: Open Graph and Twitter card`, async () => {
    const html = await read(page);
    const title = attr(html, /<title[^>]*>([^<]+)<\/title>/);
    const description = attr(html, /<meta name="description" content="([^"]+)"/);
    assert.ok(description && description.length >= 50 && description.length <= 160, `description length ${description?.length}`);
    assert.equal(attr(html, /<meta property="og:title" content="([^"]+)">/), title);
    assert.equal(attr(html, /<meta property="og:description" content="([^"]+)">/), description);
    assert.equal(attr(html, /<meta property="og:url" content="([^"]+)">/), `${SITE}${page === 'index.html' ? '' : page}`);
    assert.equal(attr(html, /<meta property="og:image" content="([^"]+)">/), `${SITE}assets/images/og-image.png`);
    assert.equal(attr(html, /<meta property="og:type" content="([^"]+)">/), 'website');
    assert.equal(attr(html, /<meta property="og:locale" content="([^"]+)">/), 'tr_TR');
    assert.equal(attr(html, /<meta name="twitter:card" content="([^"]+)">/), 'summary_large_image');
  });

  test(`${page}: installable (manifest, icons)`, async () => {
    const html = await read(page);
    assert.match(html, /<link rel="manifest" href="manifest\.webmanifest">/);
    assert.match(html, /<link rel="apple-touch-icon" href="assets\/images\/apple-touch-icon\.png">/);
  });
}

test('index.html: JSON-LD describes the site', async () => {
  const json = attr(await read('index.html'), /<script type="application\/ld\+json">([\s\S]+?)<\/script>/);
  const data = JSON.parse(json ?? 'null');
  assert.equal(data['@type'], 'WebSite');
  assert.equal(data.url, SITE);
  assert.deepEqual(data.inLanguage, ['tr', 'en']);
});

test('sitemap.xml lists every page with language alternates', async () => {
  const xml = await read('sitemap.xml');
  for (const page of PAGES) {
    const url = `${SITE}${page === 'index.html' ? '' : page}`;
    assert.ok(xml.includes(`<loc>${url}</loc>`), page);
    assert.ok(xml.includes(`hreflang="en" href="${url}?lang=en"`), page);
  }
});

test('robots.txt allows crawling and points to the sitemap', async () => {
  const robots = await read('robots.txt');
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${SITE}sitemap\\.xml$`, 'm'));
});

test('manifest.webmanifest is valid and its icons exist', async () => {
  const manifest = JSON.parse(await read('manifest.webmanifest'));
  assert.equal(manifest.lang, 'tr');
  assert.equal(manifest.start_url, './index.html');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some((/** @type {any} */ icon) => icon.sizes === '512x512' && icon.purpose === 'maskable'));
  for (const icon of manifest.icons) await readFile(new URL(icon.src, root));
});

test('404.html exists, is not indexed and links home', async () => {
  const html = await read('404.html');
  assert.match(html, /<meta name="robots" content="noindex">/);
  assert.match(html, /href="index\.html"/);
});
