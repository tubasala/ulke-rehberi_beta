// Ports: what the UI needs from the outside world. Implementations live in js/adapters/;
// tests pass fakes with the same shape. JSDoc only; nothing is exported at runtime.

/** @typedef {import('./core/types.js').Country} Country */

/**
 * @typedef {object} CountryRepository
 * @property {() => Promise<Country[]>} getAll All countries of the local snapshot
 */

/**
 * @typedef {object} CurrentWeather
 * @property {number} temperature Degrees Celsius
 * @property {number} code WMO weather code
 */

/**
 * @typedef {object} WeatherService
 * @property {(city: string, countryCode: string) => Promise<CurrentWeather|null>} getCurrent
 *   Current weather in a city; null when the city cannot be located
 */

/**
 * @typedef {object} IndicatorValue
 * @property {number} value
 * @property {string} year
 */

/**
 * @typedef {object} CountryIndicators
 * @property {IndicatorValue|null} lifeExpectancy Years at birth
 * @property {IndicatorValue|null} youthShare Population aged 0-14, % of total
 */

/**
 * @typedef {object} IndicatorService
 * @property {(codes: string[]) => Promise<Record<string, CountryIndicators>>} getLatest
 *   Latest available values per cca3 code
 */

/**
 * @typedef {object} PlaceSummary
 * @property {string} extract Plain-text summary
 * @property {string} image Thumbnail URL, or empty
 * @property {string} url Article URL, or empty
 */

/**
 * @typedef {object} PlaceInfoService
 * @property {(name: string, locale: string) => Promise<PlaceSummary|null>} getSummary
 */

/**
 * @typedef {object} Photo
 * @property {string} src Image URL
 * @property {string} alt Caption or file name
 * @property {string} sourceUrl File description page with author and licence
 */

/**
 * @typedef {object} PhotoService
 * @property {(articles: string[], limit: number) => Promise<Photo[]>} getPhotos
 */

/**
 * @typedef {object} KeyValueStore
 * @property {(key: string) => string|null} get
 * @property {(key: string, value: string) => void} set
 * @property {(key: string) => void} remove
 */

export {};
