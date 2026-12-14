// The README's requirement table (brief: "gereksinimlerin hangi dosyada karşılandığı ... 120. satır")
// must point at the lines that really contain each feature.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { REQUIREMENTS, locate, renderRequirementsTable, START_MARKER, END_MARKER } from '../../scripts/requirements-map.js';

const root = new URL('../../', import.meta.url);

test('requirements map: every location is found in the code', () => {
  for (const { requirement, where } of REQUIREMENTS) {
    for (const location of where) assert.doesNotThrow(() => locate(root, location), requirement);
  }
});

test('README: the requirements table is up to date (run `npm run readme` after edits)', async () => {
  const readme = await readFile(new URL('README.md', root), 'utf8');
  const start = readme.indexOf(START_MARKER);
  const end = readme.indexOf(END_MARKER);
  assert.ok(start >= 0 && end > start, 'README.md needs the requirements markers');
  assert.equal(readme.slice(start + START_MARKER.length, end).trim(), renderRequirementsTable(root));
});

test('README: starts with the live site and the repository link, as the brief asks', async () => {
  const readme = await readFile(new URL('README.md', root), 'utf8');
  const top = readme.split('\n').slice(0, 8).join('\n');
  assert.match(top, /https:\/\/tubasala\.github\.io\/ulke-rehberi_beta\//);
  assert.match(top, /https:\/\/github\.com\/tubasala\/ulke-rehberi_beta/);
});
