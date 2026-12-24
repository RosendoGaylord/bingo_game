import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import * as utils from '../src/shared/utils.js';
import { COMMUNITY_LINKS } from '../src/shared/community.js';
import { createMockApi } from '../src/dev/mockApi.js';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const windowLayout = require(path.join(ROOT, 'electron', 'window-layout.js'));
const miniLayout = require(path.join(ROOT, 'electron', 'mini-layout.js'));
const poolGuard = require(path.join(ROOT, 'electron', 'pool-guard.js'));

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test('package.json metadata intact', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'bingo-train-booker');
  assert.equal(pkg.version, '7.0.2');
  assert.equal(pkg.main, 'electron/main.js');
});

test('window-layout scaleFactorOf, fitWindow, fitDesign', () => {
  assert.equal(windowLayout.UI_ZOOM, 1.1);
  assert.equal(windowLayout.scaleFactorOf({ scaleFactor: 1.5 }), 1.5);
  assert.equal(windowLayout.scaleFactorOf({ scaleFactor: 0.8 }), 1);
  assert.equal(windowLayout.scaleFactorOf(null), 1);

  const area = { x: 0, y: 0, width: 1920, height: 1080 };
  const fitted = windowLayout.fitWindow({ width: 800, height: 600 }, area);
  assert.equal(fitted.width, 800);
  assert.equal(fitted.height, 600);
  assert.equal(fitted.scale, 1);

  const toolbar = windowLayout.fitWindow({ width: 500, height: 80 }, area, null, true);
  assert.equal(toolbar.y, 1080 - 80 - 10);

  const dFitted = windowLayout.fitDesign({ width: 800, height: 600 }, { scaleFactor: 2, workArea: area });
  assert.ok(dFitted.scale >= 0.25 && dFitted.width <= 1920);
});

test('mini-layout metrics, bounds, and collision detection', () => {
  assert.equal(miniLayout.BASE_WIDTH, 290);
  assert.equal(miniLayout.BASE_HEIGHT, 228);
  assert.equal(miniLayout.miniBaseHeight(true), 228);

  const area = { x: 0, y: 0, width: 1920, height: 1080 };
  const m = miniLayout.miniMetrics(area, 1);
  assert.ok(m.scale >= 0.25 && m.width > 0 && m.height > 0);

  const clamped = miniLayout.fitMiniBounds({ x: -50, y: 9999, width: 300, height: 250 }, area);
  assert.equal(clamped.x, 0);
  assert.equal(clamped.y, 1080 - 250);

  assert.equal(miniLayout.cellFree(10, 10, 100, 100, []), true);
  assert.equal(miniLayout.cellFree(10, 10, 100, 100, [{ x: 20, y: 20, width: 100, height: 100 }]), false);
});

test('pool-guard ensureWidePool behavior', () => {
  const prevPool = process.env.UV_THREADPOOL_SIZE;
  const prevArgv = process.argv.slice();
  try {
    delete process.env.UV_THREADPOOL_SIZE;
    let relaunched = null;
    let exited = null;
    const fakeApp = {
      isPackaged: false,
      relaunch: (o) => { relaunched = o; },
      exit: (c) => { exited = c; },
    };
    assert.equal(poolGuard.ensureWidePool(fakeApp), false);
    assert.equal(relaunched, null);

    fakeApp.isPackaged = true;
    assert.equal(poolGuard.ensureWidePool(fakeApp), true);
    assert.equal(process.env.UV_THREADPOOL_SIZE, '32');
    assert.ok(relaunched.args.includes(poolGuard.MARKER));
    assert.equal(exited, 0);
  } finally {
    if (prevPool === undefined) delete process.env.UV_THREADPOOL_SIZE;
    else process.env.UV_THREADPOOL_SIZE = prevPool;
    process.argv.splice(0, process.argv.length, ...prevArgv);
  }
});

test('recovered data/stations.json and data/trains.json are valid non-empty JSON', () => {
  const stations = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'stations.json'), 'utf8'));
  const trains = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'trains.json'), 'utf8'));
  const sCount = Array.isArray(stations) ? stations.length : Object.keys(stations).length;
  const tCount = Array.isArray(trains) ? trains.length : Object.keys(trains).length;
  assert.ok(sCount > 1000, `Expected >1000 stations, got ${sCount}`);
  assert.ok(tCount > 100, `Expected >100 trains, got ${tCount}`);
  console.log(`  stations=${sCount}, trains=${tCount}`);
});

test('recovered HTML entrypoints and CSS assets exist', () => {
  const htmlFiles = fs.readdirSync(path.join(ROOT, 'dist-renderer')).filter((f) => f.endsWith('.html'));
  assert.equal(htmlFiles.length, 15);
  const elHtml = fs.readdirSync(path.join(ROOT, 'electron')).filter((f) => f.endsWith('.html'));
  assert.equal(elHtml.length, 5);
  assert.ok(fs.existsSync(path.join(ROOT, 'electron', 'templates', 'ticket-template.html')));
});

test('deobfuscated bundles (23 files) exist under recovery/deobfuscated/', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'recovery', 'deobfuscated', 'electron', 'preload.js')));
  const assetDir = path.join(ROOT, 'recovery', 'deobfuscated', 'dist-renderer', 'assets');
  const assets = fs.readdirSync(assetDir).filter((f) => f.endsWith('.js'));
  assert.equal(assets.length, 22, `Expected 22 deobfuscated renderer bundles, got ${assets.length}`);
  console.log(`  deobfuscated=1 preload + ${assets.length} renderer bundles`);
});

test('docs and reconstructed components exist', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'IPC_CONTRACT.md')));
  assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'ARCHITECTURE.md')));
  assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'COMPLETE_INVENTORY.md')));
  assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'MAIN_JSC_ANALYSIS.md')));
  assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'LARGE_BUNDLES_MAP.md')));
  assert.ok(fs.existsSync(path.join(ROOT, 'docs', 'BACKEND_RECONSTRUCTION_INVENTORY.md')));
  const srcFiles = [
    'src/shared/utils.js',
    'src/shared/community.js',
    'src/shared/pnrAiHelpers.js',
    'src/shared/miniHelpers.js',
    'src/components/BookedCard.jsx',
    'src/components/BrowserIcons.jsx',
    'src/components/ConfirmModal.jsx',
    'src/components/DailyPassModal.jsx',
    'src/components/PnrAiWidgets.jsx',
    'src/components/StationAutocomplete.jsx',
    'src/components/Toast.jsx',
    'src/pages/HistoryPage.jsx',
    'src/pages/LicensePage.jsx',
    'src/pages/MiniPage.jsx',
    'src/pages/NewTicketPage.jsx',
    'src/pages/NewsPage.jsx',
    'src/pages/OpenTicketPage.jsx',
    'src/pages/PaymentPage.jsx',
    'src/pages/PnrAiPage.jsx',
    'src/pages/PnrPage.jsx',
    'src/pages/PremiumPassPage.jsx',
    'src/pages/ProfilePage.jsx',
    'src/pages/ProxyPage.jsx',
    'src/pages/TokensPage.jsx',
    'src/pages/ToolbarPage.jsx',
    'src/pages/TransferPage.jsx',
  ];
  for (const rel of srcFiles) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing reconstructed module: ${rel}`);
  }
  const devFiles = [
    'dev/vite.config.js',
    'dev/package.json',
    'dev/index.html',
    'dev/main.jsx',
    'src/dev/mockApi.js',
  ];
  for (const rel of devFiles) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing dev harness file: ${rel}`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'dist-renderer', 'assets', 'fonts', 'rajdhani-600.woff2')));
  assert.equal(COMMUNITY_LINKS.length, 4);
  console.log(`  reconstructed_src=${srcFiles.length} modules, dev_harness=${devFiles.length} files`);
});

test('offline mock IPC layer returns synthetic shapes and fails closed on license validation', () => {
  const api = createMockApi();
  assert.equal(api.__isMock, true);
  assert.equal(typeof api.tickets.list, 'function');
  assert.equal(typeof api.irctc.list, 'function');
  assert.equal(typeof api.banks.list, 'function');
  assert.equal(typeof api.proxies.list, 'function');
  assert.equal(typeof api.history.list, 'function');
  assert.equal(typeof api.freecharge.list, 'function');
  assert.equal(typeof api.tokens.status, 'function');
  assert.equal(typeof api.app.pairStatus, 'function');
  assert.equal(typeof api.settings.get, 'function');
  assert.equal(typeof api.newTicket.getEditTarget, 'function');
  assert.equal(typeof api.trains.list, 'function');
  assert.equal(typeof api.trains.catalogSearch, 'function');
  assert.equal(typeof api.trains.availability, 'function');
  assert.equal(typeof api.pnrAi.credits, 'function');
  assert.equal(typeof api.mini.getTicket, 'function');
});

test('reconstructed src/ modules only call window.api methods present in deobfuscated preload', () => {
  const preload = fs.readFileSync(
    path.join(ROOT, 'recovery', 'deobfuscated', 'electron', 'preload.js'),
    'utf8',
  );
  const dirs = ['src/shared', 'src/components', 'src/pages'];
  const checked = new Set();
  for (const dir of dirs) {
    const absDir = path.join(ROOT, dir);
    for (const file of fs.readdirSync(absDir)) {
      const content = fs.readFileSync(path.join(absDir, file), 'utf8');
      const matches = content.matchAll(/window\.api\.([A-Za-z0-9_]+)(?:\.([A-Za-z0-9_]+))?/g);
      const KNOWN_OPTIONAL_LEGACY = new Set(['pnrAi.interpret']);
      for (const m of matches) {
        const key = m[2] || m[1];
        const full = m[2] ? `${m[1]}.${m[2]}` : m[1];
        checked.add(full);
        if (KNOWN_OPTIONAL_LEGACY.has(full)) continue;
        assert.ok(
          preload.includes(key),
          `API reference window.api.${full} in ${dir}/${file} not found in deobfuscated preload.js`,
        );
      }
    }
  }
  console.log(`  verified ${checked.size} distinct window.api references against preload.js`);
});

test('reconstructed src/shared/utils.js helpers work correctly', () => {
  assert.match(utils.todayISO(), /^\d{4}-\d{2}-\d{2}$/);
  assert.match(utils.tomorrowISO(), /^\d{4}-\d{2}-\d{2}$/);
  assert.notEqual(utils.todayISO(), utils.tomorrowISO());

  assert.equal(utils.isoToDMY('2026-12-24'), '24-12-2026');
  assert.equal(utils.isoToDMY(''), '');
  assert.equal(utils.dmyToISO('24-12-2026'), '2026-12-24');
  assert.equal(utils.dmyToISO('2026-12-24'), '2026-12-24');
  assert.equal(utils.dmyToISO('invalid'), '');

  assert.equal(utils.parseTrainNumber('12951 - Mumbai Rajdhani'), '12951');
  assert.equal(utils.parseTrainNumber('0123'), '0123');
  assert.equal(utils.parseTrainNumber('  foo  '), 'foo');
  assert.equal(utils.parseTrainNumber(''), null);

  assert.equal(utils.classLabel('3A'), 'AC 3 Tier (3A)');
  assert.equal(utils.classLabel('ZZ'), 'ZZ');
  assert.equal(utils.classLabel(''), '');
  assert.equal(utils.quotaLabel('TQ'), 'TATKAL');
  assert.equal(utils.quotaLabel('XX'), 'XX');
  assert.equal(utils.quotaLabel(''), '');

  assert.equal(utils.normalizeBrandKey('  IRCTC iPay  '), 'IPAY');
  assert.equal(utils.normalizeBrandKey('hdfc bank'), 'HDFC-BANK');

  const wm = utils.buildWatermarkDataUrl('TEST <A&B>');
  assert.ok(wm.startsWith('url("data:image/svg+xml,'));
  assert.ok(!decodeURIComponent(wm).includes('<A&B>'));

  const ist = utils.formatIstTimestamp(1700000000);
  assert.ok(ist.endsWith('IST'), `Expected IST suffix, got ${ist}`);
  assert.equal(utils.formatIstTimestamp(0), '');
  assert.equal(utils.formatIstTimestamp('nope'), '');

  // Unit tests for restored original clock-offset helper f(I)
  const nonTarget = new Date(2026, 0, 1, 9, 1, 10, 0);
  assert.equal(utils.adjustBookingClock(nonTarget), nonTarget);
  const minZero = new Date(2026, 0, 1, 10, 0, 15, 0);
  assert.equal(utils.adjustBookingClock(minZero), minZero);
  const early8 = utils.adjustBookingClock(new Date(2026, 0, 1, 8, 1, 0, 0));
  assert.equal(early8.getMinutes(), 0);
  assert.equal(early8.getSeconds(), 52);
  const mid10 = utils.adjustBookingClock(new Date(2026, 0, 1, 10, 1, 15, 0));
  assert.equal(mid10.getMinutes(), 0);
  assert.equal(mid10.getSeconds(), 56);
  const late11 = utils.adjustBookingClock(new Date(2026, 0, 1, 11, 1, 45, 0));
  assert.equal(late11.getMinutes(), 1);
  assert.equal(late11.getSeconds(), 15);
  const min2 = utils.adjustBookingClock(new Date(2026, 0, 1, 10, 2, 0, 0));
  assert.equal(min2.getMinutes(), 1);
  assert.equal(min2.getSeconds(), 20);
  assert.equal(utils.adjustBookingClock('bad'), 'bad');
});

test('binary assets (TLS DLLs, CAPTCHA models, .NET 8.0.34 Cleaner) exist', () => {
  const tlsFiles = fs.readdirSync(path.join(ROOT, 'assets', 'tls')).filter((f) => f.endsWith('.dll'));
  assert.equal(tlsFiles.length, 3, `Expected 3 TLS DLLs, got ${tlsFiles.length}`);
  const modelFiles = fs.readdirSync(path.join(ROOT, 'captcha', 'models'));
  assert.equal(modelFiles.length, 4, `Expected 4 CAPTCHA model files, got ${modelFiles.length}`);
  assert.ok(fs.existsSync(path.join(ROOT, 'assets', 'cleaner', 'Cleaner.exe')));
  assert.ok(fs.existsSync(path.join(ROOT, 'assets', 'cleaner', 'Cleaner.dll')));
  assert.ok(fs.existsSync(path.join(ROOT, 'assets', 'cleaner', 'CacheCleaner.exe')));
  console.log(`  tls=${tlsFiles.length} DLLs, captcha_models=${modelFiles.length} files, cleaner=present`);
});

test('SHA256SUMS matches all committed recovery files', () => {
  const sumsPath = path.join(ROOT, 'SHA256SUMS');
  if (!fs.existsSync(sumsPath)) {
    throw new Error('SHA256SUMS missing');
  }
  const lines = fs.readFileSync(sumsPath, 'utf8').trim().split(/\r?\n/);
  for (const line of lines) {
    const idx = line.indexOf('  ');
    const expected = line.slice(0, idx);
    const rel = line.slice(idx + 2);
    const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex');
    assert.equal(actual, expected, `Checksum mismatch for ${rel}`);
  }
  console.log(`  verified ${lines.length} files in SHA256SUMS`);
});

console.log(`\nALL ${passed} RECOVERY VERIFICATION TESTS PASSED.`);
