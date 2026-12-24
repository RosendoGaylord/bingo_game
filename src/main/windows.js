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
  const distCandidate = path.join(rootDir, 'dist-renderer', `${pageName}.html`);
  if (fs.existsSync(distCandidate)) return distCandidate;
  return path.join(rootDir, 'dev', 'index.html');
}

function createWindowManager({
  BrowserWindow,
  screen,
  rootDir,
  windowLayout,
  miniLayout,
}) {
  const preloadPath = resolvePreloadPath(rootDir);
  const layoutPreload = resolveLayoutPreloadPath(rootDir);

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

  function openWindow(key, pageName, options = {}) {
    const existing = windows.get(key);
    if (existing && !existing.isDestroyed()) {
      if (existing.isMinimized && existing.isMinimized()) existing.restore();
      if (existing.focus) existing.focus();
      return existing;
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
    if (typeof win.on === 'function') {
      win.on('closed', () => {
        windows.delete(key);
        if (win.webContents && typeof win.webContents.id !== 'undefined') {
          miniTickets.delete(win.webContents.id);
        }
      });
    }

    const targetFile = resolveRendererHtml(rootDir, pageName);
    if (typeof win.loadFile === 'function') {
      win.loadFile(targetFile, options.query ? { query: options.query } : undefined);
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
