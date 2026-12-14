// Every page loads and is used without a single Content Security Policy violation or
// uncaught error, in both languages.
import { test, expect, PAGES } from './fixtures.js';

for (const { path, ready } of PAGES) {
  for (const locale of ['tr', 'en']) {
    test(`csp: ${path} (${locale}) runs without policy violations or page errors`, async ({ page }) => {
      /** @type {string[]} */
      const problems = [];
      page.on('pageerror', error => problems.push(`pageerror: ${error.message}`));
      page.on('console', message => {
        if (message.type() === 'error') problems.push(`console: ${message.text()}`);
      });
      await page.addInitScript(() => {
        document.addEventListener('securitypolicyviolation', event => {
          console.error(`CSP violation: ${event.violatedDirective} ${event.blockedURI}`);
        });
      });
      await page.goto(`/${path}?lang=${locale}`);
      await page.locator(ready).first().waitFor();
      // Exercise the parts that load more resources: dialogs with photos and place summaries
      if (path === 'countries.html') await page.locator('#countryList li button').first().click();
      if (path === 'index.html') await page.locator('#factList button').first().click();
      await page.waitForLoadState('networkidle');
      expect(problems).toEqual([]);
    });
  }
}

test('csp: an injected inline script is blocked', async ({ page }) => {
  await page.goto('/countries.html');
  const ran = await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'window.__injected = true';
    document.head.append(script);
    return Boolean(/** @type {any} */ (window).__injected);
  });
  expect(ran).toBe(false);
});
