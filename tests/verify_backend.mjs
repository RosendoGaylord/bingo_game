/**
 * Isolated backend unit tests and offline Electron integration tests
 * for Bingo Game v7.0.2 (reconstructed incomplete shell).
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rootDir = path.resolve(import.meta.dirname, '..');

const { createCatalog } = require(path.join(rootDir, 'src', 'main', 'data.js'));
const { createStorage } = require(path.join(rootDir, 'src', 'main', 'storage.js'));
const { bootstrapMain } = require(path.join(rootDir, 'src', 'main', 'index.js'));

let passed = 0;
let failed = 0;

async function test(name, fn) {
  try {
    await fn();
    console.log(`PASS: ${name}`);
    passed += 1;
  } catch (err) {
    console.error(`FAIL: ${name}\n  ${err.stack || err.message}`);
    failed += 1;
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bingo-backend-test-'));

try {
  // 1. Catalog unit tests
  await test('Catalog loads stations.json and trains.json with expected counts', () => {
    const catalog = createCatalog(rootDir);
    const stations = catalog.getStations();
    const trains = catalog.getTrains();
    assert.ok(stations.length >= 8000, `Expected >= 8000 stations, got ${stations.length}`);
    assert.ok(trains.length >= 4000, `Expected >= 4000 trains, got ${trains.length}`);

    const byNum = catalog.getTrainByNumber('15565');
    assert.equal(byNum.ok, true);
    assert.match(byNum.train.name, /VAISHALI/i);

    const search = catalog.catalogSearchTrains('VANDE BHARAT');
    assert.ok(search.length > 0, 'Expected VANDE BHARAT catalog matches');

    const stSearch = catalog.searchStations('NDLS');
    assert.ok(stSearch.length > 0, 'Expected NDLS station match');
  });

  // 2. Storage CRUD & encrypted backup unit tests
  await test('Storage handles tickets, irctc, banks, proxies, history, settings, and encrypted export/import', () => {
    const storage = createStorage(path.join(tmpDir, 'unit-store'));

    // Tickets
    const t1 = storage.tickets.create({ from: 'NDLS', to: 'BJU', journeyDate: '2099-01-15' });
    assert.equal(t1.ok, true);
    const tDup = storage.tickets.duplicate(t1.ticket.id);
    assert.equal(tDup.ok, true);
    assert.notEqual(tDup.ticket.id, t1.ticket.id);
    assert.equal(storage.tickets.list().length, 2);

    const codeRes = storage.tickets.exportCode({ ids: [t1.ticket.id] });
    assert.equal(codeRes.ok, true);
    const impRes = storage.tickets.importCode({ code: codeRes.code });
    assert.equal(impRes.ok, true);
    assert.equal(impRes.imported, 1);
    assert.equal(storage.tickets.list().length, 3);

    // IRCTC
    const ir1 = storage.irctc.create({ username: 'demo_user', active: true });
    const ir2 = storage.irctc.create({ username: 'inactive_user', active: false });
    assert.equal(ir1.ok && ir2.ok, true);
    assert.equal(storage.irctc.listActive().length, 1);
    storage.irctc.removeInactive();
    assert.equal(storage.irctc.list().length, 1);

    // Banks & Proxies
    const b1 = storage.banks.create({ label: 'Demo UPI', gateway: 'upi' });
    assert.equal(b1.ok, true);
    assert.equal(storage.banks.listActive().length, 1);

    const p1 = storage.proxies.create({ host: '127.0.0.1', port: 8080, active: true });
    assert.equal(p1.ok, true);
    assert.equal(storage.proxies.active().length, 1);

    // Settings
    storage.settings.setFastMode(true);
    assert.equal(storage.settings.get().fastMode, true);

    // Encrypted export / preview / import
    const exp = storage.data.exportData({ password: 'test-pass-123' });
    assert.equal(exp.ok, true);
    assert.ok(fs.existsSync(exp.filePath));

    const badPrev = storage.data.importPreview({ filePath: exp.filePath, password: 'wrong' });
    assert.equal(badPrev.ok, false);

    const goodPrev = storage.data.importPreview({ filePath: exp.filePath, password: 'test-pass-123' });
    assert.equal(goodPrev.ok, true);
    assert.equal(goodPrev.counts.tickets, 3);
  });

  // 3. Offline Electron integration test (mocked Electron APIs + real main/index.js)
  await test('Offline Electron integration boots main/index.js, opens windows, and registers all IPC channels', async () => {
    const invokeHandlers = new Map();
    const sendListeners = new Map();
    const createdWindows = [];
    const appEvents = new Map();
    let webContentsSeq = 1;

    class MockBrowserWindow {
      constructor(opts) {
        this.opts = opts;
        this._destroyed = false;
        this._bounds = { x: 0, y: 0, width: opts.width || 800, height: opts.height || 600 };
        this._events = new Map();
        this.loadedFiles = [];
        this.sentMessages = [];
        this.webContents = {
          id: webContentsSeq++,
          isDestroyed: () => this._destroyed,
          on: () => {},
          send: (ch, payload) => this.sentMessages.push({ ch, payload }),
        };
        createdWindows.push(this);
      }
      on(ev, fn) {
        this._events.set(ev, fn);
      }
      once(ev, fn) {
        this.on(ev, fn);
      }
      isDestroyed() {
        return this._destroyed;
      }
      isMinimized() {
        return false;
      }
      restore() {}
      focus() {}
      loadFile(filePath) {
        this.loadedFiles.push(filePath);
      }
      getBounds() {
        return { ...this._bounds };
      }
      setBounds(b) {
        this._bounds = { ...b };
      }
      setSize(w, h) {
        this._bounds.width = w;
        this._bounds.height = h;
      }
      close() {
        this._destroyed = true;
        const cb = this._events.get('closed');
        if (cb) cb();
      }
      static getFocusedWindow() {
        return null;
      }
    }

    const mockElectron = {
      app: {
        getName: () => 'bingo-train-booker',
        getVersion: () => '7.0.2',
        getPath: (key) => path.join(tmpDir, `electron-${key}`),
        whenReady: () => Promise.resolve(),
        on: (ev, fn) => appEvents.set(ev, fn),
        quit: () => {},
      },
      BrowserWindow: MockBrowserWindow,
      ipcMain: {
        handle: (ch, fn) => invokeHandlers.set(ch, fn),
        on: (ch, fn) => sendListeners.set(ch, fn),
      },
      screen: {
        getPrimaryDisplay: () => ({
          workArea: { x: 0, y: 0, width: 1920, height: 1040 },
          workAreaSize: { width: 1920, height: 1040 },
        }),
        getDisplayNearestPoint: () => ({
          workArea: { x: 0, y: 0, width: 1920, height: 1040 },
          workAreaSize: { width: 1920, height: 1040 },
        }),
        getDisplayMatching: () => ({
          workArea: { x: 0, y: 0, width: 1920, height: 1040 },
          workAreaSize: { width: 1920, height: 1040 },
        }),
        getCursorScreenPoint: () => ({ x: 100, y: 100 }),
        on: () => {},
        removeListener: () => {},
      },
      shell: {
        beep: () => {},
        openExternal: async () => {},
      },
      clipboard: { writeImage: () => {} },
      nativeImage: { createFromDataURL: () => ({}) },
      dialog: {
        showMessageBox: async () => ({ response: 0 }),
        showOpenDialog: async () => ({ canceled: true, filePaths: [] }),
      },
      session: {
        defaultSession: { clearCache: async () => {} },
      },
    };

    let qrcodeMod = null;
    try {
      qrcodeMod = require('qrcode');
    } catch {
      qrcodeMod = {
        toDataURL: async (text) => `data:image/png;base64,${Buffer.from(String(text)).toString('base64')}`,
      };
    }

    const poolGuard = require(path.join(rootDir, 'electron', 'pool-guard.js'));
    mockElectron.app.isPackaged = false;

    const boot = bootstrapMain({
      electronModule: mockElectron,
      rootDir,
      poolGuard,
      qrcode: qrcodeMod,
      openInitialWindow: true,
    });

    // Wait a microtask for app.whenReady().then(...)
    await new Promise((r) => setTimeout(r, 10));

    assert.equal(boot.relaunched, false);
    assert.ok(createdWindows.length >= 1, 'Expected main window to be opened on ready');
    assert.match(createdWindows[0].loadedFiles[0].replace(/\\/g, '/'), /(out\/renderer-prod\/index\.html|dist-renderer\/open-ticket\.html)$/);
    assert.ok(fs.existsSync(boot.logger.logFile), 'Expected persistent startup.log under userData');
    assert.ok(boot.ipcSummary.totalHandlers >= 150, `Expected >= 150 IPC handlers, got ${boot.ipcSummary.totalHandlers}`);

    // Verify packaged pool-guard relaunch returns relaunched: true without hanging
    let exitedCode = null;
    let relaunchArgs = null;
    const savedThreadpool = process.env.UV_THREADPOOL_SIZE;
    delete process.env.UV_THREADPOOL_SIZE;
    const relaunchBoot = bootstrapMain({
      electronModule: {
        ...mockElectron,
        app: {
          ...mockElectron.app,
          isPackaged: true,
          relaunch: (opts) => { relaunchArgs = opts.args; },
          exit: (code) => { exitedCode = code; },
        },
      },
      rootDir,
      poolGuard,
      openInitialWindow: false,
    });
    if (savedThreadpool !== undefined) process.env.UV_THREADPOOL_SIZE = savedThreadpool;
    else delete process.env.UV_THREADPOOL_SIZE;
    assert.equal(relaunchBoot.relaunched, true);
    assert.equal(exitedCode, 0);
    assert.ok(Array.isArray(relaunchArgs) && relaunchArgs.includes(poolGuard.MARKER));

    // Test local IPC invoke handlers
    const info = await invokeHandlers.get('app:info')({});
    assert.equal(info.version, '7.0.2');
    assert.equal(info.shellMode, 'reconstructed-incomplete-shell');

    const createdTkt = await invokeHandlers.get('tickets:create')({}, { from: 'NDLS', to: 'PNBE' });
    assert.equal(createdTkt.ok, true);
    const list = await invokeHandlers.get('tickets:list')({});
    assert.equal(list.length, 1);

    const qrRes = await invokeHandlers.get('qr:data-url')({}, { text: 'bingo-test' });
    assert.equal(qrRes.ok, true);
    assert.match(qrRes.dataUrl, /^data:image\/png;base64,/);

    // Test window navigation via toolbar:action & mini:getTicket
    sendListeners.get('toolbar:action')({}, 'history');
    assert.ok(boot.windowManager.windows.has('history'), 'Expected history window to open');
    sendListeners.get('tickets:open')({}, createdTkt.ticket.id);
    const miniWin = boot.windowManager.windows.get(`mini:${createdTkt.ticket.id}`);
    assert.ok(miniWin, 'Expected mini window to open');
    const miniTicket = await invokeHandlers.get('mini:getTicket')({ sender: miniWin.webContents });
    assert.equal(miniTicket.id, createdTkt.ticket.id);

    // Test fail-closed security/external domains (must NEVER bypass)
    for (const ch of [
      'license:validate',
      'vault:status',
      'vault:unlock',
      'booking:start',
      'freecharge:banks',
      'ai:chat',
      'irctc:verify',
      'proxies:test',
      'session:recording',
      'daily-pass:status',
      'tokens:status',
    ]) {
      const res = await invokeHandlers.get(ch)({}, {});
      assert.equal(res.notRecovered, true, `${ch} must report notRecovered: true`);
      assert.match(res.error, /^NOT_RECOVERED:/, `${ch} must fail closed with NOT_RECOVERED`);
      if (ch === 'license:validate') {
        assert.equal(res.valid, false, 'license:validate must fail closed with valid: false');
      }
    }
  });
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log(`\nBackend verification summary: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
