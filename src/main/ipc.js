/**
 * IPC handler registration for Bingo Game v7.0.2 (reconstructed shell).
 * Preserves all 182 IPC channels from recovery/deobfuscated/electron/preload.js:
 * - Local/ordinary backend channels are wired to storage, catalog, and windowManager.
 * - Unresolved main.jsc security/external channels fail closed with NOT_RECOVERED.
 */

function notRecovered(domain, detail) {
  return {
    ok: false,
    notRecovered: true,
    error: `NOT_RECOVERED: ${domain}${detail ? ` (${detail})` : ''} resides in unrecovered electron/main.jsc`,
  };
}

function registerAllIpcHandlers({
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
}) {
  const registeredInvokeChannels = [];
  const registeredSendChannels = [];

  function handle(channel, fn) {
    registeredInvokeChannels.push(channel);
    ipcMain.handle(channel, async (event, ...args) => fn(event, ...args));
  }

  function on(channel, fn) {
    registeredSendChannels.push(channel);
    ipcMain.on(channel, (event, ...args) => fn(event, ...args));
  }

  // ---- 1. App lifecycle & utilities ----
  handle('app:info', () => {
    const version = app && typeof app.getVersion === 'function' ? app.getVersion() : '7.0.2';
    return {
      name: app && typeof app.getName === 'function' ? app.getName() : 'bingo-train-booker',
      version,
      appVersion: version,
      licensePlan: 'Incomplete Shell',
      daysLeft: null,
      shellMode: 'reconstructed-incomplete-shell',
      sqliteAvailable: Boolean(storage?.sqliteStatus?.available),
      platform: process.platform,
      arch: process.arch,
    };
  });
  on('app:quit', () => {
    if (app && typeof app.quit === 'function') app.quit();
  });
  handle('app:clearCache', async () => {
    if (session?.defaultSession?.clearCache) {
      await session.defaultSession.clearCache();
    }
    return { ok: true };
  });
  handle('app:openExternal', async (_event, url) => {
    if (!url || typeof url !== 'string') return { ok: false, error: 'Invalid URL' };
    if (shell && typeof shell.openExternal === 'function') {
      await shell.openExternal(url);
      return { ok: true };
    }
    return { ok: false, error: 'shell.openExternal unavailable' };
  });
  on('app:beep', () => {
    if (shell && typeof shell.beep === 'function') shell.beep();
  });

  // ---- 2. QR / Clipboard / Dialog ----
  handle('qr:data-url', async (_event, payload) => {
    const text = String(payload?.text || '');
    if (!qrcode || typeof qrcode.toDataURL !== 'function') {
      return { ok: false, error: 'qrcode module unavailable' };
    }
    const dataUrl = await qrcode.toDataURL(text, payload?.opts || {});
    return { ok: true, dataUrl };
  });
  handle('clipboard:write-image', (_event, dataUrl) => {
    if (clipboard && nativeImage && typeof dataUrl === 'string') {
      const img = nativeImage.createFromDataURL(dataUrl);
      clipboard.writeImage(img);
      return { ok: true };
    }
    return { ok: false, error: 'clipboard unavailable' };
  });
  handle('dialog:message', async (_event, opts) => {
    if (dialog && typeof dialog.showMessageBox === 'function') {
      return dialog.showMessageBox(opts || {});
    }
    return { response: 0 };
  });

  // ---- 3. Settings ----
  handle('settings:get', () => storage.settings.get());
  handle('settings:setFastMode', (_event, enabled) => {
    const res = storage.settings.setFastMode(enabled === true);
    windowManager.broadcast('settings:changed', res.settings);
    return res;
  });

  // ---- 4. Tickets (local CRUD + export/import + mini launch) ----
  handle('tickets:list', () => storage.tickets.list());
  handle('tickets:get', (_event, id) => storage.tickets.get(id));
  handle('tickets:create', (_event, data) => {
    const res = storage.tickets.create(data);
    windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('tickets:duplicate', (_event, id) => {
    const res = storage.tickets.duplicate(id);
    windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('tickets:update', (_event, payload) => {
    const res = storage.tickets.update(payload || {});
    if (payload?.notify !== false) windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('tickets:remove', (_event, id) => {
    const res = storage.tickets.remove(id);
    windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('tickets:removeAll', () => {
    const res = storage.tickets.removeAll();
    windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('tickets:removeOutdated', () => {
    const res = storage.tickets.removeOutdated();
    windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('tickets:exportCode', (_event, payload) => storage.tickets.exportCode(payload));
  handle('tickets:importCode', (_event, payload) => {
    const res = storage.tickets.importCode(payload);
    if (res.ok) windowManager.broadcast('tickets:changed');
    return res;
  });
  on('tickets:open', (_event, ticketId) => {
    windowManager.openMiniWindow(ticketId);
  });
  on('tickets:openAll', () => {
    for (const t of storage.tickets.list()) {
      windowManager.openMiniWindow(t.id);
    }
  });
  handle('recommend:usage-today', () => storage.history.methodsUsedToday());

  // ---- 5. IRCTC local CRUD (verify/verifyAndAdd fail closed) ----
  handle('irctc:list', () => storage.irctc.list());
  handle('irctc:listActive', () => storage.irctc.listActive());
  handle('irctc:get', (_event, id) => storage.irctc.get(id));
  handle('irctc:create', (_event, data) => {
    const res = storage.irctc.create(data);
    windowManager.broadcast('irctc:changed');
    return res;
  });
  handle('irctc:update', (_event, payload) => {
    const res = storage.irctc.update(payload || {});
    windowManager.broadcast('irctc:changed');
    return res;
  });
  handle('irctc:remove', (_event, id) => {
    const res = storage.irctc.remove(id);
    windowManager.broadcast('irctc:changed');
    return res;
  });
  handle('irctc:removeMany', (_event, ids) => {
    const res = storage.irctc.removeMany(ids);
    windowManager.broadcast('irctc:changed');
    return res;
  });
  handle('irctc:removeInactive', () => {
    const res = storage.irctc.removeInactive();
    windowManager.broadcast('irctc:changed');
    return res;
  });
  handle('irctc:bulkImport', (_event, items) => {
    const res = storage.irctc.bulkImport(items);
    windowManager.broadcast('irctc:changed');
    return res;
  });
  handle('irctc:verify', () => notRecovered('irctc:verify', 'live IRCTC credential verification'));
  handle('irctc:verifyAndAdd', () => notRecovered('irctc:verifyAndAdd', 'live IRCTC credential verification'));

  // ---- 6. Banks (local CRUD) ----
  handle('banks:list', () => storage.banks.list());
  handle('banks:listActive', () => storage.banks.listActive());
  handle('banks:get', (_event, id) => storage.banks.get(id));
  handle('banks:create', (_event, data) => {
    const res = storage.banks.create(data);
    windowManager.broadcast('banks:changed');
    return res;
  });
  handle('banks:update', (_event, payload) => {
    const res = storage.banks.update(payload || {});
    windowManager.broadcast('banks:changed');
    return res;
  });
  handle('banks:remove', (_event, id) => {
    const res = storage.banks.remove(id);
    windowManager.broadcast('banks:changed');
    return res;
  });

  // ---- 7. Proxies (local CRUD; proxies:test fails closed) ----
  handle('proxies:list', () => storage.proxies.list());
  handle('proxies:active', () => storage.proxies.active());
  handle('proxies:create', (_event, data) => {
    const res = storage.proxies.create(data);
    windowManager.broadcast('proxies:changed');
    return res;
  });
  handle('proxies:update', (_event, payload) => {
    const res = storage.proxies.update(payload || {});
    windowManager.broadcast('proxies:changed');
    return res;
  });
  handle('proxies:remove', (_event, id) => {
    const res = storage.proxies.remove(id);
    windowManager.broadcast('proxies:changed');
    return res;
  });
  handle('proxies:test', () => notRecovered('proxies:test', 'live proxy connectivity check'));

  // ---- 8. History ----
  handle('history:list', (_event, filter) => storage.history.list(filter));
  handle('history:get', (_event, id) => storage.history.get(id));
  handle('history:remove', (_event, id) => storage.history.remove(id));
  handle('history:removeAll', () => storage.history.removeAll());
  handle('history:countsByIrctcId', () => storage.history.countsByIrctcId());
  handle('history:getPendingFilter', () => windowManager.consumePendingHistoryFilter());
  on('history:open', (_event, filter) => {
    if (filter) windowManager.setPendingHistoryFilter(filter);
    windowManager.openWindow('history', 'history', { width: 960, height: 680 });
  });
  on('history:close', (event) => windowManager.closeByWebContents(event.sender));

  // ---- 9. Data export/import ----
  handle('data:exportCounts', () => storage.data.exportCounts());
  handle('data:export', (_event, payload) => storage.data.exportData(payload));
  handle('data:pickImportFile', async () => {
    if (!dialog || typeof dialog.showOpenDialog !== 'function') {
      return { canceled: true, filePaths: [] };
    }
    return dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'Bingo Backup', extensions: ['json', 'bingo'] }],
    });
  });
  handle('data:importPreview', (_event, payload) => storage.data.importPreview(payload));
  handle('data:import', (_event, payload) => {
    const res = storage.data.importData(payload);
    if (res.ok) {
      windowManager.broadcast('tickets:changed');
      windowManager.broadcast('irctc:changed');
      windowManager.broadcast('banks:changed');
      windowManager.broadcast('proxies:changed');
    }
    return res;
  });

  // ---- 10. Trains & Stations local catalog ----
  handle('trains:catalog-search', (_event, query) => catalog.catalogSearchTrains(query));
  handle('trains:by-number', (_event, num) => catalog.getTrainByNumber(num));
  handle('trains:list', () => notRecovered('trains:list', 'live train-between-stations schedule'));
  handle('trains:route', () => notRecovered('trains:route', 'live train route lookup'));
  handle('trains:run-days', () => notRecovered('trains:run-days', 'live train run-days lookup'));
  handle('trains:availability', () => notRecovered('trains:availability', 'live IRCTC seat availability'));

  // ---- 11. Window navigation & Mini controls ----
  on('toolbar:action', (_event, action) => {
    const map = {
      tickets: ['tickets', 'tickets', { width: 1000, height: 700 }],
      newTicket: ['newTicket', 'new-ticket', { width: 860, height: 720 }],
      'new-ticket': ['newTicket', 'new-ticket', { width: 860, height: 720 }],
      openTicket: ['openTicket', 'open-ticket', { width: 900, height: 680 }],
      'open-ticket': ['openTicket', 'open-ticket', { width: 900, height: 680 }],
      history: ['history', 'history', { width: 960, height: 680 }],
      profile: ['profile', 'profile', { width: 900, height: 680 }],
      'browser-profile': ['profile', 'profile', { width: 900, height: 680 }],
      payment: ['payment', 'payment', { width: 900, height: 680 }],
      proxy: ['proxy', 'proxy', { width: 860, height: 640 }],
      tokens: ['tokens', 'tokens', { width: 760, height: 620 }],
      transfer: ['transfer', 'transfer', { width: 760, height: 580 }],
      pnrAi: ['pnrAi', 'pnr-ai', { width: 900, height: 720 }],
      'pnr-ai': ['pnrAi', 'pnr-ai', { width: 900, height: 720 }],
    };
    const spec = map[action];
    if (spec) windowManager.openWindow(spec[0], spec[1], spec[2]);
  });
  on('toolbar:setIgnoreMouse', (event, ignore) => {
    for (const win of windowManager.windows.values()) {
      if (win && !win.isDestroyed() && win.webContents === event.sender && typeof win.setIgnoreMouseEvents === 'function') {
        win.setIgnoreMouseEvents(Boolean(ignore), { forward: true });
      }
    }
  });

  handle('newTicket:getEditTarget', () => {
    const id = windowManager.consumePendingEditTicketId();
    return id ? storage.tickets.get(id) : null;
  });
  on('newTicket:close', (event) => windowManager.closeByWebContents(event.sender));
  on('newTicket:saved', () => {
    windowManager.broadcast('tickets:changed');
    windowManager.closeWindow('newTicket');
  });

  on('openTicket:close', (event) => windowManager.closeByWebContents(event.sender));
  on('openTicket:edit', (_event, ticketId) => {
    windowManager.setPendingEditTicketId(ticketId);
    windowManager.openWindow('newTicket', 'new-ticket', { width: 860, height: 720 });
  });
  on('openTicket:openHistory', () => {
    windowManager.openWindow('history', 'history', { width: 960, height: 680 });
  });
  handle('openTicket:checkAvailability', () => notRecovered('openTicket:checkAvailability', 'live IRCTC availability'));

  handle('mini:getTicket', (event) => {
    const id = windowManager.getMiniTicketId(event.sender);
    return id ? storage.tickets.get(id) : null;
  });
  on('mini:close', (event) => windowManager.closeByWebContents(event.sender));
  on('mini:setHeight', (event, h) => windowManager.setMiniHeight(event.sender, h));
  handle('mini:set-irctc', (_event, { ticketId, slot, irctcId } = {}) => {
    const ticket = storage.tickets.get(ticketId);
    if (!ticket) return { ok: false, error: 'Ticket not found' };
    const slots = { ...(ticket.irctcSlots || {}), [slot || 1]: irctcId || null };
    const res = storage.tickets.update({ id: ticketId, data: { irctcSlots: slots } });
    windowManager.broadcast('tickets:changed');
    return res;
  });
  handle('mini:pair', () => notRecovered('mini:pair', 'mobile companion pairing'));

  on('payment:close', (event) => windowManager.closeByWebContents(event.sender));
  on('profile:close', (event) => windowManager.closeByWebContents(event.sender));
  on('proxy:close', (event) => windowManager.closeByWebContents(event.sender));
  on('transfer:close', (event) => windowManager.closeByWebContents(event.sender));
  on('pnr:close', (event) => windowManager.closeByWebContents(event.sender));
  handle('pnr:get-data', () => notRecovered('pnr:get-data', 'PNR status lookup'));
  handle('pnr:preview', () => notRecovered('pnr:preview', 'PNR ticket preview'));

  on('pnr-ai:open', () => windowManager.openWindow('pnrAi', 'pnr-ai', { width: 900, height: 720 }));
  on('pnr-ai:close', (event) => windowManager.closeByWebContents(event.sender));
  handle('pnr-ai:open-ticket-pdf', () => notRecovered('pnr-ai:open-ticket-pdf', 'PDF ticket generation'));

  on('premium-pass:open', () => windowManager.openWindow('premiumPass', 'premium-pass', { width: 520, height: 640 }));
  on('premium-pass:close', (event) => windowManager.closeByWebContents(event.sender));
  on('premium-pass:resize', (_event, dims) => windowManager.resizeWindow('premiumPass', dims));

  on('tokens:open', () => windowManager.openWindow('tokens', 'tokens', { width: 760, height: 620 }));
  on('tokens:close', (event) => windowManager.closeByWebContents(event.sender));

  on('news:acknowledged', () => storage.settings.acknowledgeNews());
  handle('news:get', () => notRecovered('news:get', 'remote news feed'));

  // ---- 12. Unresolved Security / Auth / External Domains (Fail-Closed) ----
  handle('license:validate', () => ({
    valid: false,
    ...notRecovered('license:validate', 'license server & jose verification'),
  }));
  handle('license:resetKey', () => notRecovered('license:resetKey', 'license server'));
  handle('license:getRemembered', () => ({ ok: false, key: null, remember: false, ...notRecovered('license:getRemembered') }));
  handle('license:setRemembered', () => notRecovered('license:setRemembered', 'encrypted license storage'));
  on('license:accepted', () => {
    // Fail-closed: do not bypass license gate silently.
  });
  on('license:resize', (_event, dims) => windowManager.resizeWindow('license', dims));

  handle('vault:status', () => ({ configured: false, unlocked: false, ...notRecovered('vault:status', 'encrypted credential vault') }));
  handle('vault:set', () => notRecovered('vault:set', 'encrypted credential vault'));
  handle('vault:unlock', () => notRecovered('vault:unlock', 'encrypted credential vault'));
  handle('vault:reset', () => notRecovered('vault:reset', 'encrypted credential vault'));
  on('vault:proceed', () => {});
  on('vault:back', (event) => windowManager.closeByWebContents(event.sender));
  on('vault:resize', (_event, dims) => windowManager.resizeWindow('vault', dims));

  handle('daily-pass:status', () => notRecovered('daily-pass:status', 'daily pass server'));
  handle('daily-pass:full-status', () => notRecovered('daily-pass:full-status', 'daily pass server'));
  handle('daily-pass:order', () => notRecovered('daily-pass:order', 'daily pass payment'));
  handle('daily-pass:order-status', () => notRecovered('daily-pass:order-status', 'daily pass payment'));
  on('daily-pass:changed', () => windowManager.broadcast('daily-pass:changed'));

  handle('ai:credits', () => notRecovered('ai:credits', 'PNR AI backend'));
  handle('ai:chat', () => notRecovered('ai:chat', 'PNR AI backend'));
  handle('ai:parse', () => notRecovered('ai:parse', 'PNR AI backend'));
  handle('ai:agent', () => notRecovered('ai:agent', 'PNR AI backend'));

  handle('browser:cleanProfiles', () => notRecovered('browser:cleanProfiles', 'Cleaner.exe orchestration'));

  for (const ch of [
    'freecharge:banks',
    'freecharge:list',
    'freecharge:remove',
    'freecharge:sendLoginOtp',
    'freecharge:verifyLoginOtp',
    'freecharge:verifyDeviceOtp',
    'freecharge:finishRegistration',
    'freecharge:linkBank',
    'freecharge:selectAccount',
    'freecharge:checkBalance',
    'freecharge:savedBalance',
    'freecharge:cancel',
  ]) {
    handle(ch, () => notRecovered(ch, 'Freecharge UPI integration'));
  }

  handle('session:recording', () => notRecovered('session:recording', 'rrweb session upload (disabled)'));

  for (const ch of [
    'tokens:status',
    'tokens:check-extension',
    'tokens:launch-chrome',
    'tokens:clear',
    'tokens:download-extension',
  ]) {
    handle(ch, () => notRecovered(ch, 'Chrome extension token capture'));
  }

  for (const ch of [
    'web3:profile-exists',
    'web5:profile-exists',
    'web7:profile-exists',
    'web6:browser-info',
    'web6:download',
    'web2:warmupStatus',
  ]) {
    handle(ch, () => notRecovered(ch, 'browser automation engine'));
  }

  for (const ch of [
    'app:tokenStatus',
    'app:checkTokens',
    'app:clearTokens',
    'app:start',
    'app:pairInfo',
    'app:pairStatus',
    'app:unpair',
  ]) {
    handle(ch, () => notRecovered(ch, 'mobile companion app integration'));
  }

  for (const ch of [
    'booking:start',
    'booking:stop',
    'booking:status',
    'booking:confirm-fare',
    'booking:choose-gateway',
    'booking:confirm-date',
    'booking:submit-captcha',
    'booking:manual-login-done',
    'booking:resend-otp',
    'booking:cancel-qr',
    'booking:confirm-pair-qr',
  ]) {
    handle(ch, () => notRecovered(ch, 'IRCTC live booking engine'));
  }

  handle('bridge:state', () => notRecovered('bridge:state', 'WS/local bridge'));

  return {
    registeredInvokeChannels,
    registeredSendChannels,
    totalHandlers: registeredInvokeChannels.length + registeredSendChannels.length,
  };
}

module.exports = {
  registerAllIpcHandlers,
  notRecovered,
};
