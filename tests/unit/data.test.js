import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const countries = JSON.parse(await readFile(new URL('../../site/assets/data/countries.json', import.meta.url), 'utf8'));
const REGIONS = ['Africa', 'Americas', 'Antarctic', 'Asia', 'Europe', 'Oceania'];
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);

test('countries.json: a non-empty array of countries with unique codes', () => {
  assert.ok(Array.isArray(countries) && countries.length > 200);
  assert.equal(new Set(countries.map(c => c.cca3)).size, countries.length);
  assert.equal(new Set(countries.map(c => c.cca2)).size, countries.length);
});

test('countries.json: every record has the fields the code relies on', () => {
  for (const c of countries) {
    const where = c.cca3;
    assert.match(c.cca2, /^[A-Z]{2}$/, where);
    assert.match(c.cca3, /^[A-Z]{3}$/, where);
    assert.equal(typeof c.name?.common, 'string', where);
    assert.equal(typeof c.name?.official, 'string', where);
    assert.ok(REGIONS.includes(c.region), `${where}: region ${c.region}`);
    assert.ok(c.population === null || Number.isInteger(c.population), `${where}: population`);
    assert.ok(Array.isArray(c.capital), `${where}: capital`);
    assert.ok(isObject(c.languages), `${where}: languages`);
    assert.ok(isObject(c.currencies), `${where}: currencies`);
    assert.ok(Array.isArray(c.borders), `${where}: borders`);
    assert.equal(typeof c.independent, 'boolean', where);
    assert.ok(c.timezone === null || typeof c.timezone === 'string', `${where}: timezone`);
    assert.ok(Array.isArray(c.visit), `${where}: visit`);
    assert.match(c.flag, /^https:\/\/flagcdn\.com\//, where);
  }
});

test('countries.json: borders reference existing countries', () => {
  const codes = new Set(countries.map(c => c.cca3));
  for (const c of countries) {
    for (const border of c.borders) assert.ok(codes.has(border), `${c.cca3} → ${border}`);
  }
});

test('countries.json: every independent country has two places to visit', () => {
  for (const c of countries.filter(x => x.independent)) assert.equal(c.visit.length, 2, c.cca3);
});
