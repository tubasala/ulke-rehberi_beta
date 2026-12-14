import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchJson, HttpError } from '../../../site/assets/js/adapters/http.js';
import { createCountryRepository } from '../../../site/assets/js/adapters/country-repository.js';
import { fakeFetch } from './fake-fetch.js';

test('fetchJson: parses a successful JSON response', async () => {
  const { fetchImpl } = fakeFetch({ 'https://api.test/': { ok: true } });
  assert.deepEqual(await fetchJson('https://api.test/x', { fetchImpl }), { ok: true });
});

test('fetchJson: rejects with HttpError on a non-2xx status', async () => {
  const { fetchImpl } = fakeFetch({ 'https://api.test/': { status: 503 } });
  await assert.rejects(fetchJson('https://api.test/x', { fetchImpl }), error =>
    error instanceof HttpError && error.status === 503);
});

test('fetchJson: aborts a request that exceeds the timeout', async () => {
  /** @param {string} _url @param {RequestInit} [init] */
  const neverAnswers = (_url, init) => new Promise((_resolve, reject) => {
    init?.signal?.addEventListener('abort', () => reject(init.signal?.reason));
  });
  await assert.rejects(fetchJson('https://api.test/slow', { fetchImpl: neverAnswers, timeoutMs: 20 }), { name: 'TimeoutError' });
});

test('countryRepository: requests the country file once and shares the result', async () => {
  const { fetchImpl, calls } = fakeFetch({ 'assets/data/countries.json': [{ cca3: 'TUR' }] });
  const repository = createCountryRepository({ fetchImpl });
  const [first, second] = await Promise.all([repository.getAll(), repository.getAll()]);
  assert.deepEqual(first, [{ cca3: 'TUR' }]);
  assert.equal(first, second);
  assert.equal(calls.length, 1);
});

test('countryRepository: a failed request is retried on the next call', async () => {
  let attempt = 0;
  /** @param {string} url */
  const flaky = async url => {
    attempt++;
    return attempt === 1 ? new Response('', { status: 500 }) : new Response(JSON.stringify([{ cca3: url }]));
  };
  const repository = createCountryRepository({ fetchImpl: flaky });
  await assert.rejects(repository.getAll());
  assert.deepEqual(await repository.getAll(), [{ cca3: 'assets/data/countries.json' }]);
});
