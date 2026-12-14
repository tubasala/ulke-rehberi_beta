// Shared domain types (JSDoc only; this module exports nothing at runtime).

/**
 * One record of data.json (REST Countries v3.1 snapshot, see docs/adr/0004).
 * @typedef {object} Country
 * @property {{ common: string, official: string }} name English names
 * @property {string} cca2 ISO 3166-1 alpha-2 code
 * @property {string} cca3 ISO 3166-1 alpha-3 code
 * @property {string[]} capital Capital cities; empty for some territories
 * @property {'Africa'|'Americas'|'Antarctic'|'Asia'|'Europe'|'Oceania'} region
 * @property {number|null} population Null when unknown
 * @property {Record<string, string>} languages ISO 639-3 code → English name
 * @property {Record<string, { name: string, symbol?: string }>} currencies ISO 4217 code → details
 * @property {string[]} borders cca3 codes of land neighbours
 * @property {string} flag Flag image URL (flagcdn.com)
 * @property {boolean} independent
 * @property {string|null} timezone IANA time zone of the capital
 * @property {string[]} visit Names of places worth visiting (two, or none)
 */

export {};
