// Compare page: two countries side by side. World Bank indicators load lazily per country;
// selections are mirrored in the URL (?a=TUR&b=JPN).
import { higherSide } from '../core/compare.js';
import { byId, el, image } from './dom.js';

/** @typedef {import('../core/types.js').Country} Country */
/** @typedef {import('../ports.js').CountryRepository} CountryRepository */
/** @typedef {import('../ports.js').IndicatorService} IndicatorService */
/** @typedef {import('../ports.js').CountryIndicators} CountryIndicators */
/** @typedef {import('../ports.js').IndicatorValue} IndicatorValue */
/** @typedef {import('../i18n/index.js').I18n} I18n */
/** @typedef {{ status: 'loading' } | { status: 'error' } | { status: 'ready', data: CountryIndicators }} StatsEntry */
/** @typedef {{ label: string, value: (c: Country) => string | Node, compare?: (c: Country) => number | null | undefined }} Row */

const DEFAULT_PAIR = ['TUR', 'JPN'];
const CLOCK_INTERVAL_MS = 1000;

/**
 * @param {{ repository: CountryRepository, indicators: IndicatorService, i18n: I18n }} deps
 */
export async function mountComparePage({ repository, indicators, i18n }) {
  const { t } = i18n;
  const selects = [byId('firstCountry'), byId('secondCountry')];
  const headers = [byId('firstCountryHeading'), byId('secondCountryHeading')];
  const statusEl = byId('compareStatus');
  const table = byId('comparisonTable');
  const tbody = byId('comparisonBody');
  /** @type {Map<string, Country>} */
  let byCode = new Map();
  /** @type {Map<string, StatsEntry>} */
  const stats = new Map();
  /** @type {Map<string, Intl.DateTimeFormat>} */
  const clocks = new Map();

  const selected = () => selects.map(select => /** @type {Country} */ (byCode.get(select.value)));

  /** @param {string} timeZone */
  function localTime(timeZone) {
    if (!clocks.has(timeZone)) {
      clocks.set(timeZone, new Intl.DateTimeFormat(i18n.locale, { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }));
    }
    return `${clocks.get(timeZone)?.format(new Date())} (${timeZone.replace(/_/g, ' ')})`;
  }

  /**
   * @param {Country} country
   * @param {'lifeExpectancy'|'youthShare'} key
   * @param {(v: IndicatorValue) => string} format
   */
  function statText(country, key, format) {
    const entry = stats.get(country.cca3);
    if (!entry || entry.status === 'loading') return t('common.loading');
    if (entry.status === 'error') return t('compare.statError');
    const value = entry.data[key];
    return value ? format(value) : t('compare.noData');
  }

  /** @param {Country} country @param {'lifeExpectancy'|'youthShare'} key */
  function statValue(country, key) {
    const entry = stats.get(country.cca3);
    return entry?.status === 'ready' ? entry.data[key]?.value ?? null : null;
  }

  /** @type {Row[]} */
  const rows = [
    { label: t('compare.flag'), value: c => image(c.flag, t('common.flagAlt', { country: i18n.countryName(c) }), { className: 'compare-flag' }) },
    { label: t('field.capital'), value: c => c.capital[0] ?? '—' },
    { label: t('field.region'), value: c => i18n.regionName(c.region) },
    { label: t('field.population'), value: c => i18n.formatNumber(c.population), compare: c => c.population },
    {
      label: t('compare.youth'),
      value: c => statText(c, 'youthShare', v => t('compare.youthValue', { value: i18n.formatNumber(v.value, 1), year: v.year })),
      compare: c => statValue(c, 'youthShare')
    },
    {
      label: t('compare.life'),
      value: c => statText(c, 'lifeExpectancy', v => t('compare.lifeValue', { value: i18n.formatNumber(v.value, 1), year: v.year })),
      compare: c => statValue(c, 'lifeExpectancy')
    },
    {
      label: t('compare.localTime'),
      value: c => {
        if (!c.timezone) return '—';
        const time = el('span', localTime(c.timezone));
        time.dataset.tz = c.timezone;
        return time;
      }
    },
    { label: t('field.languages'), value: c => Object.entries(c.languages).map(([code, name]) => i18n.languageName(code, name)).join(', ') || '—' },
    { label: t('field.currencies'), value: c => Object.entries(c.currencies).map(([code, cur]) => i18n.currencyName(code, cur.name)).join(', ') || '—' },
    { label: t('compare.neighbours'), value: c => String(c.borders.length), compare: c => c.borders.length }
  ];

  /**
   * Loads indicators for countries not requested yet. When they arrive, the table is redrawn if
   * any of them is still selected – checked at arrival time, not at request time, so quickly
   * changing both selections can no longer leave a column on "loading".
   * @param {string[]} codes
   */
  function ensureStats(codes) {
    const missing = [...new Set(codes)].filter(code => !stats.has(code));
    if (!missing.length) return;
    missing.forEach(code => stats.set(code, { status: 'loading' }));
    indicators.getLatest(missing)
      .then(result => missing.forEach(code => stats.set(code, { status: 'ready', data: result[code] })))
      .catch(() => missing.forEach(code => stats.set(code, { status: 'error' })))
      .then(() => {
        if (selected().some(country => missing.includes(country.cca3))) render();
      });
  }

  /** @param {Row} row @param {Country[]} pair */
  function tableRow(row, pair) {
    const tr = el('tr');
    const th = el('th', row.label);
    th.scope = 'row';
    tr.append(th);
    const winner = row.compare ? higherSide(row.compare(pair[0]), row.compare(pair[1])) : null;
    pair.forEach((country, side) => {
      const td = el('td');
      td.append(row.value(country));
      if (winner === side) {
        td.classList.add('win');
        td.append(' ', el('span', t('compare.higher'), 'sr-only'));
      }
      tr.append(td);
    });
    return tr;
  }

  function render() {
    const pair = selected();
    pair.forEach((country, side) => { headers[side].textContent = i18n.countryName(country); });
    tbody.replaceChildren(...rows.map(row => tableRow(row, pair)));
    table.hidden = false;
    const url = new URL(location.href);
    url.searchParams.set('a', pair[0].cca3);
    url.searchParams.set('b', pair[1].cca3);
    history.replaceState(null, '', url);
    ensureStats(pair.map(country => country.cca3));
  }

  try {
    const countries = await repository.getAll();
    byCode = new Map(countries.map(country => [country.cca3, country]));
    const collator = new Intl.Collator(i18n.locale);
    const sorted = [...countries].sort((a, b) => collator.compare(i18n.countryName(a), i18n.countryName(b)));
    const params = new URLSearchParams(location.search);
    selects.forEach((select, side) => {
      select.append(...sorted.map(country => {
        const option = el('option', i18n.countryName(country));
        option.value = country.cca3;
        return option;
      }));
      const requested = params.get(side === 0 ? 'a' : 'b') ?? '';
      select.value = byCode.has(requested) ? requested : DEFAULT_PAIR[side];
      select.addEventListener('change', () => {
        // Countries whose indicators failed earlier are requested again on the next change
        for (const [code, entry] of stats) if (entry.status === 'error') stats.delete(code);
        render();
      });
    });
    statusEl.textContent = '';
    render();
    setInterval(() => {
      for (const node of tbody.querySelectorAll('[data-tz]')) node.textContent = localTime(/** @type {HTMLElement} */ (node).dataset.tz ?? '');
    }, CLOCK_INTERVAL_MS);
  } catch {
    statusEl.textContent = t('common.loadError');
    statusEl.classList.add('err');
  }
}
