// Automated WCAG 2.2 AA audit (axe-core) of every page in both languages and both themes,
// plus keyboard checks that axe cannot do.
import AxeBuilder from '@axe-core/playwright';
import { test, expect, PAGES } from './fixtures.js';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** @param {import('@playwright/test').Page} page */
async function axeViolations(page) {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  return violations.map(v => `${v.id}: ${v.help} → ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(', ')}`);
}

for (const { path, ready } of PAGES) {
  for (const locale of ['tr', 'en']) {
    for (const colorScheme of /** @type {const} */ (['light', 'dark'])) {
      test(`axe: ${path} (${locale}, ${colorScheme}) has no WCAG 2.2 AA violations`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.goto(`/${path}?lang=${locale}`);
        await page.locator(ready).first().waitFor();
        expect(await page.evaluate(() => document.documentElement.lang)).toBe(locale);
        expect(await axeViolations(page)).toEqual([]);
      });
    }
  }
}

test('axe: open dialogs have no violations (countries details, home daily country)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/countries.html?lang=tr');
  await page.locator('#countryList li button').first().click();
  await expect(page.locator('#countryDialog')).toBeVisible();
  expect(await axeViolations(page)).toEqual([]);

  await page.goto('/index.html?lang=en');
  await page.locator('#dailyDetailsButton').click();
  await expect(page.locator('#dailyDialog')).toBeVisible();
  expect(await axeViolations(page)).toEqual([]);
});

test('keyboard: the skip link is the first tab stop and moves focus to main', async ({ page }) => {
  await page.goto('/countries.html');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('keyboard: a dialog opens from the keyboard, closes with Escape and returns focus', async ({ page }) => {
  await page.goto('/countries.html');
  const trigger = page.locator('#countryList li button').first();
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.locator('#countryDialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('button.close')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('keyboard: the mobile menu toggles, reports its state and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/index.html');
  const button = page.locator('#menuButton');
  await expect(page.locator('#mainNav')).toBeHidden();
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mainNav a').first().focus();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mainNav')).toBeHidden();
  await expect(button).toBeFocused();
});

test('reflow: no horizontal scrolling at 320 px on any page (WCAG 1.4.10)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const { path, ready } of PAGES) {
    await page.goto(`/${path}`);
    await page.locator(ready).first().waitFor();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test('motion: animations can be paused and resumed (WCAG 2.2.2)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/index.html');
  const button = page.locator('#motionButton');
  await expect(button).toHaveAttribute('aria-pressed', 'false');
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveClass(/motion-paused/);
  const frameA = await page.locator('#globe').screenshot();
  await page.waitForTimeout(300);
  const frameB = await page.locator('#globe').screenshot();
  expect(frameA.equals(frameB)).toBe(true);
  await button.click();
  await expect(page.locator('html')).not.toHaveClass(/motion-paused/);
});

test('motion: starts paused when the visitor prefers reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/index.html');
  await expect(page.locator('#motionButton')).toHaveAttribute('aria-pressed', 'true');
});
