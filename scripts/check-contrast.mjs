// WCAG contrast checker for the theme token files.
// Run from the repo root: node scripts/check-contrast.mjs
import { readFileSync, readdirSync } from 'node:fs';

const files = readdirSync('src/styles/themes').filter(
  (f) => f.startsWith('_') && f.endsWith('.scss'),
);
const parse = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const lum = (hex) => {
  const [r, g, b] = parse(hex).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

let failures = 0;
for (const file of files) {
  const css = readFileSync(`src/styles/themes/${file}`, 'utf8');
  const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
  const theme = file.replace('_', '').replace('.scss', '');
  const pairs = [
    ['text/bg', token('text'), token('bg')],
    ['on-accent/accent', token('on-accent'), token('accent')],
    ['muted/bg', token('text-muted'), token('bg')],
    ['accent/bg', token('accent'), token('bg')],
    ['text/surface', token('text'), token('surface')],
    ['on-green/green', token('on-brand-green'), token('brand-green')],
    ['green-text/bg', token('brand-green-text'), token('bg')],
  ];
  for (const [name, fg, bg] of pairs) {
    const r = ratio(fg, bg);
    const ok = r >= 4.5;
    if (!ok) failures++;
    console.log(
      `${theme.padEnd(14)} ${name.padEnd(18)} ${fg} on ${bg} = ${r.toFixed(2)}:1 ${ok ? 'PASS' : 'FAIL'}`,
    );
  }
}
console.log(failures === 0 ? 'ALL PASS' : `${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
