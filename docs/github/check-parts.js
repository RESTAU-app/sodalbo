#!/usr/bin/env node
// Checks that the five published parts add up to the whole project.
// Run from the repository root after every part is merged:   node docs/github/check-parts.js
// It compares each file with docs/github/parts-manifest.json. Line endings are ignored, so a
// Windows checkout and a Linux checkout give the same answer. Nothing is changed.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.resolve(__dirname, '..', '..');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'parts-manifest.json'), 'utf8'));
const BINARY = new Set(manifest.binaryExtensions);

function hashOf(file) {
  let data = fs.readFileSync(file);
  if (!BINARY.has(path.extname(file).toLowerCase())) {
    data = Buffer.from(data.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
  }
  return crypto.createHash('sha256').update(data).digest('hex');
}

const missing = {};
const changed = [];
let ok = 0;
for (const entry of manifest.files) {
  const full = path.join(root, entry.path);
  if (!fs.existsSync(full)) {
    (missing[entry.part] = missing[entry.part] || []).push(entry.path);
    continue;
  }
  if (entry.sha256 && hashOf(full) !== entry.sha256) changed.push(entry.path);
  else ok += 1;
}

console.log(`${ok} of ${manifest.files.length} files present and unchanged.`);
for (const part of Object.keys(missing).sort()) {
  console.log(`\nPart ${part} (${manifest.parts[part]}) is missing ${missing[part].length} file(s):`);
  missing[part].slice(0, 20).forEach((f) => console.log('  - ' + f));
  if (missing[part].length > 20) console.log(`  … and ${missing[part].length - 20} more`);
}
if (changed.length) {
  console.log(`\nChanged since the parts were made (fine if the change was on purpose):`);
  changed.forEach((f) => console.log('  ~ ' + f));
}
if (!Object.keys(missing).length) console.log('\nAll five parts are in: the project is whole.');
process.exitCode = Object.keys(missing).length ? 1 : 0;
