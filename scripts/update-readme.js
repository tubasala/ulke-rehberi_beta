// Regenerates the requirements table in README.md between its markers: `npm run readme`.
import { readFileSync, writeFileSync } from 'node:fs';
import { renderRequirementsTable, START_MARKER, END_MARKER } from './requirements-map.js';

const root = new URL('../', import.meta.url);
const readmeUrl = new URL('README.md', root);
const readme = readFileSync(readmeUrl, 'utf8');
const start = readme.indexOf(START_MARKER);
const end = readme.indexOf(END_MARKER);
if (start < 0 || end < start) throw new Error('README.md has no requirements markers');

const updated = `${readme.slice(0, start + START_MARKER.length)}\n${renderRequirementsTable(root)}\n${readme.slice(end)}`;
writeFileSync(readmeUrl, updated);
console.log('README.md requirements table updated');
