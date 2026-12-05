// Regression gate for the contact channels in the built page.
// Run `ng build` first, then: node scripts/check-links.mjs
// (or npm run check:links). Fails if any channel link is missing,
// duplicated beyond intent, or the visible fallbacks disappear.
import { readFileSync, statSync } from 'node:fs';

const html = readFileSync('dist/codening/browser/index.html', 'utf8');

const expectations = [
  [
    'inquiry mailto anchor',
    /href="mailto:codening\.life@gmail\.com\?subject=Codening%20project%20inquiry"/g,
    1,
  ],
  ['WhatsApp prefilled link', /href="https:\/\/wa\.me\/971585388694\?text=/g, 1],
  ['LinkedIn link', /href="https:\/\/www\.linkedin\.com\/in\/nikolakrstic94"/g, 1],
  ['visible WhatsApp number', /\+971 58 538 8694</g, 1],
  ['visible email fallback', />codening\.life@gmail\.com</g, 1],
  [
    'Open Graph image meta',
    /property="og:image"\s+content="https:\/\/codening\.com\/assets\/og-image\.png"/g,
    1,
  ],
  [
    'Twitter image meta',
    /name="twitter:image"\s+content="https:\/\/codening\.com\/assets\/og-image\.png"/g,
    1,
  ],
  ['no render-blocking stylesheet links', /<link\s+rel="stylesheet"/g, 0],
];

let failed = 0;
for (const [name, pattern, count] of expectations) {
  const found = html.match(pattern)?.length ?? 0;
  const ok = found === count;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${found}/${count}`);
}

const ogBytes = statSync('dist/codening/browser/assets/og-image.png').size;
const ogOk = ogBytes > 0 && ogBytes <= 300 * 1024;
if (!ogOk) failed++;
console.log(`${ogOk ? 'PASS' : 'FAIL'}  og-image.png size: ${(ogBytes / 1024).toFixed(1)} KB (max 300 KB)`);

if (failed) {
  console.error(`${failed} link expectation(s) failed`);
  process.exit(1);
}
console.log('ALL LINKS PASS');
