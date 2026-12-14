import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterCountries, sortCountries } from '../../../site/assets/js/core/countries.js';

const germany = { cca3: 'DEU', name: { common: 'Germany', official: 'Federal Republic of Germany' }, region: 'Europe', population: 83 };
const ivoryCoast = { cca3: 'CIV', name: { common: 'Ivory Coast', official: "Republic of Côte d'Ivoire" }, region: 'Africa', population: 31 };
const turkey = { cca3: 'TUR', name: { common: 'Türkiye', official: 'Republic of Türkiye' }, region: 'Asia', population: 85 };
const aland = { cca3: 'ALA', name: { common: 'Åland Islands', official: 'Åland Islands' }, region: 'Europe', population: null };
const all = [germany, ivoryCoast, turkey, aland];
const turkishNames = { DEU: 'Almanya', CIV: 'Côte d’Ivoire', TUR: 'Türkiye', ALA: 'Åland Adaları' };
const nameOf = country => turkishNames[country.cca3];

test('filterCountries: matches the localized name', () => {
  assert.deepEqual(filterCountries(all, { query: 'alman' }, nameOf), [germany]);
});

test('filterCountries: matches the English common and official names', () => {
  assert.deepEqual(filterCountries(all, { query: 'germany' }, nameOf), [germany]);
  assert.deepEqual(filterCountries(all, { query: 'federal republic' }, nameOf), [germany]);
});

test('filterCountries: ignores case, diacritics and Turkish letters', () => {
  assert.deepEqual(filterCountries(all, { query: 'cote' }, nameOf), [ivoryCoast]);
  assert.deepEqual(filterCountries(all, { query: 'TURKIYE' }, nameOf), [turkey]);
  assert.deepEqual(filterCountries(all, { query: 'aland' }, nameOf), [aland]);
});

test('filterCountries: region filter; a blank query keeps everything', () => {
  assert.deepEqual(filterCountries(all, { query: '', region: 'Europe' }, nameOf), [germany, aland]);
  assert.deepEqual(filterCountries(all, { query: '  ' }, nameOf), all);
});

test('sortCountries: by localized name with the locale collation', () => {
  assert.deepEqual(sortCountries(all, 'name', nameOf, 'tr').map(c => c.cca3), ['ALA', 'DEU', 'CIV', 'TUR']);
});

test('sortCountries: by population, unknown population always last', () => {
  assert.deepEqual(sortCountries(all, 'popDesc', nameOf, 'tr').map(c => c.cca3), ['TUR', 'DEU', 'CIV', 'ALA']);
  assert.deepEqual(sortCountries(all, 'popAsc', nameOf, 'tr').map(c => c.cca3), ['CIV', 'DEU', 'TUR', 'ALA']);
});

test('sortCountries: does not mutate the input', () => {
  const input = [...all];
  sortCountries(input, 'popDesc', nameOf, 'tr');
  assert.deepEqual(input, all);
});
