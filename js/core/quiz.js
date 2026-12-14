import { shuffle } from './random.js';

/** @typedef {import('./types.js').Country} Country */
/** @typedef {import('./random.js').RandomSource} RandomSource */
/** @typedef {{ answer: Country, options: Country[] }} Question */

export const OPTIONS_PER_QUESTION = 4;

/**
 * Groups of independent countries whose flags are identical or nearly so at thumbnail size.
 * Two countries of one group are never offered in the same question.
 */
export const CONFUSABLE_FLAGS = [
  ['ROU', 'TCD', 'AND', 'MDA'], // blue-yellow-red vertical tricolours
  ['IDN', 'MCO'], // red over white
  ['NLD', 'LUX'], // red-white-blue horizontal
  ['IRL', 'CIV'], // green-white-orange, mirrored
  ['COL', 'ECU'], // yellow-blue-red
  ['AUS', 'NZL'], // Union Jack with Southern Cross
  ['QAT', 'BHR'], // serrated white band
  ['SEN', 'MLI'], // green-yellow-red vertical
  ['SVN', 'SVK'] // white-blue-red with coat of arms
];

const groupOf = new Map(CONFUSABLE_FLAGS.flatMap(group => group.map(code => [code, group])));

/**
 * Builds one quiz round: distinct answers, each with options that include the answer and
 * exclude flags that look like it.
 * @param {readonly Country[]} pool
 * @param {number} size
 * @param {RandomSource} [random]
 * @returns {Question[]}
 */
export function buildRound(pool, size, random = Math.random) {
  return shuffle(pool, random).slice(0, size).map(answer => {
    const lookAlikes = groupOf.get(answer.cca3) ?? [answer.cca3];
    const distractors = shuffle(pool.filter(c => c.cca3 !== answer.cca3 && !lookAlikes.includes(c.cca3)), random)
      .slice(0, OPTIONS_PER_QUESTION - 1);
    return { answer, options: shuffle([answer, ...distractors], random) };
  });
}

/**
 * @param {Question} question
 * @param {string} chosenCode cca3 of the chosen option
 */
export const isCorrect = (question, chosenCode) => question.answer.cca3 === chosenCode;
