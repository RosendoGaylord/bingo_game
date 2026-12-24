/**
 * Window manager for Bingo Game v7.0.2 (reconstructed shell).
 * Wraps preserved electron/window-layout.js and electron/mini-layout.js helpers.
 */

const fs = require('fs');
const path = require('path');

function resolvePreloadPath(rootDir) {
  const candidates = [
    path.join(rootDir, 'recovery', 'deobfuscated', 'electron', 'preload.js'),
    path.join(rootDir, 'electron', 'preload.js'),
  ];
  return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}

function resolveLayoutPreloadPath(rootDir) {
  return path.join(rootDir, 'electron', 'layout-preload.js');
}

function resolveRendererHtml(rootDir, pageName) {
  const prodIndex = path.join(rootDir, 'out', 'renderer-prod', 'index.html');
  if (fs.existsSync(prodIndex)) {
    return { file: prodIndex, query: { page: pageName } };
  }
  const distCandidate = path.join(rootDir, 'dist-renderer', `${pageName}.html`);
  if (fs.existsSync(distCandidate)) return { file: distCandidate, query: null };
  const fallback = path.join(rootDir, 'dist-renderer', 'open-ticket.html');
  if (fs.existsSync(fallback)) return { file: fallback, query: null };
  return { file: path.join(rootDir, 'dev', 'index.html'), query: null };
}

function createWindowManager({
  BrowserWindow,
  screen,
  rootDir,
  windowLayout,
  miniLayout,
  logger,
}) {
  const preloadPath = resolvePreloadPath(rootDir);
  const layoutPreload = resolveLayoutPreloadPath(rootDir);

  if (logger) {
    logger.info('windowManager.init', {
      rootDir,
      preloadPath,
      preloadExists: fs.existsSync(preloadPath),
      layoutPreload,
      layoutPreloadExists: fs.existsSync(layoutPreload),
    });
  }

  const factory = windowLayout && typeof windowLayout.createWindowFactory === 'function'
    ? windowLayout.createWindowFactory({ BrowserWindow, screen, layoutPreload })
    : (opts) => new BrowserWindow(opts);

  const windows = new Map();
  const miniTickets = new Map(); // webContents.id -> ticketId
  let pendingEditTicketId = null;
  let pendingHistoryFilter = null;

  function broadcast(channel, payload) {
    for (const win of windows.values()) {
      if (win && !win.isDestroyed() && win.webContents && !win.webContents.isDestroyed()) {
        win.webContents.send(channel, payload);
      }
    }
  }

  function attachDiagnostics(win, key, pageName, targetFile) {
    if (!win || !win.webContents) return;
    const wc = win.webContents;

    if (typeof wc.on === 'function') {
      wc.on('did-finish-load', () => {
        if (logger) {
          logger.info('webContents.did-finish-load', {
            key,
            pageName,
            url: typeof wc.getURL === 'function' ? wc.getURL() : targetFile,
            isVisible: typeof win.isVisible === 'function' ? win.isVisible() : null,
          });
        }
      });
      wc.on('did-fail-load', (_ev, errorCode, errorDescription, validatedURL) => {
        if (logger) {
          logger.error('webContents.did-fail-load', {
            key,
            pageName,
            errorCode,
            errorDescription,
            validatedURL,
          });
        }
      });
      wc.on('render-process-gone', (_ev, details) => {
        if (logger) {
          logger.error('webContents.render-process-gone', { key, pageName, details });
        }
      });
      wc.on('preload-error', (_ev, pPath, err) => {
        if (logger) {
          logger.error('webContents.preload-error', {
            key,
            pageName,
            preloadPath: pPath,
            error: err ? err.message || String(err) : 'unknown',
          });
        }
      });
    }

    if (typeof win.once === 'function') {
      win.once('ready-to-show', () => {
        if (logger) logger.info('window.ready-to-show', { key, pageName });
        if (!win.isDestroyed() && typeof win.show === 'function') {
          win.show();
        }
      });
    }
  }

  function openWindow(key, pageName, options = {}) {
    const existing = windows.get(key);
    if (existing && !existing.isDestroyed()) {
      if (existing.isMinimized && existing.isMinimized()) existing.restore();
      if (existing.focus) existing.focus();
      return existing;
    }

    const resolved = resolveRendererHtml(rootDir, pageName);
    const targetFile = resolved.file;
    const mergedQuery = resolved.query || options.query
      ? { ...(resolved.query || {}), ...(options.query || {}) }
      : undefined;
    if (logger) {
      logger.info('windowManager.openWindow', {
        key,
        pageName,
        targetFile,
        query: mergedQuery || null,
        targetExists: fs.existsSync(targetFile),
      });
    }

    const win = factory({
      width: options.width || 1100,
      height: options.height || 760,
      show: options.show !== false,
      resizable: options.resizable !== false,
      frame: options.frame !== false,
      webPreferences: {
        preload: preloadPath,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
        ...(options.webPreferences || {}),
      },
      ...options,
    });

    windows.set(key, win);
    attachDiagnostics(win, key, pageName, targetFile);

    if (typeof win.on === 'function') {
      win.on('closed', () => {
        windows.delete(key);
        if (win.webContents && typeof win.webContents.id !== 'undefined') {
          miniTickets.delete(win.webContents.id);
        }
      });
    }

    if (typeof win.loadFile === 'function') {
      Promise.resolve(
        win.loadFile(targetFile, mergedQuery ? { query: mergedQuery } : undefined),
      ).catch((err) => {
        if (logger) {
          logger.error('window.loadFile.rejected', {
            key,
            targetFile,
            error: err ? err.message || String(err) : 'unknown',
          });
        }
      });
    }

    return win;
  }

  function closeWindow(key) {
    const win = windows.get(key);
    if (win && !win.isDestroyed() && typeof win.close === 'function') {
      win.close();
      return true;
    }
    return false;
  }

  function closeByWebContents(webContents) {
    if (!webContents) return false;
    for (const [key, win] of windows.entries()) {
      if (win && !win.isDestroyed() && win.webContents === webContents) {
        if (typeof win.close === 'function') win.close();
        windows.delete(key);
        return true;
      }
    }
    return false;
  }

  function openMiniWindow(ticketId) {
    const key = `mini:${ticketId}`;
    const existing = windows.get(key);
    if (existing && !existing.isDestroyed()) {
      if (existing.focus) existing.focus();
      return existing;
    }

    const metrics = miniLayout && typeof miniLayout.miniMetrics === 'function' && screen
      ? miniLayout.miniMetrics(screen.getPrimaryDisplay().workArea)
      : { width: 290, height: 228, scale: 1 };

    const win = openWindow(key, 'mini', {
      width: metrics.width || 290,
      height: metrics.height || 228,
      resizable: false,
      webPreferences: {
        additionalArguments: [`--bingo-mini-scale=${metrics.scale || 1}`],
      },
    });

    if (win.webContents && typeof win.webContents.id !== 'undefined') {
      miniTickets.set(win.webContents.id, ticketId);
    }
    return win;
  }

  function setMiniHeight(webContents, rowsOrHeight) {
    for (const win of windows.values()) {
      if (win && !win.isDestroyed() && win.webContents === webContents) {
        const current = typeof win.getBounds === 'function' ? win.getBounds() : { x: 0, y: 0, width: 290, height: 228 };
        const nextHeight = Math.max(180, Math.min(900, Number(rowsOrHeight) || current.height));
        if (typeof win.setBounds === 'function') {
          win.setBounds({ ...current, height: nextHeight });
        }
        return true;
      }
    }
    return false;
  }

  function resizeWindow(key, { width, height } = {}) {
    const win = windows.get(key);
    if (win && !win.isDestroyed() && typeof win.setSize === 'function') {
      const w = Math.max(320, Number(width) || 480);
      const h = Math.max(240, Number(height) || 420);
      win.setSize(w, h);
      return true;
    }
    return false;
  }

  return {
    windows,
    broadcast,
    openWindow,
    closeWindow,
    closeByWebContents,
    openMiniWindow,
    setMiniHeight,
    resizeWindow,
    getMiniTicketId(webContents) {
      if (!webContents || typeof webContents.id === 'undefined') return null;
      return miniTickets.get(webContents.id) || null;
    },
    setPendingEditTicketId(id) {
      pendingEditTicketId = id || null;
    },
    consumePendingEditTicketId() {
      const id = pendingEditTicketId;
      pendingEditTicketId = null;
      return id;
    },
    setPendingHistoryFilter(filter) {
      pendingHistoryFilter = filter || null;
    },
    consumePendingHistoryFilter() {
      const f = pendingHistoryFilter;
      pendingHistoryFilter = null;
      return f;
    },
  };
}

module.exports = {
  createWindowManager,
  resolvePreloadPath,
  resolveLayoutPreloadPath,
  resolveRendererHtml,
};
