import { test } from 'node:test';
import assert from 'node:assert/strict';
import { foldText } from '../../../site/assets/js/core/text.js';

test('foldText: removes diacritics and unifies apostrophes', () => {
  assert.equal(foldText('Côte d’Ivoire'), "cote d'ivoire");
  assert.equal(foldText('Curaçao'), 'curacao');
  assert.equal(foldText('São Tomé'), 'sao tome');
});

test('foldText: folds Turkish letters, including dotted and dotless i', () => {
  assert.equal(foldText('Türkiye'), 'turkiye');
  assert.equal(foldText('İSVİÇRE'), 'isvicre');
  assert.equal(foldText('Işık ağ şöç'), 'isik ag soc');
});

test('foldText: letters without a Unicode decomposition', () => {
  assert.equal(foldText('Øresund Ærø Straße Łódź'), 'oresund aero strasse lodz');
});

test('foldText: trims and collapses whitespace', () => {
  assert.equal(foldText('  Yeni   Zelanda '), 'yeni zelanda');
});
