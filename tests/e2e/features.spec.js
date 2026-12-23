// Feature tests: what a visitor does on each page, with external services stubbed (fixtures.js).
import { test, expect } from './fixtures.js';

test.describe('countries', () => {
  test('search finds Turkish, English and diacritic-free names', async ({ page }) => {
    await page.goto('/countries.html?lang=tr');
    const search = page.getByRole('searchbox', { name: 'Ülke ara' });
    const names = page.locator('#countryList h3');
    for (const [query, expected] of [['Almanya', 'Almanya'], ['germany', 'Almanya'], ['cote', 'Côte d’Ivoire']]) {
      await search.fill(query);
      await expect(names).toHaveText([expected]);
    }
    await search.fill('zzzz');
    await expect(page.locator('#countryStatus')).toHaveText('Sonuç bulunamadı. Aramayı veya filtreyi değiştir.');
  });

  test('filter and sort are kept in the URL and restored on reload', async ({ page }) => {
    await page.goto('/countries.html?lang=en');
    await page.getByLabel('Continent').selectOption('Oceania');
    await page.getByLabel('Sort by').selectOption('popDesc');
    await expect(page).toHaveURL(/region=Oceania/);
    await expect(page).toHaveURL(/sort=popDesc/);
    await expect(page.locator('#countryList h3').first()).toHaveText('Australia');
    await page.reload();
    await expect(page.getByLabel('Continent')).toHaveValue('Oceania');
    await expect(page.locator('#countryList h3').first()).toHaveText('Australia');
  });

  test('details dialog shows localized facts and neighbours', async ({ page }) => {
    await page.goto('/countries.html?lang=tr&q=almanya');
    await page.getByRole('button', { name: 'Detay: Almanya' }).click();
    const dialog = page.getByRole('dialog', { name: 'Almanya' });
    await expect(dialog).toContainText('Berlin');
    await expect(dialog).toContainText('Avrupa');
    await expect(dialog.locator('.tags li')).toContainText(['Fransa']);
    await expect(dialog.locator('.visit-card').first()).toContainText('Test extract.');
  });
});

test.describe('compare', () => {
  test('defaults to Türkiye and Japan, highlights the higher value and keeps the pair in the URL', async ({ page }) => {
    await page.goto('/compare.html?lang=en');
    await expect(page.locator('#firstCountryHeading')).toHaveText('Türkiye');
    await expect(page.locator('#secondCountryHeading')).toHaveText('Japan');
    await expect(page).toHaveURL(/a=TUR&b=JPN/);
    await expect(page.locator('td.win')).not.toHaveCount(0);
    await expect(page.locator('#comparisonBody')).not.toContainText('Loading…');
  });

  test('late indicator responses still fill the table (race regression)', async ({ page }) => {
    await page.goto('/compare.html?lang=en');
    await expect(page.locator('#comparisonBody')).not.toContainText('Loading…');
    // Delay the World Bank answer for Germany so the second change happens while it is pending
    await page.route(/api\.worldbank\.org\/v2\/country\/DEU\//, async route => {
      await new Promise(resolve => setTimeout(resolve, 800));
      await route.fallback();
    });
    await page.getByLabel('First country').selectOption('DEU');
    await page.getByLabel('Second country').selectOption('FRA');
    await expect(page.locator('#comparisonBody')).not.toContainText('Loading…', { timeout: 5000 });
  });
});

test.describe('quiz', () => {
  test('a full round ends with a score and saves it as the best score when above zero', async ({ page }) => {
    await page.goto('/quiz.html?lang=en');
    for (let question = 1; question <= 10; question++) {
      await expect(page.locator('#quizProgress')).toHaveText(`Question ${question} of 10`);
      await page.locator('#quizOptions button').first().click();
      await expect(page.locator('#quizFeedback')).not.toBeEmpty();
      await page.locator('#quizNext').click();
    }
    await expect(page.locator('#quizResultTitle')).toHaveText(/^\d+ of 10 correct$/);
    await expect(page.locator('#quizAgain')).toBeFocused();
    // A fresh browser has no best score, so any score above zero becomes the new best
    const score = Number((await page.locator('#quizResultTitle').textContent())?.split(' ')[0]);
    const saved = await page.evaluate(() => localStorage.getItem('dunyaRehberi.quizBestScore'));
    expect(saved).toBe(score > 0 ? String(score) : null);
  });

  test('answering marks the correct option, and a wrong choice when there is one', async ({ page }) => {
    await page.goto('/quiz.html?lang=en');
    await page.locator('#quizOptions button').first().click();
    const feedback = await page.locator('#quizFeedback').textContent();
    await expect(page.locator('#quizOptions .right')).toHaveCount(1);
    await expect(page.locator('#quizOptions .wrong')).toHaveCount(feedback?.startsWith('Wrong') ? 1 : 0);
    await expect(page.locator('#quizOptions button:not([disabled])')).toHaveCount(0);
  });
});

test.describe('contact', () => {
  test('shows linked errors, then an honest success message without sending anything', async ({ page }) => {
    /** @type {string[]} */
    const requests = [];
    await page.goto('/contact.html?lang=en');
    // Only what could carry the message counts: any non-GET request, or any request off the site.
    // (The browser may still fetch favicon.svg from the site lazily.)
    page.on('request', request => {
      const offSite = new URL(request.url()).origin !== new URL(page.url()).origin;
      if (request.method() !== 'GET' || offSite) requests.push(`${request.method()} ${request.url()}`);
    });
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel('Full name')).toBeFocused();
    await expect(page.locator('#nameError')).toHaveText('Please enter a name of at least 2 characters.');
    await page.getByLabel('Full name').fill('Ada Lovelace');
    await page.getByLabel('E-mail').fill('ada@example.com');
    await page.getByLabel('Message', { exact: true }).fill('A helpful suggestion.');
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.locator('#formStatus')).toContainText('submitted successfully');
    await expect(page.locator('#formStatus')).toContainText('not delivered to a server');
    expect(requests).toEqual([]);
  });

  test('keeps a draft across reloads', async ({ page }) => {
    await page.goto('/contact.html');
    await page.locator('#message').fill('Taslak mesaj');
    await page.reload();
    await expect(page.locator('#message')).toHaveValue('Taslak mesaj');
  });
});

test.describe('home', () => {
  test('country of the day with weather and a details dialog', async ({ page }) => {
    await page.goto('/index.html?lang=tr');
    await expect(page.locator('#dailyName')).not.toBeEmpty();
    await expect(page.locator('#dailyWeather')).toHaveText(/: şu an 21 °C, parçalı bulutlu$/);
    await page.locator('#dailyDetailsButton').click();
    await expect(page.locator('#dailyDialog')).toBeVisible();
    await expect(page.locator('#dailyDialog')).toContainText('Başkentte hava');
  });

  test('facts open with credited photos and sources; five places are listed', async ({ page }) => {
    await page.goto('/index.html?lang=en');
    await expect(page.locator('#placeList li')).toHaveCount(5);
    await expect(page.locator('#placeList .place-photo img')).toHaveCount(5);
    await page.locator('#factList button').first().click();
    const dialog = page.locator('#factDialog');
    // The first fact has two Wikipedia articles; the stub returns one photo for each
    await expect(dialog.locator('.gallery a')).toHaveCount(2);
    await expect(dialog.locator('.gallery a').first()).toHaveAttribute('href', /wikipedia\.org\/wiki\/File/);
    await expect(dialog.locator('.source-list a').first()).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

test.describe('site shell', () => {
  test('the language choice persists across pages and sets <html lang>', async ({ page }) => {
    await page.goto('/index.html');
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.getByRole('link', { name: 'Countries' }).click();
    await expect(page.locator('h1')).toHaveText('Countries');
    await expect(page.getByRole('link', { name: 'Türkçe' })).toHaveAttribute('lang', 'tr');
  });

  test('the theme toggle persists and is applied before the first paint', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/index.html');
    const toggle = page.locator('#themeButton');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.goto('/countries.html');
    // theme-init.js runs in <head>, so the class is present at DOMContentLoaded
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(true);
    await expect(page.locator('#themeButton')).toHaveAttribute('aria-pressed', 'true');
  });

  test('blocked storage does not break the page', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } });
    });
    /** @type {string[]} */
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/quiz.html');
    await expect(page.locator('#quizOptions button')).toHaveCount(4);
    await page.locator('#themeButton').click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    expect(errors).toEqual([]);
  });

  test('an unknown path is answered by the 404 page with a way home', async ({ page }) => {
    await page.goto('/404.html?lang=en');
    await expect(page.locator('h1')).toHaveText('Page not found');
    await page.getByRole('link', { name: 'Back to the home page' }).click();
    await expect(page).toHaveURL(/index\.html$/);
  });
});

test('storage: values saved under the old Turkish keys are kept after the rename', async ({ page }) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('tema', 'dark');
    localStorage.setItem('dil', 'en');
    localStorage.setItem('bayrakEnYuksek', '9');
  });
  await page.goto('/quiz.html');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#quizBest')).toHaveText('Best: 9');
  expect(await page.evaluate(() => [localStorage.getItem('tema'), localStorage.getItem('dunyaRehberi.theme')])).toEqual([null, 'dark']);
});

test('redirects: old Turkish page addresses forward to the English ones with their parameters', async ({ page }) => {
  await page.goto('/oyun.html?lang=en');
  await expect(page).toHaveURL(/\/quiz\.html\?lang=en$/);
  await expect(page.locator('h1')).toHaveText('Flag quiz');
  await page.goto('/karsilastir.html?a=DEU&b=FRA');
  await expect(page).toHaveURL(/\/compare\.html\?a=DEU&b=FRA/);
  // English stays selected from the first visit (saved preference)
  await expect(page.locator('#firstCountryHeading')).toHaveText('Germany');
});

test('opening index.html from disk explains why the page is empty and links to the live site', async ({ page }) => {
  const fileUrl = new URL('../../index.html', import.meta.url).href;
  await page.goto(fileUrl);
  const notice = page.locator('.file-notice');
  await expect(notice).toBeVisible();
  await expect(notice.locator('a').first()).toHaveAttribute('href', 'https://tubasala.github.io/ulke-rehberi_beta/');
});

test('served over http, the file notice is not shown', async ({ page }) => {
  await page.goto('/index.html');
  await expect(page.locator('.file-notice')).toHaveCount(0);
});

test('contact: without JavaScript the browser still enforces the validation attributes', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/contact.html');
  expect(await page.locator('#contactForm').evaluate(form => /** @type {HTMLFormElement} */ (form).noValidate)).toBe(false);
  expect(await page.locator('#email').evaluate(input => /** @type {HTMLInputElement} */ (input).checkValidity())).toBe(false);
  await context.close();
});

test('data: a failed data.json request shows an error message instead of an empty page', async ({ page }) => {
  await page.route('**/data.json', route => route.fulfill({ status: 500, body: '' }));
  await page.goto('/countries.html?lang=en');
  await expect(page.locator('#countryStatus')).toHaveText('Country data could not be loaded. Check your connection and reload the page.');
  await expect(page.locator('#countryStatus')).toHaveClass(/err/);
});
