/**
 * Clean-room Electron main process entry point for Bingo Game v7.0.2 (Incomplete Shell).
 * Preserves original electron/main.js untouched; loads pool-guard, window-layout,
 * mini-layout, persistent startup logger, local storage, local catalog, and fail-closed IPC handlers.
 */

const fs = require('fs');
const path = require('path');
const { createCatalog } = require('./data');
const { createStorage } = require('./storage');
const { createWindowManager } = require('./windows');
const { registerAllIpcHandlers } = require('./ipc');
const { createStartupLogger } = require('./logger');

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

  const userDataDir = app && typeof app.getPath === 'function'
    ? app.getPath('userData')
    : path.join(rootDir, '.bingo-userdata');

  const logger = createStartupLogger(userDataDir);
  logger.info('bootstrapMain.start', {
    isPackaged: Boolean(app && app.isPackaged),
    execPath: process.execPath,
    argv: process.argv,
    rootDir,
    userDataDir,
    smokeTest: process.env.BINGO_SMOKE_TEST === '1',
    versions: {
      node: process.versions.node,
      electron: process.versions.electron || null,
      chrome: process.versions.chrome || null,
    },
  });

  process.on('uncaughtException', (err) => {
    logger.error('process.uncaughtException', {
      message: err?.message || String(err),
      stack: err?.stack || null,
    });
  });

  process.on('unhandledRejection', (reason) => {
    logger.error('process.unhandledRejection', {
      reason: reason instanceof Error ? reason.message : String(reason),
      stack: reason instanceof Error ? reason.stack : null,
    });
  });

  // pool-guard.ensureWidePool returns true ONLY when it relaunched & called app.exit(0).
  if (poolGuard && typeof poolGuard.ensureWidePool === 'function') {
    const relaunched = poolGuard.ensureWidePool(app);
    logger.info('pool-guard.ensureWidePool', {
      relaunched,
      uvThreadpoolSize: process.env.UV_THREADPOOL_SIZE || null,
    });
    if (relaunched) {
      return { relaunched: true, logger };
    }
  }

  let windowManager = null;

  if (app && typeof app.requestSingleInstanceLock === 'function' && process.env.BINGO_SMOKE_TEST !== '1') {
    const gotLock = app.requestSingleInstanceLock();
    logger.info('app.requestSingleInstanceLock', { gotLock });
    if (!gotLock) {
      if (typeof app.quit === 'function') app.quit();
      return { relaunched: false, singleInstanceRejected: true, logger };
    }
    if (typeof app.on === 'function') {
      app.on('second-instance', () => {
        logger.info('app.second-instance');
        const mainWin = windowManager?.windows?.get('main');
        if (mainWin && !mainWin.isDestroyed()) {
          if (typeof mainWin.isMinimized === 'function' && mainWin.isMinimized()) mainWin.restore();
          if (typeof mainWin.focus === 'function') mainWin.focus();
        }
      });
    }
  }

  const catalog = createCatalog(rootDir);
  const storage = createStorage(userDataDir);
  windowManager = createWindowManager({
    BrowserWindow,
    screen,
    rootDir,
    windowLayout,
    miniLayout,
    logger,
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
  logger.info('ipc.registered', { totalHandlers: ipcSummary.totalHandlers });

  function writeSmokeResult(result) {
    try {
      const outPath = path.join(userDataDir, 'logs', 'smoke-result.json');
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify({ ...result, logFile: logger.logFile }, null, 2), 'utf8');
    } catch {
      // Ignore write error
    }
  }

  if (app && typeof app.whenReady === 'function') {
    app.whenReady().then(() => {
      logger.info('app.whenReady');
      if (!openInitialWindow) return;

      const mainWin = windowManager.openWindow('main', 'open-ticket', {
        width: 980,
        height: 700,
        show: true,
      });

      if (process.env.BINGO_SMOKE_TEST === '1' && mainWin && mainWin.webContents) {
        let settled = false;
        const consoleErrors = [];
        const failedResources = [];

        mainWin.webContents.on('console-message', (_ev, level, message, line, sourceId) => {
          if (level >= 2 || /ERR_FILE_NOT_FOUND|Failed to load/i.test(String(message))) {
            consoleErrors.push({ level, message, line, sourceId });
          }
        });
        if (mainWin.webContents.session?.webRequest?.onErrorOccurred) {
          mainWin.webContents.session.webRequest.onErrorOccurred((details) => {
            failedResources.push({ url: details.url, error: details.error });
          });
        }

        const finishSmoke = (ok, extra = {}) => {
          if (settled) return;
          settled = true;
          const destroyed = typeof mainWin.isDestroyed === 'function' ? mainWin.isDestroyed() : false;
          const result = {
            ok,
            windowCount: windowManager.windows.size,
            isVisible: !destroyed && typeof mainWin.isVisible === 'function' ? mainWin.isVisible() : null,
            title: !destroyed && typeof mainWin.getTitle === 'function' ? mainWin.getTitle() : null,
            loadedURL: !destroyed && typeof mainWin.webContents.getURL === 'function' ? mainWin.webContents.getURL() : null,
            consoleErrors,
            failedResources,
            ...extra,
          };
          logger.info('smokeTest.result', result);
          writeSmokeResult(result);
          if (typeof app.exit === 'function') app.exit(ok ? 0 : 1);
        };

        mainWin.webContents.on('did-finish-load', async () => {
          try {
            let domInfo = { rootHtmlLength: 0, bodyTextLength: 0 };
            for (let i = 0; i < 20; i++) {
              if (mainWin.isDestroyed()) break;
              domInfo = await mainWin.webContents.executeJavaScript(`(() => {
                const root = document.getElementById('root');
                return {
                  rootHtmlLength: root ? root.innerHTML.trim().length : 0,
                  bodyTextLength: document.body ? document.body.innerText.trim().length : 0,
                };
              })()`);
              if (domInfo.rootHtmlLength > 0 && domInfo.bodyTextLength > 0) break;
              await new Promise((r) => setTimeout(r, 250));
            }
            let screenshotFile = null;
            if (!mainWin.isDestroyed() && typeof mainWin.webContents.capturePage === 'function') {
              const img = await mainWin.webContents.capturePage();
              screenshotFile = path.join(userDataDir, 'logs', 'smoke-screenshot.png');
              fs.mkdirSync(path.dirname(screenshotFile), { recursive: true });
              fs.writeFileSync(screenshotFile, img.toPNG());
            }
            const ok = domInfo.rootHtmlLength > 0 && domInfo.bodyTextLength > 0 && consoleErrors.length === 0 && failedResources.length === 0;
            finishSmoke(ok, { ...domInfo, screenshotFile });
          } catch (err) {
            finishSmoke(false, { error: err?.message || String(err) });
          }
        });
        mainWin.webContents.on('did-fail-load', (_ev, code, desc, url) => {
          finishSmoke(false, { failLoad: { code, desc, url } });
        });
        mainWin.webContents.on('render-process-gone', (_ev, details) => {
          finishSmoke(false, { renderProcessGone: details });
        });
        setTimeout(() => finishSmoke(false, { error: 'Smoke test timed out after 25s' }), 25000);
      }
    }).catch((err) => {
      logger.error('app.whenReady.error', {
        message: err?.message || String(err),
        stack: err?.stack || null,
      });
    });
  }

  if (app && typeof app.on === 'function') {
    app.on('window-all-closed', () => {
      logger.info('app.window-all-closed');
      if (process.platform !== 'darwin' && typeof app.quit === 'function') {
        app.quit();
      }
    });
  }

  return {
    relaunched: false,
    logger,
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
