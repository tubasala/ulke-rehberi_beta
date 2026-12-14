import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seededRandom, dayKey, shuffle } from '../../../site/assets/js/core/random.js';

test('seededRandom: the same seed gives the same sequence', () => {
  const a = seededRandom(20261214);
  const b = seededRandom(20261214);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
});

test('seededRandom: different seeds give different sequences', () => {
  assert.notEqual(seededRandom(1)(), seededRandom(2)());
});

test('seededRandom: values are in [0, 1)', () => {
  const random = seededRandom(42);
  for (let i = 0; i < 1000; i++) {
    const value = random();
    assert.ok(value >= 0 && value < 1, `out of range: ${value}`);
  }
});

test('dayKey: local calendar date as YYYYMMDD', () => {
  assert.equal(dayKey(new Date(2026, 11, 14, 23, 59)), 20261214);
  assert.equal(dayKey(new Date(2026, 0, 1)), 20260101);
});

test('shuffle: returns a permutation and leaves the input untouched', () => {
  const input = [1, 2, 3, 4, 5];
  const output = shuffle(input, seededRandom(7));
  assert.deepEqual(input, [1, 2, 3, 4, 5]);
  assert.deepEqual([...output].sort(), [1, 2, 3, 4, 5]);
});

test('shuffle: deterministic with a seeded random source', () => {
  assert.deepEqual(shuffle([1, 2, 3, 4, 5], seededRandom(7)), shuffle([1, 2, 3, 4, 5], seededRandom(7)));
});
