import { dayKey, seededRandom, shuffle } from './random.js';

/** @typedef {import('./types.js').Country} Country */

/**
 * Country of the day: the same for every visitor on a given local date. Only independent
 * countries with a capital and places to visit qualify; codes are sorted first so the result
 * does not depend on the order of data.json.
 * @param {readonly Country[]} countries
 * @param {Date} [date]
 * @returns {Country|null}
 */
export function pickDailyCountry(countries, date = new Date()) {
  const eligible = countries
    .filter(c => c.independent && c.capital.length > 0 && c.visit.length > 0)
    .sort((a, b) => (a.cca3 < b.cca3 ? -1 : 1));
  if (!eligible.length) return null;
  return eligible[Math.floor(seededRandom(dayKey(date))() * eligible.length)];
}

/**
 * `count` distinct items chosen for the day, stable within the local date.
 * @template T
 * @param {readonly T[]} items
 * @param {number} count
 * @param {Date} [date]
 * @returns {T[]}
 */
export function pickDailyItems(items, count, date = new Date()) {
  return shuffle(items, seededRandom(dayKey(date))).slice(0, count);
}
