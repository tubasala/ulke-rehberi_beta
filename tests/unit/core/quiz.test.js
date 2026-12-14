import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildRound, isCorrect, CONFUSABLE_FLAGS } from '../../../site/assets/js/core/quiz.js';
import { seededRandom } from '../../../site/assets/js/core/random.js';

const codes = ['ROU', 'TCD', 'AND', 'MDA', 'IDN', 'MCO', 'FRA', 'DEU', 'JPN', 'BRA', 'KEN', 'PER', 'NOR', 'ITA'];
const pool = codes.map(cca3 => ({ cca3 }));

test('buildRound: the requested number of questions with distinct answers', () => {
  const round = buildRound(pool, 10, seededRandom(1));
  assert.equal(round.length, 10);
  assert.equal(new Set(round.map(q => q.answer.cca3)).size, 10);
});

test('buildRound: four distinct options per question, one of them the answer', () => {
  for (const q of buildRound(pool, 10, seededRandom(2))) {
    const optionCodes = q.options.map(o => o.cca3);
    assert.equal(optionCodes.length, 4);
    assert.equal(new Set(optionCodes).size, 4);
    assert.ok(optionCodes.includes(q.answer.cca3));
  }
});

test('buildRound: never offers a flag that looks like the answer', () => {
  const lookAlikes = new Map(CONFUSABLE_FLAGS.flatMap(group => group.map(code => [code, group])));
  for (let seed = 0; seed < 200; seed++) {
    for (const q of buildRound(pool, 10, seededRandom(seed))) {
      const group = lookAlikes.get(q.answer.cca3) ?? [];
      const wrong = q.options.filter(o => o.cca3 !== q.answer.cca3);
      assert.ok(wrong.every(o => !group.includes(o.cca3)), `${q.answer.cca3} offered with a look-alike`);
    }
  }
});

test('buildRound: a pool smaller than the round size gives as many questions as possible', () => {
  assert.equal(buildRound(pool.slice(0, 6), 10, seededRandom(3)).length, 6);
});

test('isCorrect: compares by country code', () => {
  assert.equal(isCorrect({ answer: { cca3: 'FRA' } }, 'FRA'), true);
  assert.equal(isCorrect({ answer: { cca3: 'FRA' } }, 'DEU'), false);
});
