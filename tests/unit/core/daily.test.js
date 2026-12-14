import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickDailyCountry, pickDailyItems } from '../../../site/assets/js/core/daily.js';

const country = (cca3, overrides = {}) => ({ cca3, independent: true, capital: ['X'], visit: ['A', 'B'], ...overrides });
const list = [
  country('BBB'), country('AAA'), country('CCC'),
  country('DDD', { independent: false }), country('EEE', { capital: [] }), country('FFF', { visit: [] })
];

test('pickDailyCountry: only independent countries with a capital and places to visit', () => {
  for (let day = 1; day <= 60; day++) {
    const picked = pickDailyCountry(list, new Date(2026, 0, day));
    assert.ok(['AAA', 'BBB', 'CCC'].includes(picked.cca3), picked.cca3);
  }
});

test('pickDailyCountry: the same day gives the same country whatever the input order or hour', () => {
  const morning = new Date(2026, 11, 14, 8);
  const evening = new Date(2026, 11, 14, 22);
  assert.equal(pickDailyCountry(list, morning).cca3, pickDailyCountry([...list].reverse(), evening).cca3);
});

test('pickDailyCountry: varies across days', () => {
  const picks = new Set();
  for (let day = 1; day <= 30; day++) picks.add(pickDailyCountry(list, new Date(2026, 0, day)).cca3);
  assert.ok(picks.size > 1);
});

test('pickDailyCountry: no eligible country gives null', () => {
  assert.equal(pickDailyCountry([], new Date()), null);
});

test('pickDailyItems: n distinct items, stable within a day', () => {
  const items = Array.from({ length: 20 }, (_, i) => i);
  const picked = pickDailyItems(items, 5, new Date(2026, 11, 14));
  assert.equal(picked.length, 5);
  assert.equal(new Set(picked).size, 5);
  assert.deepEqual(picked, pickDailyItems(items, 5, new Date(2026, 11, 14, 23)));
});
