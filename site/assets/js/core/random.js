/** @typedef {() => number} RandomSource Returns a number in [0, 1). */

/**
 * Seeded pseudo-random generator (mulberry32). The same seed gives the same sequence in every
 * browser, so daily picks are identical for all visitors on a given day.
 * @param {number} seed
 * @returns {RandomSource}
 */
export function seededRandom(seed) {
  let state = seed | 0;
  return () => {
    state = (state + 0x6D2B79F5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Local calendar date as a number, e.g. 14 Dec 2026 → 20261214.
 * @param {Date} [date]
 */
export const dayKey = (date = new Date()) =>
  date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();

/**
 * Fisher–Yates shuffle into a new array; the input is not modified.
 * @template T
 * @param {readonly T[]} items
 * @param {RandomSource} [random]
 * @returns {T[]}
 */
export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
