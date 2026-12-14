import { fetchJson } from './http.js';

/** @typedef {import('../ports.js').WeatherService} WeatherService */
/** @typedef {import('./http.js').FetchLike} FetchLike */

const GEOCODING = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST = 'https://api.open-meteo.com/v1/forecast';

/**
 * Open-Meteo (keyless): geocodes the city within its country, then reads current conditions.
 * @param {{ fetchImpl?: FetchLike }} [options]
 * @returns {WeatherService}
 */
export function createWeatherService({ fetchImpl } = {}) {
  return {
    async getCurrent(city, countryCode) {
      // The geocoding API reads `countryCode`; an unknown parameter such as `country_code` is silently ignored
      const geoParams = new URLSearchParams({ name: city, countryCode, count: '1' });
      const place = (await fetchJson(`${GEOCODING}?${geoParams}`, { fetchImpl })).results?.[0];
      if (!place) return null;
      const params = new URLSearchParams({
        latitude: String(place.latitude), longitude: String(place.longitude), current: 'temperature_2m,weather_code'
      });
      const { current } = await fetchJson(`${FORECAST}?${params}`, { fetchImpl });
      return { temperature: current.temperature_2m, code: current.weather_code };
    }
  };
}
