import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createWeatherService } from '../../../site/assets/js/adapters/open-meteo.js';
import { createIndicatorService } from '../../../site/assets/js/adapters/world-bank.js';
import { createPlaceInfoService, createPhotoService } from '../../../site/assets/js/adapters/wikipedia.js';
import { createLocalStore } from '../../../site/assets/js/adapters/storage.js';
import { STORAGE_KEYS } from '../../../site/assets/js/core/storage-keys.js';
import { fakeFetch } from './fake-fetch.js';

const GEO = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST = 'https://api.open-meteo.com/v1/forecast';
const WB = 'https://api.worldbank.org/v2/country/';

test('weather: geocodes the capital within its country, then reads current conditions', async () => {
  const { fetchImpl, calls } = fakeFetch({
    [GEO]: { results: [{ latitude: 42.87, longitude: 74.59 }] },
    [FORECAST]: { current: { temperature_2m: -12.4, weather_code: 45 } }
  });
  const weather = await createWeatherService({ fetchImpl }).getCurrent('Bishkek', 'KG');
  assert.deepEqual(weather, { temperature: -12.4, code: 45 });
  assert.match(calls[0], /name=Bishkek&country_code=KG&count=1/);
  assert.match(calls[1], /latitude=42.87&longitude=74.59/);
});

test('weather: unknown city gives null without asking for a forecast', async () => {
  const { fetchImpl, calls } = fakeFetch({ [GEO]: {} });
  assert.equal(await createWeatherService({ fetchImpl }).getCurrent('Nowhere', 'XX'), null);
  assert.equal(calls.length, 1);
});

test('indicators: latest non-empty value per country, null when missing', async () => {
  const life = [{}, [
    { countryiso3code: 'TUR', value: 77.4, date: '2024' },
    { countryiso3code: 'JPN', value: null, date: '2024' }
  ]];
  const youth = [{}, [{ countryiso3code: 'TUR', value: 21, date: '2025' }]];
  const { fetchImpl, calls } = fakeFetch({ [`${WB}TUR;JPN/indicator/SP.DYN`]: life, [`${WB}TUR;JPN/indicator/SP.POP`]: youth });
  const result = await createIndicatorService({ fetchImpl }).getLatest(['TUR', 'JPN']);
  assert.deepEqual(result, {
    TUR: { lifeExpectancy: { value: 77.4, year: '2024' }, youthShare: { value: 21, year: '2025' } },
    JPN: { lifeExpectancy: null, youthShare: null }
  });
  assert.ok(calls.every(url => url.includes('mrnev=1')));
});

test('indicators: an error message in a 200 response is an error', async () => {
  const error = [{ message: [{ value: 'Invalid value' }] }];
  const { fetchImpl } = fakeFetch({ [WB]: error });
  await assert.rejects(createIndicatorService({ fetchImpl }).getLatest(['XXX']), /Invalid value/);
});

test('place info: queries the wiki of the locale and maps the first page', async () => {
  const page = { extract: 'Kapadokya…', thumbnail: { source: 'https://upload.wikimedia.org/k.jpg' }, fullurl: 'https://tr.wikipedia.org/wiki/Kapadokya' };
  const { fetchImpl, calls } = fakeFetch({ 'https://tr.wikipedia.org/w/api.php': { query: { pages: { 1: page } } } });
  assert.deepEqual(await createPlaceInfoService({ fetchImpl }).getSummary('Kapadokya', 'tr'), {
    extract: 'Kapadokya…', image: 'https://upload.wikimedia.org/k.jpg', url: 'https://tr.wikipedia.org/wiki/Kapadokya'
  });
  assert.match(calls[0], /gsrsearch=Kapadokya/);
});

test('place info: unsupported locale falls back to English; no result gives null', async () => {
  const { fetchImpl, calls } = fakeFetch({ 'https://en.wikipedia.org/w/api.php': {} });
  assert.equal(await createPlaceInfoService({ fetchImpl }).getSummary('X', 'de'), null);
  assert.match(calls[0], /^https:\/\/en\.wikipedia\.org/);
});

test('photos: real images only, protocol-relative URLs fixed, file page for attribution', async () => {
  const items = [
    { type: 'image', title: 'File:Commons-logo.svg', srcset: [{ src: '//x/logo.svg' }] },
    { type: 'image', title: 'File:St_Peter_Square.jpg', srcset: [{ src: '//upload.wikimedia.org/a.jpg' }, { src: '//upload.wikimedia.org/a2.jpg' }] },
    { type: 'video', title: 'File:Clip.webm', srcset: [{ src: '//x/v' }] },
    { type: 'image', title: 'File:Dome.jpg', caption: { text: 'The dome' }, srcset: [{ src: 'https://upload.wikimedia.org/b.jpg' }] }
  ];
  const { fetchImpl } = fakeFetch({ 'https://en.wikipedia.org/api/rest_v1/page/media-list/': { items } });
  assert.deepEqual(await createPhotoService({ fetchImpl }).getPhotos(['Vatican_City'], 4), [
    { src: 'https://upload.wikimedia.org/a2.jpg', alt: 'St Peter Square', sourceUrl: 'https://en.wikipedia.org/wiki/File%3ASt_Peter_Square.jpg' },
    { src: 'https://upload.wikimedia.org/b.jpg', alt: 'The dome', sourceUrl: 'https://en.wikipedia.org/wiki/File%3ADome.jpg' }
  ]);
});

test('photos: one failing article does not hide the others; limit applies', async () => {
  const ok = { items: [1, 2, 3].map(n => ({ type: 'image', title: `File:P${n}.jpg`, srcset: [{ src: `https://u/${n}.jpg` }] })) };
  const { fetchImpl } = fakeFetch({
    'https://en.wikipedia.org/api/rest_v1/page/media-list/Broken': { status: 404 },
    'https://en.wikipedia.org/api/rest_v1/page/media-list/': ok
  });
  const photos = await createPhotoService({ fetchImpl }).getPhotos(['Broken', 'Fine'], 1);
  assert.equal(photos.length, 1);
});

test('local store: reads, writes and removes', () => {
  const memory = new Map();
  const storage = /** @type {Storage} */ (/** @type {unknown} */ ({
    getItem: (/** @type {string} */ k) => memory.get(k) ?? null,
    setItem: (/** @type {string} */ k, /** @type {string} */ v) => memory.set(k, v),
    removeItem: (/** @type {string} */ k) => memory.delete(k)
  }));
  const store = createLocalStore(() => storage);
  store.set('tema', 'dark');
  assert.equal(store.get('tema'), 'dark');
  store.remove('tema');
  assert.equal(store.get('tema'), null);
});

test('local store: blocked storage never throws', () => {
  const store = createLocalStore(() => { throw new DOMException('denied', 'SecurityError'); });
  assert.equal(store.get('tema'), null);
  assert.doesNotThrow(() => store.set('tema', 'dark'));
  assert.doesNotThrow(() => store.remove('tema'));
});

test('local store: moves values from the old Turkish keys to the English keys once', () => {
  const memory = new Map([['tema', 'dark'], ['dil', 'en'], ['bayrakEnYuksek', '7'], ['iletisimTaslak', '{"name":"Ada"}']]);
  const storage = /** @type {Storage} */ (/** @type {unknown} */ ({
    getItem: (/** @type {string} */ k) => memory.get(k) ?? null,
    setItem: (/** @type {string} */ k, /** @type {string} */ v) => memory.set(k, v),
    removeItem: (/** @type {string} */ k) => memory.delete(k)
  }));
  const store = createLocalStore(() => storage);
  assert.equal(store.get(STORAGE_KEYS.theme), 'dark');
  assert.equal(store.get(STORAGE_KEYS.locale), 'en');
  assert.equal(store.get(STORAGE_KEYS.quizBestScore), '7');
  assert.equal(store.get(STORAGE_KEYS.contactDraft), '{"name":"Ada"}');
  assert.deepEqual([...memory.keys()].sort(), ['contactDraft', 'locale', 'quizBestScore', 'theme']);
});

test('local store: an existing English key wins over a leftover old key', () => {
  const memory = new Map([['theme', 'light'], ['tema', 'dark']]);
  const storage = /** @type {Storage} */ (/** @type {unknown} */ ({
    getItem: (/** @type {string} */ k) => memory.get(k) ?? null,
    setItem: (/** @type {string} */ k, /** @type {string} */ v) => memory.set(k, v),
    removeItem: (/** @type {string} */ k) => memory.delete(k)
  }));
  createLocalStore(() => storage);
  assert.equal(memory.get('theme'), 'light');
  assert.equal(memory.has('tema'), false);
});
