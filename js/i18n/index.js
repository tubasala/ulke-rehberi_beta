import tr from './tr.js';
import en from './en.js';

/** @typedef {import('../core/types.js').Country} Country */
/** @typedef {'tr'|'en'} Locale */
/** @typedef {Record<string, string|number>} MessageParams */

/** @type {readonly Locale[]} */
export const LOCALES = ['tr', 'en'];
/** @type {Locale} */
export const DEFAULT_LOCALE = 'tr';
/** @type {Record<Locale, Record<string, string>>} */
export const CATALOGS = { tr, en };

/**
 * First supported locale among the requested one (?lang=) and the saved preference.
 * @param {string|null|undefined} requested
 * @param {string|null|undefined} saved
 * @returns {Locale}
 */
export function resolveLocale(requested, saved) {
  const match = [requested, saved].find(candidate => LOCALES.includes(/** @type {Locale} */ (candidate)));
  return /** @type {Locale} */ (match ?? DEFAULT_LOCALE);
}

/**
 * Translator and locale-aware formatters for one locale.
 * @param {Locale} locale
 */
export function createI18n(locale) {
  const messages = CATALOGS[locale];
  const regions = new Intl.DisplayNames([locale], { type: 'region', fallback: 'none' });
  const languages = new Intl.DisplayNames([locale], { type: 'language', fallback: 'none' });
  const currencies = new Intl.DisplayNames([locale], { type: 'currency', fallback: 'none' });
  const dateFormat = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  // ICU names unknown codes "Unknown Region" even with fallback: 'none'; treat that as missing
  const UNKNOWN_REGION = regions.of('ZZ');

  /**
   * Message for `key` with `{name}` placeholders replaced. An unknown key is returned as is, so
   * a gap is visible instead of blank.
   * @param {string} key
   * @param {MessageParams} [params]
   */
  function t(key, params = {}) {
    const template = messages[key] ?? key;
    return template.replace(/\{(\w+)\}/g, (placeholder, name) => (name in params ? String(params[name]) : placeholder));
  }

  /**
   * @param {Intl.DisplayNames} names
   * @param {string} code
   * @param {string} fallback
   */
  function displayName(names, code, fallback) {
    try { return names.of(code) ?? fallback; } catch { return fallback; }
  }

  /**
   * @param {string} code ISO 3166-1 alpha-2
   * @param {string} fallback
   */
  function regionDisplayName(code, fallback) {
    const name = displayName(regions, code, fallback);
    return name === UNKNOWN_REGION ? fallback : name;
  }

  return {
    locale,
    t,
    /** @param {Country} country */
    countryName: country => regionDisplayName(country.cca2, country.name.common),
    /** @param {string} code ISO 3166-1 alpha-2 */
    countryNameFromCode: code => regionDisplayName(code, code),
    /** @param {string} code ISO 639 code @param {string} fallback */
    languageName: (code, fallback) => displayName(languages, code, fallback),
    /** @param {string} code ISO 4217 code @param {string} fallback */
    currencyName: (code, fallback) => displayName(currencies, code, fallback),
    /** @param {string} region */
    regionName: region => t(`region.${region}`),
    /** @param {number|null|undefined} value @param {number} [digits] */
    formatNumber: (value, digits = 0) =>
      value == null ? t('common.unknown') : value.toLocaleString(locale, { maximumFractionDigits: digits }),
    /** @param {Date} date */
    formatDate: date => dateFormat.format(date)
  };
}

/** @typedef {ReturnType<typeof createI18n>} I18n */
