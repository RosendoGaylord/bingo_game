/**
 * Verifies that the production Electron renderer output (out/renderer-prod/)
 * has valid relative ./assets/ references, zero missing JS/CSS/font/image files,
 * and zero development mock IPC (mockApi) code.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const prodDir = path.join(rootDir, 'out', 'renderer-prod');
const indexHtmlPath = path.join(prodDir, 'index.html');

assert.ok(fs.existsSync(indexHtmlPath), `Missing production renderer HTML: ${indexHtmlPath}`);
const html = fs.readFileSync(indexHtmlPath, 'utf8');

// 1. Verify all <script src="..."> and <link href="..."> use relative ./ paths and resolve on disk
const refs = [];
for (const m of html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)="([^"]+)"/g)) {
  refs.push(m[1]);
}
assert.ok(refs.length >= 20, `Expected >= 20 asset references in index.html, got ${refs.length}`);

let jsCount = 0;
let cssCount = 0;
for (const ref of refs) {
  assert.ok(!ref.startsWith('/'), `Absolute asset path "${ref}" will fail under Electron file://`);
  const resolved = path.resolve(prodDir, ref);
  assert.ok(fs.existsSync(resolved), `Referenced asset missing on disk: ${ref} -> ${resolved}`);
  if (ref.endsWith('.js')) jsCount += 1;
  if (ref.endsWith('.css')) cssCount += 1;
}
assert.ok(jsCount >= 1, 'Expected at least 1 JS bundle referenced in index.html');
assert.ok(cssCount >= 15, `Expected >= 15 CSS files referenced in index.html, got ${cssCount}`);

// 2. Verify fonts and images were copied
const fontsDir = path.join(prodDir, 'assets', 'fonts');
const imgDir = path.join(prodDir, 'assets', 'img');
assert.ok(fs.existsSync(fontsDir) && fs.readdirSync(fontsDir).length >= 6, 'Expected fonts in out/renderer-prod/assets/fonts');
assert.ok(fs.existsSync(imgDir) && fs.readdirSync(imgDir).length >= 3, 'Expected images in out/renderer-prod/assets/img');

// 3. Verify dev mockApi is NOT bundled into production JS
const assetsDir = path.join(prodDir, 'assets');
for (const file of fs.readdirSync(assetsDir)) {
  if (!file.endsWith('.js')) continue;
  const content = fs.readFileSync(path.join(assetsDir, file), 'utf8');
  assert.ok(!content.includes('OFFLINE MOCK IPC'), `Dev mock banner leaked into ${file}`);
  assert.ok(!content.includes('installMockApi'), `installMockApi leaked into ${file}`);
}

console.log(`PASS: Packaged renderer assets verified (${jsCount} JS, ${cssCount} CSS, fonts & images present, 0 mockApi leaks)`);
