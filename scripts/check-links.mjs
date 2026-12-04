// Regression gate for the contact channels in the built page.
// Run `ng build` first, then: node scripts/check-links.mjs
// (or npm run check:links). Fails if any channel link is missing,
// duplicated beyond intent, or the visible fallbacks disappear.
import { readFileSync } from 'node:fs';

const html = readFileSync('dist/codening/browser/index.html', 'utf8');

const expectations = [
  [
    'inquiry mailto anchors',
    /href="mailto:codening\.life@gmail\.com\?subject=Codening%20project%20inquiry"/g,
    3,
  ],
  ['WhatsApp prefilled link', /href="https:\/\/wa\.me\/971585388694\?text=/g, 1],
  ['LinkedIn link', /href="https:\/\/www\.linkedin\.com\/in\/nikolakrstic94"/g, 1],
  ['visible WhatsApp number', /\+971 58 538 8694</g, 1],
  ['visible email fallback', />codening\.life@gmail\.com</g, 1],
];

let failed = 0;
for (const [name, pattern, count] of expectations) {
  const found = html.match(pattern)?.length ?? 0;
  const ok = found === count;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${found}/${count}`);
}
if (failed) {
  console.error(`${failed} link expectation(s) failed`);
  process.exit(1);
}
console.log('ALL LINKS PASS');
