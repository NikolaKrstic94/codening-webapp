// Inlines the built global stylesheet (both themes + self-hosted @font-face
// declarations) directly into dist/codening/browser/index.html so first paint
// has zero render-blocking CSS requests and no light-theme FOUC.
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const distDir = 'dist/codening/browser';
const indexPath = join(distDir, 'index.html');
const html = readFileSync(indexPath, 'utf8');

const match = html.match(/<link\s+rel="stylesheet"\s+href="(styles-[^"]+\.css)"\s*\/?>/);
if (!match) {
  console.error('Could not find built styles-*.css link in dist/codening/browser/index.html');
  process.exit(1);
}

const cssFile = match[1];
const cssPath = join(distDir, cssFile);
const css = readFileSync(cssPath, 'utf8').trim();
const updated = html.replace(match[0], () => `<style>${css}</style>`);

writeFileSync(indexPath, updated);
unlinkSync(cssPath);
console.log(`Inlined ${cssFile} (${(Buffer.byteLength(css) / 1024).toFixed(1)} KB) into index.html`);
