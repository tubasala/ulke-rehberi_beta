// Renders the social preview image and app icons from HTML/SVG with Playwright, so they can be
// regenerated after a brand change: `npm run images`. Output goes to site/assets/images/.
import { chromium } from '@playwright/test';
import { readFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const out = new URL('site/assets/images/', root);
const favicon = await readFile(new URL('site/favicon.svg', root), 'utf8');
const glyph = favicon.replace('<svg ', '<svg width="100%" height="100%" ');

const ICON_PAGE = size => `<!DOCTYPE html><html><body style="margin:0">
  <div style="width:${size}px;height:${size}px;background:#2d5a27;display:grid;place-items:center">
    <div style="width:${Math.round(size * 0.62)}px;height:${Math.round(size * 0.62)}px">${glyph}</div>
  </div></body></html>`;

const OG_PAGE = `<!DOCTYPE html><html><head>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,800&family=DM+Sans:wght@500&display=block">
  </head><body style="margin:0">
  <div style="width:1200px;height:630px;box-sizing:border-box;padding:80px;background:#2d5a27;color:#faf9f6;
              display:grid;grid-template-columns:1fr 300px;align-items:center;gap:60px;border-bottom:16px solid #d97706">
    <div>
      <div style="font:800 104px/1 Fraunces,serif">Dünya Rehberi</div>
      <div style="font:500 38px/1.35 'DM Sans',sans-serif;color:#e4e8d8;margin-top:28px">
        Günün ülkesi, bayrak oyunu, ülke karşılaştırma ve dünya saatleri</div>
      <div style="font:500 28px 'DM Sans',sans-serif;color:#ffc56e;margin-top:28px">World Guide · TR / EN</div>
    </div>
    <div style="width:300px;height:300px">${glyph}</div>
  </div></body></html>`;

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
const page = await browser.newPage();

/** @param {string} html @param {number} width @param {number} height @param {string} file */
async function render(html, width, height, file) {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.screenshot({ path: new URL(file, out).pathname, clip: { x: 0, y: 0, width, height } });
}

await render(OG_PAGE, 1200, 630, 'og-image.png');
for (const [size, file] of [[180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
  await render(ICON_PAGE(size), size, size, file);
}
await browser.close();
console.log('Rendered site/assets/images/og-image.png and icons');
