// Countries page: search, continent filter, sort, details dialog. State is mirrored in the URL
// (?q=&region=&sort=) so a filtered list can be shared and survives a reload.
import { filterCountries, sortCountries } from '../core/countries.js';
import { byId, el, image } from './dom.js';
import { createDialog } from './dialog.js';
import { countryFacts } from './country-facts.js';
import { visitSection } from './visit.js';

/** @typedef {import('../core/types.js').Country} Country */
/** @typedef {import('../core/countries.js').SortKey} SortKey */
/** @typedef {import('../ports.js').CountryRepository} CountryRepository */
/** @typedef {import('../ports.js').PlaceInfoService} PlaceInfoService */
/** @typedef {import('../i18n/index.js').I18n} I18n */

const SORT_KEYS = ['name', 'popDesc', 'popAsc'];

/**
 * @param {{ repository: CountryRepository, placeInfo: PlaceInfoService, i18n: I18n }} deps
 */
export async function mountCountriesPage({ repository, placeInfo, i18n }) {
  const { t } = i18n;
  const searchInput = byId('countrySearch');
  const regionSelect = byId('regionFilter');
  const sortSelect = byId('sortOrder');
  const statusEl = byId('countryStatus');
  const list = byId('countryList');
  const dialogTitle = byId('countryDialogTitle');
  const dialogBody = byId('countryDialogBody');
  const dialog = createDialog(byId('countryDialog'));
  /** @type {Country[]} */
  let countries = [];
  /** @type {Record<string, Country>} */
  let byCode = {};

  /** @param {Country} country */
  const nameOf = country => i18n.countryName(country);

  function readStateFromUrl() {
    const params = new URLSearchParams(location.search);
    searchInput.value = params.get('q') ?? '';
    regionSelect.value = params.get('region') ?? '';
    const sort = params.get('sort') ?? 'name';
    sortSelect.value = SORT_KEYS.includes(sort) ? sort : 'name';
  }

  function writeStateToUrl() {
    const url = new URL(location.href);
    const state = { q: searchInput.value.trim(), region: regionSelect.value, sort: sortSelect.value === 'name' ? '' : sortSelect.value };
    for (const [key, value] of Object.entries(state)) {
      if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    }
    history.replaceState(null, '', url);
  }

  /** @param {Country} country */
  function card(country) {
    const item = el('li');
    const article = el('article', null, 'card');
    const body = el('div', null, 'card-body');
    const languages = Object.entries(country.languages).slice(0, 2).map(([code, name]) => i18n.languageName(code, name));
    const details = el('button', t('countries.details'), 'btn small');
    details.type = 'button';
    details.setAttribute('aria-label', t('countries.detailsLabel', { country: nameOf(country) }));
    details.addEventListener('click', () => openDetails(country));
    const actions = el('div', null, 'card-actions');
    actions.append(details);
    body.append(
      el('h3', nameOf(country)),
      el('p', `${t('field.capital')}: ${country.capital[0] ?? '—'}`),
      el('p', `${t('field.population')}: ${i18n.formatNumber(country.population)}`),
      el('p', `${t('field.language')}: ${languages.join(', ') || '—'}`),
      actions);
    // flagcdn w320 images are 320 px wide; the CSS crops them to the card height
    const flag = image(country.flag, t('common.flagAlt', { country: nameOf(country) }), { lazy: true, width: 320, height: 213 });
    article.append(flag, body);
    item.append(article);
    return item;
  }

  function render() {
    const visible = sortCountries(
      filterCountries(countries, { query: searchInput.value, region: regionSelect.value }, nameOf),
      /** @type {SortKey} */ (sortSelect.value), nameOf, i18n.locale);
    list.replaceChildren(...visible.map(card));
    statusEl.textContent = visible.length ? t('countries.count', { count: visible.length }) : t('countries.empty');
    writeStateToUrl();
  }

  /** @param {Country} country */
  function bordersList(country) {
    if (!country.borders.length) return t('field.noBorders');
    const tags = el('ul', null, 'tags');
    tags.append(...country.borders.map(code => el('li', byCode[code] ? nameOf(byCode[code]) : code)));
    return tags;
  }

  /** @param {Country} country */
  function openDetails(country) {
    dialogTitle.textContent = nameOf(country);
    const facts = countryFacts(country, i18n, { extra: [[t('field.borders'), bordersList(country)]] });
    dialogBody.replaceChildren(image(country.flag, t('common.flagAlt', { country: nameOf(country) }), { className: 'dialog-flag' }), facts);
    if (country.visit.length) dialogBody.append(visitSection(country.visit, { placeInfo, i18n }));
    dialog.open();
  }

  searchInput.addEventListener('input', render);
  regionSelect.addEventListener('change', render);
  sortSelect.addEventListener('change', render);
  readStateFromUrl();

  try {
    countries = await repository.getAll();
    byCode = Object.fromEntries(countries.map(country => [country.cca3, country]));
    render();
  } catch {
    statusEl.textContent = t('common.loadError');
    statusEl.classList.add('err');
  }
}
