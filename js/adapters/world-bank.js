import { fetchJson } from './http.js';

/** @typedef {import('../ports.js').IndicatorService} IndicatorService */
/** @typedef {import('../ports.js').IndicatorValue} IndicatorValue */
/** @typedef {import('./http.js').FetchLike} FetchLike */

const API = 'https://api.worldbank.org/v2/country';
const LIFE_EXPECTANCY = 'SP.DYN.LE00.IN';
const YOUTH_SHARE = 'SP.POP.0014.TO.ZS';

/**
 * @param {any[]} records World Bank API records
 * @param {string} code cca3
 * @returns {IndicatorValue|null}
 */
function latestValue(records, code) {
  const record = records.find(r => r.countryiso3code === code && r.value != null);
  return record ? { value: record.value, year: record.date } : null;
}

/**
 * World Bank API (keyless): latest non-empty value of each indicator (`mrnev=1`).
 * @param {{ fetchImpl?: FetchLike }} [options]
 * @returns {IndicatorService}
 */
export function createIndicatorService({ fetchImpl } = {}) {
  /** @param {string[]} codes @param {string} indicator */
  async function fetchIndicator(codes, indicator) {
    const url = `${API}/${codes.join(';')}/indicator/${indicator}?format=json&mrnev=1&per_page=100`;
    const [meta, records] = await fetchJson(url, { fetchImpl });
    // The API answers errors with HTTP 200 and a message object instead of data
    if (meta?.message) throw new Error(`World Bank: ${meta.message[0]?.value ?? 'invalid request'}`);
    return records ?? [];
  }

  return {
    async getLatest(codes) {
      const [life, youth] = await Promise.all([fetchIndicator(codes, LIFE_EXPECTANCY), fetchIndicator(codes, YOUTH_SHARE)]);
      return Object.fromEntries(codes.map(code =>
        [code, { lifeExpectancy: latestValue(life, code), youthShare: latestValue(youth, code) }]));
    }
  };
}
