import { fetchJson } from './http.js';

/** @typedef {import('../ports.js').CountryRepository} CountryRepository */
/** @typedef {import('./http.js').FetchLike} FetchLike */

/**
 * Country data from the local assets/data/countries.json snapshot (docs/adr/0004). The file is requested once
 * per page; a failed request is not cached, so a retry can succeed.
 * @param {{ url?: string, fetchImpl?: FetchLike }} [options]
 * @returns {CountryRepository}
 */
export function createCountryRepository({ url = 'assets/data/countries.json', fetchImpl } = {}) {
  /** @type {Promise<any>|null} */
  let pending = null;
  return {
    getAll() {
      pending ??= fetchJson(url, { fetchImpl }).catch(error => { pending = null; throw error; });
      return pending;
    }
  };
}
