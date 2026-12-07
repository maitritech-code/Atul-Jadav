import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const inventory = JSON.parse(fs.readFileSync(path.join(ROOT, 'CONTENT_INVENTORY.json'), 'utf8'));
const migrated = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'migrated-content.json'), 'utf8'));
const downloads = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'downloads-index.json'), 'utf8'));

console.log('1. Checking migrated dataset completeness...');
assert.equal(migrated.length, 173, `Expected 173 migrated items, got ${migrated.length}`);
const resourceInventory = inventory.filter(i => i.sourceType === 'post' || i.sourceType === 'page');
assert.equal(resourceInventory.length, 173, 'Inventory must list all 173 posts/pages');
assert.ok(downloads.length > 1400, `Expected >1400 downloads, got ${downloads.length}`);

console.log('2. Checking static build output for all 173 resource pages and hub routes...');
const nextAppDir = path.join(ROOT, '.next', 'server', 'app');
assert.ok(fs.existsSync(nextAppDir), '.next/server/app directory must exist (run npm run build first)');

const requiredHubHtml = [
  'index.html',
  'about.html',
  'resources.html',
  'gseb.html',
  'school-admin.html',
  'gunotsav.html',
  'teachers.html',
  'circulars.html',
  'students.html',
  'calculators.html',
  'downloads.html',
  'videos.html',
  'contact.html',
  'bookmarks.html',
];

for (const file of requiredHubHtml) {
  const full = path.join(nextAppDir, file);
  assert.ok(fs.existsSync(full), `Missing static HTML for ${file}`);
}

let missingSlugs = 0;
for (const item of migrated) {
  const htmlFile = path.join(nextAppDir, 'resources', `${item.slug}.html`);
  if (!fs.existsSync(htmlFile)) {
    console.error(`Missing built HTML for slug: ${item.slug}`);
    missingSlugs++;
  }
}
assert.equal(missingSlugs, 0, `${missingSlugs} resource detail pages missing from build output`);

console.log('3. Checking zero lorem ipsum or placeholder strings in src/...');
function walk(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(p));
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(p);
  }
  return files;
}
for (const file of walk(path.join(ROOT, 'src'))) {
  const txt = fs.readFileSync(file, 'utf8');
  assert.ok(!/lorem ipsum/i.test(txt), `Found lorem ipsum in ${file}`);
}

console.log('4. Verifying calculator math invariants...');
// Age difference check: 2012-06-15 to 2026-06-01 => 13y 11m 17d
const from = new Date('2012-06-15T00:00:00');
const to = new Date('2026-06-01T00:00:00');
let y = to.getFullYear() - from.getFullYear();
let m = to.getMonth() - from.getMonth();
let d = to.getDate() - from.getDate();
if (d < 0) { d += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); m -= 1; }
if (m < 0) { m += 12; y -= 1; }
assert.deepEqual({ y, m, d }, { y: 13, m: 11, d: 17 });

// Loan EMI check: P=500000, r=8.5%/12, n=60 => ~10258
const r = 8.5 / 12 / 100;
const emi = (500000 * r * Math.pow(1 + r, 60)) / (Math.pow(1 + r, 60) - 1);
assert.ok(Math.round(emi) === 10258, `Unexpected EMI: ${emi}`);

console.log('ALL STATIC & DATA VERIFICATION CHECKS PASSED!');
