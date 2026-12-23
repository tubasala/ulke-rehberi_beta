import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchJson, HttpError } from '../../../js/adapters/http.js';
import { createCountryRepository } from '../../../js/adapters/country-repository.js';
import { fakeFetch } from './fake-fetch.js';

test('fetchJson: parses a successful JSON response', async () => {
  const { fetch } = fakeFetch({ 'https://api.test/': { ok: true } });
  assert.deepEqual(await fetchJson('https://api.test/x', { fetch }), { ok: true });
});

test('fetchJson: rejects with HttpError on a non-2xx status', async () => {
  const { fetch } = fakeFetch({ 'https://api.test/': { status: 503 } });
  await assert.rejects(fetchJson('https://api.test/x', { fetch }), error =>
    error instanceof HttpError && error.status === 503);
});

test('fetchJson: aborts a request that exceeds the timeout', async () => {
  /** @param {string} _url @param {RequestInit} [init] */
  const neverAnswers = (_url, init) => new Promise((_resolve, reject) => {
    // AbortSignal.timeout does not keep Node alive (a real request's socket does); without
    // this handle Node 22 ends the run and cancels this test and the ones after it
    const socket = setTimeout(() => {}, 1000);
    init?.signal?.addEventListener('abort', () => {
      clearTimeout(socket);
      reject(init.signal?.reason);
    });
  });
  await assert.rejects(fetchJson('https://api.test/slow', { fetch: neverAnswers, timeoutMs: 20 }), { name: 'TimeoutError' });
});

test('countryRepository: requests the country file once and shares the result', async () => {
  const { fetch, calls } = fakeFetch({ 'data.json': [{ cca3: 'TUR' }] });
  const repository = createCountryRepository({ fetch });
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
  const repository = createCountryRepository({ fetch: flaky });
  await assert.rejects(repository.getAll());
  assert.deepEqual(await repository.getAll(), [{ cca3: 'data.json' }]);
});
