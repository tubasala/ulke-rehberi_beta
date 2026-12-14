import { el } from './dom.js';

/** @typedef {import('../core/types.js').Country} Country */
/** @typedef {import('../i18n/index.js').I18n} I18n */
/** @typedef {[term: string, value: string | Node]} Fact */

const DASH = '—';

/**
 * Localized list of names, or a dash when there are none.
 * @param {string[]} names
 */
const listOrDash = names => (names.length ? names.join(', ') : DASH);

/**
 * Description list with the facts shown for a country in every details view.
 * @param {Country} country
 * @param {I18n} i18n
 * @param {{ extra?: Fact[] }} [options] Rows appended after the standard ones
 */
export function countryFacts(country, i18n, { extra = [] } = {}) {
  const { t } = i18n;
  /** @type {Fact[]} */
  const facts = [
    [t('field.capital'), country.capital[0] ?? DASH],
    [t('field.region'), i18n.regionName(country.region)],
    [t('field.population'), i18n.formatNumber(country.population)],
    [t('field.languages'), listOrDash(Object.entries(country.languages).map(([code, name]) => i18n.languageName(code, name)))],
    [t('field.currencies'), listOrDash(Object.entries(country.currencies).map(([code, currency]) =>
      `${i18n.currencyName(code, currency.name)}${currency.symbol ? ` (${currency.symbol})` : ''}`))],
    ...extra
  ];
  const list = el('dl', null, 'facts');
  for (const [term, value] of facts) {
    const dd = el('dd');
    dd.append(value);
    list.append(el('dt', term), dd);
  }
  return list;
}
