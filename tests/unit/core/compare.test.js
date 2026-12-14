import { test } from 'node:test';
import assert from 'node:assert/strict';
import { higherSide } from '../../../site/assets/js/core/compare.js';

test('higherSide: index of the larger value', () => {
  assert.equal(higherSide(5, 3), 0);
  assert.equal(higherSide(3, 5), 1);
});

test('higherSide: no winner for ties or missing values', () => {
  assert.equal(higherSide(4, 4), null);
  assert.equal(higherSide(null, 4), null);
  assert.equal(higherSide(4, undefined), null);
});
