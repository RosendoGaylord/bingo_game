'use strict';

function scaleFactorOf(display) {
  const sf = Number(display && display.scaleFactor);
  return Number.isFinite(sf) && sf > 1 ? sf : 1;
}

// Global UI zoom: make the whole app read a touch bigger than a literal 100%. The design-pixel
const UI_ZOOM = 1.1;

function fitDesign(design, display, bounds = null, toolbar = false) {
  const sf = scaleFactorOf(display);
  const fitted = fitWindow({ width: design.width / sf, height: design.height / sf }, display.workArea, bounds, toolbar);
  return { ...fitted, scale: Math.max(0.25, fitted.scale / sf) };
}

function fitWindow(design, area, bounds = null, toolbar = false) {
  const margin = toolbar ? 10 : 16;
  const maxWidth = Math.max(1, area.width - margin * 2);
  const maxHeight = Math.max(1, area.height - margin * 2);
  const fit = Math.min(1, maxWidth / design.width, maxHeight / design.height);
  const width = Math.min(maxWidth, Math.ceil(design.width * fit));
  const height = Math.min(maxHeight, Math.ceil(design.height * fit));
  const x = bounds?.x ?? area.x + Math.round((area.width - width) / 2);
  const y = toolbar ? area.y + area.height - height - margin
    : bounds?.y ?? area.y + Math.round((area.height - height) / 2);
  return { width, height,
    x: Math.max(area.x + margin, Math.min(x, area.x + area.width - width - margin)),
    y: Math.max(area.y + margin, Math.min(y, area.y + area.height - height - margin)),
    scale: Math.max(0.25, fit) };
}

function createWindowFactory({ BrowserWindow, screen, layoutPreload }) {
  const tracked = new Set();
  let listening = false;
  function subscribe() {
    if (listening) return;
    listening = true;
    const refresh = () => { for (const win of tracked) if (!win.isDestroyed()) win._fitAppWindow?.(); };
    screen.on('display-metrics-changed', refresh);
    screen.on('display-removed', refresh);
  }
  return function createAppWindow(options) {
    if (options.webPreferences?.additionalArguments?.some(arg => arg.startsWith('--bingo-mini-scale='))) return new BrowserWindow(options);
    const focused = BrowserWindow.getFocusedWindow();
    const display = Number.isFinite(options.x) && Number.isFinite(options.y)
      ? screen.getDisplayMatching({ x: options.x, y: options.y, width: options.width, height: options.height })
      : focused ? screen.getDisplayMatching(focused.getBounds()) : screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
    const design = { width: options.width || 800, height: options.height || 600 };
    const toolbar = options.transparent === true;
    const sizeDesign = { width: design.width * UI_ZOOM, height: design.height * UI_ZOOM };
    const initial = fitDesign(sizeDesign, display, options.x == null ? null : options, toolbar);
    const { scale, ...rect } = initial;
    const uiScale = Math.max(0.25, rect.width / design.width);
    const win = new BrowserWindow({ ...options, ...rect, webPreferences: {
      ...options.webPreferences,
      preload: options.webPreferences?.preload || layoutPreload,
      additionalArguments: [...(options.webPreferences?.additionalArguments || []), '--bingo-ui-scale=' + uiScale],
    } });
    tracked.add(win); subscribe();
    let timer = null, displayScale = scale;
    win._appUIScale = uiScale;
    const apply = () => {
      if (win.isDestroyed()) return;
      const bounds = win.getBounds(), display = screen.getDisplayMatching(bounds), area = display.workArea;
      const layoutDesign = { ...design, height: win._appLogicalHeight || design.height };
      const sizeLayout = { width: layoutDesign.width * UI_ZOOM, height: layoutDesign.height * UI_ZOOM };
      if (win.isMaximized()) {
        win._appUIScale = Math.max(0.25, Math.min(UI_ZOOM / scaleFactorOf(display), bounds.width / design.width, bounds.height / layoutDesign.height));
        win.webContents.send('ui:layout', { scale: win._appUIScale });
        return;
      }
      const fitted = fitDesign(sizeLayout, display, bounds, toolbar);
      let next = { ...bounds };
      if (Math.abs(fitted.scale - displayScale) > 0.001) {
        next.width = fitted.width; next.height = fitted.height;
      }
      const margin = toolbar ? 10 : 16;
      next.width = Math.min(next.width, Math.max(1, area.width - 2 * margin));
      next.height = Math.min(next.height, Math.max(1, area.height - 2 * margin));
      next.x = Math.max(area.x + margin, Math.min(next.x, area.x + area.width - next.width - margin));
      next.y = Math.max(area.y + margin, Math.min(next.y, area.y + area.height - next.height - margin));
      if (next.x !== bounds.x || next.y !== bounds.y || Math.abs(next.width - bounds.width) > 1 || Math.abs(next.height - bounds.height) > 1) win.setBounds(next);
      displayScale = fitted.scale;
      win._appUIScale = Math.max(0.25, Math.min(UI_ZOOM / scaleFactorOf(display), next.width / design.width));
      win.webContents.send('ui:layout', { scale: win._appUIScale });
    };
    win._fitAppWindow = apply;
    const schedule = () => { clearTimeout(timer); timer = setTimeout(apply, 100); };
    win.on('moved', schedule); win.on('resize', schedule);
    win.webContents.on('dom-ready', apply);
    win.once('closed', () => { clearTimeout(timer); tracked.delete(win); });
    return win;
  };
}

module.exports = { scaleFactorOf, fitDesign, fitWindow, createWindowFactory, UI_ZOOM };
