// Builds the Google Classroom submission: dist/AdSoyad_OgrenciNo.zip with every committed file
// (site, README, docs, tests) and nothing else: no node_modules, test results or uncommitted
// changes. Usage: npm run package -- AdSoyad OgrenciNo
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const [name, studentNumber] = process.argv.slice(2);
// The brief's format: name and surname without spaces, underscore, student number
if (!name || !/^[\p{L}]+$/u.test(name) || !studentNumber || !/^\d+$/.test(studentNumber)) {
  console.error('Usage: npm run package -- AdSoyad OgrenciNo   (e.g. npm run package -- TubaSala 2021123456)');
  process.exit(1);
}

const dirty = execFileSync('git', ['status', '--porcelain', '--untracked-files=no'], { encoding: 'utf8' }).trim();
if (dirty) {
  console.error('Commit your changes first: the zip is built from the last commit.\n' + dirty);
  process.exit(1);
}

mkdirSync('dist', { recursive: true });
const zip = `dist/${name}_${studentNumber}.zip`;
execFileSync('git', ['archive', '--format=zip', `--output=${zip}`, 'HEAD']);

const listing = execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' }).split('\n');
for (const required of ['index.html', 'README.md', 'css/style.css', 'data.json']) {
  if (!listing.includes(required)) throw new Error(`${required} is missing from ${zip}`);
}
console.log(`Created ${zip} (${listing.filter(Boolean).length} files). Upload it to Google Classroom.`);
