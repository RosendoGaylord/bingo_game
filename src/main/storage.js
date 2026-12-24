/**
 * Local persistent storage service for Bingo Game v7.0.2 (reconstructed shell).
 * Uses atomic JSON persistence in userData and optionally probes better-sqlite3
 * availability without failing when native bindings are absent.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function makeId(prefix = 'id') {
  return `${prefix}_${crypto.randomBytes(6).toString('hex')}`;
}

function nowIso() {
  return new Date().toISOString();
}

function defaultState() {
  return {
    version: 1,
    settings: {
      fastMode: false,
      newsAcknowledgedAt: null,
    },
    tickets: [],
    irctc: [],
    banks: [],
    proxies: [],
    history: [],
  };
}

function probeSqlite() {
  try {
    const BetterSqlite3 = require('better-sqlite3');
    return { available: typeof BetterSqlite3 === 'function', error: null };
  } catch (err) {
    return { available: false, error: err.message };
  }
}

function createStorage(userDataDir) {
  const baseDir = userDataDir || path.join(process.cwd(), '.bingo-userdata');
  const dbFile = path.join(baseDir, 'bingo-recovery.json');
  const sqliteStatus = probeSqlite();

  let state = defaultState();

  function ensureDir() {
    fs.mkdirSync(baseDir, { recursive: true });
  }

  function load() {
    ensureDir();
    if (!fs.existsSync(dbFile)) {
      state = defaultState();
      save();
      return state;
    }
    try {
      const raw = fs.readFileSync(dbFile, 'utf8');
      const parsed = JSON.parse(raw);
      state = {
        ...defaultState(),
        ...parsed,
        settings: {
          ...defaultState().settings,
          ...(parsed.settings || {}),
        },
      };
    } catch {
      state = defaultState();
    }
    return state;
  }

  function save() {
    ensureDir();
    const tmpFile = `${dbFile}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf8');
    fs.renameSync(tmpFile, dbFile);
  }

  load();

  // ---- Tickets ----
  const tickets = {
    list() {
      return [...state.tickets];
    },
    get(id) {
      return state.tickets.find((t) => t.id === id) || null;
    },
    create(data) {
      const item = {
        ...(data || {}),
        id: data?.id || makeId('tkt'),
        createdAt: data?.createdAt || nowIso(),
        updatedAt: nowIso(),
      };
      state.tickets.push(item);
      save();
      return { ok: true, ticket: item };
    },
    duplicate(id) {
      const orig = state.tickets.find((t) => t.id === id);
      if (!orig) return { ok: false, error: 'Ticket not found' };
      const copy = {
        ...JSON.parse(JSON.stringify(orig)),
        id: makeId('tkt'),
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      state.tickets.push(copy);
      save();
      return { ok: true, ticket: copy };
    },
    update({ id, data }) {
      const idx = state.tickets.findIndex((t) => t.id === id);
      if (idx === -1) return { ok: false, error: 'Ticket not found' };
      state.tickets[idx] = {
        ...state.tickets[idx],
        ...(data || {}),
        id,
        updatedAt: nowIso(),
      };
      save();
      return { ok: true, ticket: state.tickets[idx] };
    },
    remove(id) {
      const before = state.tickets.length;
      state.tickets = state.tickets.filter((t) => t.id !== id);
      save();
      return { ok: true, removed: before - state.tickets.length };
    },
    removeAll() {
      const removed = state.tickets.length;
      state.tickets = [];
      save();
      return { ok: true, removed };
    },
    removeOutdated() {
      const today = new Date().toISOString().slice(0, 10);
      const before = state.tickets.length;
      state.tickets = state.tickets.filter((t) => {
        const jDate = String(t.journeyDate || t.date || '');
        if (!/^\d{4}-\d{2}-\d{2}/.test(jDate)) return true;
        return jDate.slice(0, 10) >= today;
      });
      save();
      return { ok: true, removed: before - state.tickets.length };
    },
    exportCode({ ids } = {}) {
      const selected = Array.isArray(ids) && ids.length > 0
        ? state.tickets.filter((t) => ids.includes(t.id))
        : state.tickets;
      const payload = JSON.stringify({ v: 1, tickets: selected });
      const code = Buffer.from(payload, 'utf8').toString('base64');
      return { ok: true, code, count: selected.length };
    },
    importCode({ code } = {}) {
      try {
        const raw = Buffer.from(String(code || '').trim(), 'base64').toString('utf8');
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed?.tickets) ? parsed.tickets : [];
        let imported = 0;
        for (const t of list) {
          state.tickets.push({
            ...t,
            id: makeId('tkt'),
            createdAt: nowIso(),
            updatedAt: nowIso(),
          });
          imported += 1;
        }
        save();
        return { ok: true, imported };
      } catch (err) {
        return { ok: false, error: `Invalid ticket code: ${err.message}` };
      }
    },
  };

  // ---- IRCTC Accounts (Local CRUD only) ----
  const irctc = {
    list() {
      return [...state.irctc];
    },
    listActive() {
      return state.irctc.filter((a) => a.active !== false && a.status !== 'inactive');
    },
    get(id) {
      return state.irctc.find((a) => a.id === id) || null;
    },
    create(data) {
      const item = {
        active: true,
        ...(data || {}),
        id: data?.id || makeId('irctc'),
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      state.irctc.push(item);
      save();
      return { ok: true, account: item };
    },
    update({ id, data }) {
      const idx = state.irctc.findIndex((a) => a.id === id);
      if (idx === -1) return { ok: false, error: 'IRCTC account not found' };
      state.irctc[idx] = {
        ...state.irctc[idx],
        ...(data || {}),
        id,
        updatedAt: nowIso(),
      };
      save();
      return { ok: true, account: state.irctc[idx] };
    },
    remove(id) {
      const before = state.irctc.length;
      state.irctc = state.irctc.filter((a) => a.id !== id);
      save();
      return { ok: true, removed: before - state.irctc.length };
    },
    removeMany(ids) {
      const idSet = new Set(Array.isArray(ids) ? ids : []);
      const before = state.irctc.length;
      state.irctc = state.irctc.filter((a) => !idSet.has(a.id));
      save();
      return { ok: true, removed: before - state.irctc.length };
    },
    removeInactive() {
      const before = state.irctc.length;
      state.irctc = state.irctc.filter((a) => a.active !== false && a.status !== 'inactive');
      save();
      return { ok: true, removed: before - state.irctc.length };
    },
    bulkImport(items) {
      const list = Array.isArray(items) ? items : [];
      let added = 0;
      for (const item of list) {
        if (!item || !item.username) continue;
        state.irctc.push({
          active: true,
          ...item,
          id: makeId('irctc'),
          createdAt: nowIso(),
          updatedAt: nowIso(),
        });
        added += 1;
      }
      save();
      return { ok: true, added };
    },
  };

  // ---- Banks ----
  const banks = {
    list() {
      return [...state.banks];
    },
    listActive() {
      return state.banks.filter((b) => b.active !== false);
    },
    get(id) {
      return state.banks.find((b) => b.id === id) || null;
    },
    create(data) {
      const item = {
        active: true,
        ...(data || {}),
        id: data?.id || makeId('bank'),
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      state.banks.push(item);
      save();
      return { ok: true, bank: item };
    },
    update({ id, data }) {
      const idx = state.banks.findIndex((b) => b.id === id);
      if (idx === -1) return { ok: false, error: 'Bank entry not found' };
      state.banks[idx] = {
        ...state.banks[idx],
        ...(data || {}),
        id,
        updatedAt: nowIso(),
      };
      save();
      return { ok: true, bank: state.banks[idx] };
    },
    remove(id) {
      const before = state.banks.length;
      state.banks = state.banks.filter((b) => b.id !== id);
      save();
      return { ok: true, removed: before - state.banks.length };
    },
  };

  // ---- Proxies (Local CRUD only) ----
  const proxies = {
    list() {
      return [...state.proxies];
    },
    active() {
      return state.proxies.filter((p) => p.active !== false);
    },
    create(data) {
      const item = {
        active: true,
        ...(data || {}),
        id: data?.id || makeId('proxy'),
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      state.proxies.push(item);
      save();
      return { ok: true, proxy: item };
    },
    update(payload) {
      const id = payload?.id;
      const idx = state.proxies.findIndex((p) => p.id === id);
      if (idx === -1) return { ok: false, error: 'Proxy not found' };
      const rest = { ...(payload || {}) };
      delete rest.id;
      state.proxies[idx] = {
        ...state.proxies[idx],
        ...rest,
        id,
        updatedAt: nowIso(),
      };
      save();
      return { ok: true, proxy: state.proxies[idx] };
    },
    remove(id) {
      const before = state.proxies.length;
      state.proxies = state.proxies.filter((p) => p.id !== id);
      save();
      return { ok: true, removed: before - state.proxies.length };
    },
  };

  // ---- History ----
  const history = {
    list(filter) {
      if (!filter) return [...state.history];
      return state.history.filter((h) => {
        if (filter.irctcId && h.irctcId !== filter.irctcId) return false;
        if (filter.status && h.status !== filter.status) return false;
        return true;
      });
    },
    get(id) {
      return state.history.find((h) => h.id === id) || null;
    },
    remove(id) {
      const before = state.history.length;
      state.history = state.history.filter((h) => h.id !== id);
      save();
      return { ok: true, removed: before - state.history.length };
    },
    removeAll() {
      const removed = state.history.length;
      state.history = [];
      save();
      return { ok: true, removed };
    },
    countsByIrctcId() {
      const counts = {};
      for (const h of state.history) {
        if (h.irctcId) {
          counts[h.irctcId] = (counts[h.irctcId] || 0) + 1;
        }
      }
      return counts;
    },
    methodsUsedToday() {
      const today = new Date().toISOString().slice(0, 10);
      const counts = {};
      for (const h of state.history) {
        if (String(h.createdAt || '').startsWith(today) && h.method) {
          counts[h.method] = (counts[h.method] || 0) + 1;
        }
      }
      return counts;
    },
  };

  // ---- Settings ----
  const settings = {
    get() {
      return { ...state.settings };
    },
    setFastMode(enabled) {
      state.settings.fastMode = enabled === true;
      save();
      return { ok: true, settings: { ...state.settings } };
    },
    acknowledgeNews() {
      state.settings.newsAcknowledgedAt = nowIso();
      save();
      return { ok: true };
    },
  };

  // ---- Data Export / Import ----
  function encryptBackup(plainObj, password) {
    const json = JSON.stringify(plainObj);
    if (!password) {
      return JSON.stringify({ format: 'bingo-backup-plain-v1', payload: plainObj }, null, 2);
    }
    const salt = crypto.randomBytes(16);
    const iv = crypto.randomBytes(12);
    const key = crypto.pbkdf2Sync(String(password), salt, 100000, 32, 'sha256');
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const encrypted = Buffer.concat([cipher.update(json, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return JSON.stringify({
      format: 'bingo-backup-enc-v1',
      salt: salt.toString('base64'),
      iv: iv.toString('base64'),
      tag: tag.toString('base64'),
      data: encrypted.toString('base64'),
    });
  }

  function decryptBackup(rawText, password) {
    const parsed = JSON.parse(rawText);
    if (parsed.format === 'bingo-backup-plain-v1') {
      return parsed.payload;
    }
    if (parsed.format === 'bingo-backup-enc-v1') {
      if (!password) throw new Error('Password required for encrypted backup');
      const salt = Buffer.from(parsed.salt, 'base64');
      const iv = Buffer.from(parsed.iv, 'base64');
      const tag = Buffer.from(parsed.tag, 'base64');
      const data = Buffer.from(parsed.data, 'base64');
      const key = crypto.pbkdf2Sync(String(password), salt, 100000, 32, 'sha256');
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(tag);
      const decrypted = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
      return JSON.parse(decrypted);
    }
    throw new Error('Unsupported backup format');
  }

  const data = {
    exportCounts() {
      return {
        tickets: state.tickets.length,
        irctc: state.irctc.length,
        banks: state.banks.length,
        proxies: state.proxies.length,
        history: state.history.length,
      };
    },
    exportData({ password, targetPath } = {}) {
      const bundle = {
        tickets: state.tickets,
        irctc: state.irctc,
        banks: state.banks,
        proxies: state.proxies,
        history: state.history,
        settings: state.settings,
      };
      const serialized = encryptBackup(bundle, password);
      const outPath = targetPath || path.join(baseDir, `bingo-backup-${Date.now()}.json`);
      ensureDir();
      fs.writeFileSync(outPath, serialized, 'utf8');
      return { ok: true, filePath: outPath, counts: data.exportCounts() };
    },
    importPreview({ filePath, password } = {}) {
      try {
        if (!filePath || !fs.existsSync(filePath)) {
          return { ok: false, error: 'Backup file not found' };
        }
        const payload = decryptBackup(fs.readFileSync(filePath, 'utf8'), password);
        return {
          ok: true,
          counts: {
            tickets: Array.isArray(payload.tickets) ? payload.tickets.length : 0,
            irctc: Array.isArray(payload.irctc) ? payload.irctc.length : 0,
            banks: Array.isArray(payload.banks) ? payload.banks.length : 0,
            proxies: Array.isArray(payload.proxies) ? payload.proxies.length : 0,
            history: Array.isArray(payload.history) ? payload.history.length : 0,
          },
        };
      } catch (err) {
        return { ok: false, error: err.message };
      }
    },
    importData({ filePath, password, mode = 'merge' } = {}) {
      try {
        if (!filePath || !fs.existsSync(filePath)) {
          return { ok: false, error: 'Backup file not found' };
        }
        const payload = decryptBackup(fs.readFileSync(filePath, 'utf8'), password);
        if (mode === 'replace') {
          state.tickets = Array.isArray(payload.tickets) ? payload.tickets : [];
          state.irctc = Array.isArray(payload.irctc) ? payload.irctc : [];
          state.banks = Array.isArray(payload.banks) ? payload.banks : [];
          state.proxies = Array.isArray(payload.proxies) ? payload.proxies : [];
          state.history = Array.isArray(payload.history) ? payload.history : [];
        } else {
          if (Array.isArray(payload.tickets)) state.tickets.push(...payload.tickets);
          if (Array.isArray(payload.irctc)) state.irctc.push(...payload.irctc);
          if (Array.isArray(payload.banks)) state.banks.push(...payload.banks);
          if (Array.isArray(payload.proxies)) state.proxies.push(...payload.proxies);
          if (Array.isArray(payload.history)) state.history.push(...payload.history);
        }
        save();
        return { ok: true, counts: data.exportCounts() };
      } catch (err) {
        return { ok: false, error: err.message };
      }
    },
  };

  return {
    dbFile,
    sqliteStatus,
    tickets,
    irctc,
    banks,
    proxies,
    history,
    settings,
    data,
  };
}

module.exports = {
  createStorage,
  probeSqlite,
};
