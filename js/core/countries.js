import { foldText } from './text.js';

/** @typedef {import('./types.js').Country} Country */
/** @typedef {(country: Country) => string} NameOf Localized display name of a country */
/** @typedef {'name'|'popDesc'|'popAsc'} SortKey */

/**
 * Countries whose localized, English common or English official name contains the query
 * (case, diacritics and Turkish letters ignored) and that are in the region, if one is given.
 * @param {readonly Country[]} countries
 * @param {{ query?: string, region?: string }} criteria
 * @param {NameOf} nameOf
 * @returns {Country[]}
 */
export function filterCountries(countries, { query = '', region = '' }, nameOf) {
  const needle = foldText(query);
  return countries.filter(country =>
    (!region || country.region === region) &&
    (!needle || [nameOf(country), country.name.common, country.name.official]
      .some(name => foldText(name).includes(needle))));
}

/**
 * Sorted copy. Name order follows the locale's collation; unknown population sorts last in
 * both population orders.
 * @param {readonly Country[]} countries
 * @param {SortKey} key
 * @param {NameOf} nameOf
 * @param {string} locale
 * @returns {Country[]}
 */
export function sortCountries(countries, key, nameOf, locale) {
  const byName = new Intl.Collator(locale).compare;
  const direction = key === 'popAsc' ? 1 : -1;
  return [...countries].sort((a, b) => {
    if (key === 'name') return byName(nameOf(a), nameOf(b));
    if (a.population === b.population) return byName(nameOf(a), nameOf(b));
    if (a.population == null) return 1;
    if (b.population == null) return -1;
    return direction * (a.population - b.population);
  });
}
