import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { CATALOGS, LOCALES, DEFAULT_LOCALE, resolveLocale, createI18n } from '../../../site/assets/js/i18n/index.js';

const placeholders = (/** @type {string} */ message) => [...message.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();

test('catalogs: every locale has exactly the keys of the default locale', () => {
  const reference = Object.keys(CATALOGS[DEFAULT_LOCALE]).sort();
  for (const locale of LOCALES) assert.deepEqual(Object.keys(CATALOGS[locale]).sort(), reference, locale);
});

test('catalogs: a message uses the same placeholders in every locale', () => {
  for (const [key, message] of Object.entries(CATALOGS[DEFAULT_LOCALE])) {
    for (const locale of LOCALES) assert.deepEqual(placeholders(CATALOGS[locale][key]), placeholders(message), `${locale}: ${key}`);
  }
});

test('catalogs: no empty messages', () => {
  for (const locale of LOCALES) {
    for (const [key, message] of Object.entries(CATALOGS[locale])) assert.ok(message.trim(), `${locale}: ${key}`);
  }
});

test('html: every data-i18n key used in a page exists in the catalogs', async () => {
  const root = new URL('../../../site/', import.meta.url);
  const pages = (await readdir(root)).filter(name => name.endsWith('.html'));
  assert.ok(pages.length >= 5);
  for (const page of pages) {
    const html = await readFile(new URL(page, root), 'utf8');
    const keys = [
      ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map(m => m[1]),
      ...[...html.matchAll(/data-i18n-attr="([^"]+)"/g)].flatMap(m => m[1].split(';').map(pair => pair.split(':')[1]))
    ];
    for (const key of keys) assert.ok(key in CATALOGS[DEFAULT_LOCALE], `${page}: unknown key "${key}"`);
  }
});

test('resolveLocale: requested, then saved, then default; unsupported values are ignored', () => {
  assert.equal(resolveLocale('en', 'tr'), 'en');
  assert.equal(resolveLocale(null, 'en'), 'en');
  assert.equal(resolveLocale('de', 'fr'), DEFAULT_LOCALE);
  assert.equal(resolveLocale(undefined, null), DEFAULT_LOCALE);
});

test('t: interpolates named placeholders', () => {
  const { t } = createI18n('en');
  assert.equal(t('quiz.progress', { current: 3, total: 10 }), 'Question 3 of 10');
});

test('t: unknown key returns the key so the gap is visible, not a blank', () => {
  assert.equal(createI18n('tr').t('no.such.key'), 'no.such.key');
});

test('countryName: localized via Intl, English data as fallback', () => {
  const germany = { cca2: 'DE', name: { common: 'Germany', official: 'Federal Republic of Germany' } };
  assert.equal(createI18n('tr').countryName(/** @type {any} */ (germany)), 'Almanya');
  assert.equal(createI18n('en').countryName(/** @type {any} */ (germany)), 'Germany');
  const unknown = { cca2: 'ZZ', name: { common: 'Nowhere', official: 'Nowhere' } };
  assert.equal(createI18n('tr').countryName(/** @type {any} */ (unknown)), 'Nowhere');
});

test('languageName and currencyName: localized, with the data name as fallback', () => {
  const { languageName, currencyName } = createI18n('tr');
  assert.equal(languageName('swe', 'Swedish'), 'İsveççe');
  assert.equal(languageName('ber', 'Berber'), 'Berber');
  assert.equal(currencyName('TRY', 'Turkish lira'), 'Türk lirası');
  assert.equal(currencyName('CKD', 'Cook Islands dollar'), 'Cook Islands dollar');
});

test('formatNumber: locale grouping; null is "unknown"', () => {
  assert.equal(createI18n('tr').formatNumber(1234567), '1.234.567');
  assert.equal(createI18n('en').formatNumber(1234567), '1,234,567');
  assert.equal(createI18n('tr').formatNumber(77.44, 1), '77,4');
  assert.equal(createI18n('en').formatNumber(null), 'Unknown');
});

test('regionName: continents are translated', () => {
  assert.equal(createI18n('tr').regionName('Europe'), 'Avrupa');
  assert.equal(createI18n('en').regionName('Americas'), 'Americas');
});

test('countryNameFromCode: localized name from an alpha-2 code, the code itself as fallback', () => {
  assert.equal(createI18n('tr').countryNameFromCode('VA'), 'Vatikan');
  assert.equal(createI18n('en').countryNameFromCode('PE'), 'Peru');
  assert.equal(createI18n('tr').countryNameFromCode('ZZ'), 'ZZ');
});

test('languageName: BCP 47 codes used by the globe greetings', () => {
  assert.equal(createI18n('tr').languageName('sw', 'sw'), 'Svahili dili');
  assert.equal(createI18n('en').languageName('ha', 'ha'), 'Hausa');
});
