/**
 * @typedef {'clear'|'mainlyClear'|'partlyCloudy'|'overcast'|'fog'|'drizzle'|'rain'|'snow'|'showers'|'thunderstorm'|'unknown'} WeatherCondition
 */

/** @type {Record<number, WeatherCondition>} WMO weather interpretation codes used by Open-Meteo */
const CONDITIONS = {
  0: 'clear', 1: 'mainlyClear', 2: 'partlyCloudy', 3: 'overcast',
  45: 'fog', 48: 'fog',
  51: 'drizzle', 53: 'drizzle', 55: 'drizzle', 56: 'drizzle', 57: 'drizzle',
  61: 'rain', 63: 'rain', 65: 'rain', 66: 'rain', 67: 'rain',
  71: 'snow', 73: 'snow', 75: 'snow', 77: 'snow',
  80: 'showers', 81: 'showers', 82: 'showers', 85: 'showers', 86: 'showers',
  95: 'thunderstorm', 96: 'thunderstorm', 99: 'thunderstorm'
};

/**
 * @param {number|undefined} code WMO weather code
 * @returns {WeatherCondition}
 */
export const weatherCondition = code => (code != null && CONDITIONS[code]) || 'unknown';
