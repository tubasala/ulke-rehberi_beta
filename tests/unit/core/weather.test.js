import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weatherCondition } from '../../../site/assets/js/core/weather.js';

// Every code Open-Meteo documents for weather_code (WMO 4677 subset)
const WMO_CODES = [0, 1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 99];

test('weatherCondition: every documented code maps to a known condition', () => {
  const known = new Set(['clear', 'mainlyClear', 'partlyCloudy', 'overcast', 'fog', 'drizzle', 'rain', 'snow', 'showers', 'thunderstorm']);
  for (const code of WMO_CODES) assert.ok(known.has(weatherCondition(code)), `code ${code}`);
});

test('weatherCondition: representative codes', () => {
  assert.equal(weatherCondition(0), 'clear');
  assert.equal(weatherCondition(48), 'fog');
  assert.equal(weatherCondition(57), 'drizzle');
  assert.equal(weatherCondition(66), 'rain');
  assert.equal(weatherCondition(77), 'snow');
  assert.equal(weatherCondition(86), 'showers');
  assert.equal(weatherCondition(99), 'thunderstorm');
});

test('weatherCondition: unknown code gives "unknown"', () => {
  assert.equal(weatherCondition(42), 'unknown');
  assert.equal(weatherCondition(undefined), 'unknown');
});
