/**
 * Clean-room Electron main process entry point for Bingo Game v7.0.2 (Incomplete Shell).
 * Preserves original electron/main.js untouched; loads pool-guard, window-layout,
 * mini-layout, local storage, local catalog, and fail-closed IPC handlers.
 */

const path = require('path');
const { createCatalog } = require('./data');
const { createStorage } = require('./storage');
const { createWindowManager } = require('./windows');
const { registerAllIpcHandlers } = require('./ipc');

function loadOptional(modPath) {
  try {
    return require(modPath);
  } catch {
    return null;
  }
}

function bootstrapMain({
  electronModule,
  rootDir = path.resolve(__dirname, '..', '..'),
  poolGuard = loadOptional(path.join(rootDir, 'electron', 'pool-guard.js')),
  windowLayout = loadOptional(path.join(rootDir, 'electron', 'window-layout.js')),
  miniLayout = loadOptional(path.join(rootDir, 'electron', 'mini-layout.js')),
  qrcode = loadOptional('qrcode'),
  openInitialWindow = true,
} = {}) {
  const electron = electronModule || require('electron');
  const { app, BrowserWindow, ipcMain, screen, shell, clipboard, nativeImage, dialog, session } = electron;

  if (poolGuard && typeof poolGuard.ensureWidePool === 'function') {
    const ok = poolGuard.ensureWidePool(app);
    if (!ok) {
      return { relaunched: true };
    }
  }

  const userDataDir = app && typeof app.getPath === 'function'
    ? app.getPath('userData')
    : path.join(rootDir, '.bingo-userdata');

  const catalog = createCatalog(rootDir);
  const storage = createStorage(userDataDir);
  const windowManager = createWindowManager({
    BrowserWindow,
    screen,
    rootDir,
    windowLayout,
    miniLayout,
  });

  const ipcSummary = registerAllIpcHandlers({
    ipcMain,
    app,
    shell,
    clipboard,
    nativeImage,
    dialog,
    session,
    qrcode,
    storage,
    catalog,
    windowManager,
  });

  if (app && typeof app.whenReady === 'function') {
    app.whenReady().then(() => {
      if (openInitialWindow) {
        windowManager.openWindow('main', 'index', { width: 1120, height: 760 });
      }
    });
  }

  if (app && typeof app.on === 'function') {
    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin' && typeof app.quit === 'function') {
        app.quit();
      }
    });
  }

  return {
    relaunched: false,
    catalog,
    storage,
    windowManager,
    ipcSummary,
  };
}

if (require.main === module) {
  bootstrapMain();
}

module.exports = {
  bootstrapMain,
};
