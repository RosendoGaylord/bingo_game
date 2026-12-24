/**
 * Reconstructed shared helper utilities and constants for PNR AI (Bingo Game v7.0.2).
 * Evidence: recovery/deobfuscated/dist-renderer/assets/pnr-ai-BZ7Hy7OG.js (lines 8-444, 483-592)
 */

export const WELCOME_MESSAGE =
  'Hi, I\'m PNR AI 👋 - ask me anything about Tatkal timing, quotas, classes or fares. Or just describe a booking (e.g. "Chhapra to New Delhi tomorrow, SL tatkal, Ravi 34 M") and I\'ll fill in the ticket with you.';

export const ALL_CLASSES = ['SL', '3A', '2A', '1A', '3E', 'CC', 'EC', '2S', 'FC'];

export const QUOTA_CHOICES = [
  ['TQ', 'Tatkal'],
  ['PT', 'Premium Tatkal'],
  ['GN', 'General'],
  ['LD', 'Ladies'],
  ['SS', 'Lower / Sr. Citizen'],
];

export const SLASH_COMMANDS = [
  { cmd: '/newform', aliases: ['/new'], label: 'New form - create a ticket', run: 'new-form' },
  { cmd: '/book-saved', label: 'Book a saved ticket (premium)', run: 'book-saved' },
  { cmd: '/clear', label: 'Clear the chat', run: 'clear' },
  { cmd: '/help', label: 'What can PNR AI do?', run: 'help' },
];

export const QUICK_CHIPS = [
  { label: 'New form', action: 'new-form' },
  { label: 'New ID', action: 'add-id' },
];

export const HELP_TEXT =
  'I can help three ways:\n' +
  '• Chat - ask about Tatkal timing, quotas, classes, fares or payment.\n' +
  '• New form - tap New form (or type /newform), then enter your booking details and I\'ll fill in the ticket and save it.\n' +
  '• Describe a booking - e.g. "Chhapra to New Delhi tomorrow, SL tatkal, Ravi 34 M" and I\'ll fill it in.\n\n' +
  'Type "/" to see commands.';

export const DEMO_BOOKED_SAMPLE = {
  pnr: '2459129736',
  amount: 31.8,
  method: 'app',
  backend: true,
  direct: false,
  android: false,
  paymentMethod: 'IPAYQR',
  bookedAt: new Date().toISOString(),
  slotIp: false,
  ptr: false,
  booking: { trainName: 'VISWABHARTI PSG' },
  ticketName: 'bwn_khana_rajan',
};

export const DEMO_TICKET_SAMPLE = {
  from_code: 'BWN',
  to_code: 'KAN',
  train_number: '53047',
  travel_class: '2S',
  quota: 'TQ',
  journey_date: '2026-11-30',
  passengers: [{ name: 'Rajan', age: 32, gender: 'M' }],
};

let stationCache = null;

export async function loadPnrAiStations() {
  if (stationCache) return stationCache;
  try {
    const raw = await (await fetch('./data/stations.json')).json();
    stationCache = (raw || [])
      .filter((s) => s && s.code && s.name)
      .map((s) => ({
        code: String(s.code).toUpperCase(),
        name: String(s.name),
        up: String(s.name).toUpperCase(),
      }));
  } catch {
    stationCache = [];
  }
  return stationCache;
}

export function searchPnrAiStations(stations, query, limit = 6) {
  const q = String(query || '').trim().toUpperCase();
  if (!q) return [];
  const exact = [];
  const codePrefix = [];
  const namePrefix = [];
  const contains = [];
  for (const s of stations) {
    if (s.code === q || s.up === q) exact.push(s);
    else if (s.code.startsWith(q)) codePrefix.push(s);
    else if (s.up.startsWith(q)) namePrefix.push(s);
    else if (`${s.code} ${s.up}`.includes(q)) contains.push(s);
  }
  return [...exact, ...codePrefix, ...namePrefix, ...contains].slice(0, limit);
}

export function fuzzyMatchStations(stations, query, limit = 6) {
  const clean = String(query || '').toUpperCase().replace(/[^A-Z]/g, '');
  if (clean.length < 3) return [];
  const hits = [];
  for (const st of stations) {
    const letters = st.up.replace(/[^A-Z]/g, '');
    if (!letters || letters[0] !== clean[0]) continue;
    let pos = 0;
    let last = 0;
    let matched = true;
    for (let i = 0; i < clean.length; i++) {
      const idx = letters.indexOf(clean[i], pos);
      if (idx < 0) {
        matched = false;
        break;
      }
      pos = idx + 1;
      last = idx;
    }
    if (!matched) continue;
    const firstWord = st.up.split(/[^A-Z]+/)[0] || '';
    hits.push({
      s: st,
      score: last + 1 - clean.length + (last < firstWord.length ? 0 : 5) + letters.length * 0.02,
    });
  }
  return hits
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((h) => h.s);
}

export async function resolveStationQuery(query) {
  const stations = await loadPnrAiStations();
  const up = String(query || '').trim().toUpperCase();
  const matches = searchPnrAiStations(stations, query, 6);
  const exact = matches.find((s) => s.code === up || s.up === up);
  if (exact) return { resolved: { code: exact.code, name: exact.name } };
  if (matches.length === 1) return { resolved: { code: matches[0].code, name: matches[0].name } };
  if (matches.length === 0) return { none: true };
  return { candidates: matches.map((s) => ({ code: s.code, name: s.name })) };
}

export function formatLocalDateISO(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function todayLocalISO() {
  return formatLocalDateISO(new Date());
}

export function offsetLocalISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return formatLocalDateISO(d);
}

export function normalizeDateString(raw) {
  const s = String(raw || '').trim();
  let m;
  if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s))) {
    return `${m[1]}-${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}`;
  }
  if ((m = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})$/.exec(s))) {
    let [, d, mo, y] = m;
    if (y.length === 2) y = `20${y}`;
    return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }
  return null;
}

export function applyExplicitDateFromText(draft, text) {
  const m = /\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})\b/.exec(String(text || ''));
  const iso = m ? normalizeDateString(m[0]) : null;
  return iso ? { ...(draft || {}), date: iso } : draft;
}

export function parseProxyString(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  const parts = [];
  let rest = s.replace(/^[a-z0-9]+:\/\//i, '');
  const atIdx = rest.lastIndexOf('@');
  if (atIdx > 0) {
    const [user, ...passParts] = rest.slice(0, atIdx).split(':');
    const [host, port] = rest.slice(atIdx + 1).split(':');
    return {
      host: (host || '').trim(),
      port: (port || '').trim(),
      username: (user || '').trim(),
      password: passParts.join(':'),
    };
  }
  for (let i = 0; i < 3; i++) {
    const idx = rest.indexOf(':');
    if (idx === -1) {
      parts.push(rest);
      rest = '';
      break;
    }
    parts.push(rest.slice(0, idx));
    rest = rest.slice(idx + 1);
  }
  if (rest) parts.push(rest);
  const [host, port, username = '', password = ''] = parts;
  return {
    host: (host || '').trim(),
    port: (port || '').trim(),
    username: username.trim(),
    password,
  };
}

export const QR_GATEWAYS = ['PHONEPEQR', 'RAZORPAYQR', 'RAZORPAYUPI', 'PAYTMQR', 'PAYTMUPI', 'IPPAYUPI', 'IPAYQR'];
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function parseRunDaysList(daysOfRun) {
  if (!/^[01]{7}$/.test(String(daysOfRun || ''))) return null;
  return WEEKDAYS.filter((_, i) => String(daysOfRun)[i] === '1');
}

export const BOOKING_METHODS = [
  ['web', 'Web 1 (Chrome)'],
  ['web2', 'Web 2 (Edge)'],
  ['web3', 'Web 3 (Brave)'],
  ['web4', 'Web 4 (Firefox)'],
  ['web5', 'Web 5 (Opera)'],
  ['web6', 'Web 6 (Comet)'],
  ['web7', 'Web 7 (Opera GX)'],
  ['app', 'App Token'],
  ['direct_app', 'App Phone'],
  ['nb', 'Ghost (no browser)'],
  ['app_backend', 'App Premium'],
  ['app_android', 'Android'],
  ['disha', 'TLS'],
];

const BROWSER_LABELS = {
  chrome: 'Chrome (Web)',
  edge: 'Edge (Web 2)',
  brave: 'Brave (Web 3)',
  opera: 'Opera (Web 5)',
  comet: 'Comet (Web 6)',
};

export function cleanBrowserPrompt(browserKey, mode) {
  const name = BROWSER_LABELS[browserKey];
  const note =
    browserKey === 'brave'
      ? ' Any open Brave booking windows will close (Web 3 restarts automatically).'
      : browserKey === 'opera'
        ? ' Any open Opera booking windows will close (Web 5 restarts automatically).'
        : browserKey === 'comet'
          ? ' Any open Comet booking windows will close (Web 6 re-launches on the next booking). Google Chrome is NOT affected.'
          : browserKey === 'edge'
            ? ' This CLOSES all open Edge windows.'
            : '';
  const isEdge = browserKey === 'edge';
  if (mode === 'profile') {
    return {
      title: `Clean ${name} profile?`,
      yes: 'Delete profile',
      detail: `This deletes the whole ${name} ${isEdge ? 'User Data (ALL Edge profiles - bookmarks, passwords, logins)' : 'booking profile - your saved login is removed'}, so the next booking starts cold (fresh login + warmup). Only do this if clearing the cache didn't help.${note}`,
    };
  }
  return {
    title: `Clean ${name} cache?`,
    yes: 'Clear cache',
    detail: `${isEdge ? 'This clears ALL Edge browsing data - cache, history AND cookies/site storage. Use this to fix the "client IP / 510" block (it wipes the poisoned Akamai _abck). You\'ll be logged out of sites in Edge.' : 'This clears cached data and history to fix stale pages and free space. Your saved login is kept - safe to use if a page looks stale.'}${note}`,
  };
}

const AC_CLASSES = ['1A', '2A', '3A', '3E', 'CC', 'EC'];

export function tatkalOpenTimeForClass(cls) {
  return AC_CLASSES.includes(String(cls || '').toUpperCase()) ? '10:00' : '11:00';
}

export function addDaysLocalISO(iso, delta) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + delta);
  return formatLocalDateISO(d);
}

export function isTatkalLikeQuota(quota) {
  const q = String(quota || '').toUpperCase();
  return q === '' || q === 'TQ' || q === 'PT';
}

export function minDateForQuota(quota) {
  return isTatkalLikeQuota(quota) ? offsetLocalISO(1) : todayLocalISO();
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatLongDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[3]} ${MONTHS[m[2] - 1]} ${m[1]}` : iso;
}

export function formatShortDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? `${m[3]}-${MONTHS[m[2] - 1]}` : iso;
}

export function normalizeGender(raw) {
  const g = String(raw || '').trim().toUpperCase();
  if (g === 'F' || g === 'FEMALE') return 'F';
  if (g === 'T' || g === 'TG' || g === 'O' || g === 'TRANS') return 'T';
  return 'M';
}

export function formatBankLabel(b) {
  if (b && b.label) return b.label;
  return (
    [b && b.gateway, b && b.upi_id].filter(Boolean).join(' · ') ||
    (b && b.kind ? String(b.kind).toUpperCase() : `Bank #${b && b.id}`)
  );
}

export function matchesBankHint(bank, hint) {
  if (!hint) return false;
  const key =
    { paytm: 'paytm', razorpay: 'razorpay', ipay: 'ipay', freecharge: 'freecharge', ewallet: 'wallet' }[
      String(hint).toLowerCase()
    ] || String(hint).toLowerCase();
  return `${bank.gateway || ''} ${bank.kind || ''} ${bank.label || ''} ${bank.upi_id || ''}`
    .toLowerCase()
    .includes(key);
}

export function generateRandomMobile() {
  const lead = '6789'[Math.floor(Math.random() * 4)];
  let rest = '';
  for (let i = 0; i < 9; i++) rest += Math.floor(Math.random() * 10);
  let num = lead + rest;
  if (/^(\d)\1{9}$/.test(num)) {
    num = lead + (lead === '9' ? '8' : '9') + rest.slice(1);
  }
  return num;
}

export function isExplicitBookIntent(text) {
  const s = String(text).trim().toLowerCase().replace(/[.!?]+$/, '');
  return /^(book|book\s+(a\s+)?ticket|start\s+(a\s+)?booking|new\s+(booking|ticket|form)|newform|i\s+want\s+to\s+book|make\s+(a\s+)?booking|create\s+(a\s+)?(ticket|booking)|book\s+now)$/.test(
    s,
  );
}

export function isQuestionText(text) {
  return (
    /\?/.test(text) ||
    /^\s*(how|what|why|when|where|which|who|can|could|would|is|are|do|does|should|tell me|explain)\b/i.test(text)
  );
}

export function looksLikeBookingDescription(text) {
  if (isQuestionText(text)) return false;
  const s = ` ${String(text).toLowerCase()} `;
  return (
    [
      /\b\d{5}\b/.test(s),
      /\b(1a|2a|3a|3e|sl|2s|cc|ec|fc|[123]\s?ac)\b/.test(s),
      /\b\d{1,2}[-/.]\d{1,2}([-/.]\d{2,4})?\b|tomorrow|tonight|day after/.test(s),
      /\b\d{1,3}\s*[-/ ]?\s*[mft]\b/.test(s),
      /\s(to|->|→)\s/.test(s) || /\bfrom\s+[a-z]+.*\bto\b/.test(s),
      /tatkal|\btrain\b|\bticket\b|\bbook\b|quota/.test(s),
    ].filter(Boolean).length >= 2
  );
}

export function hasCompletePassengers(draft) {
  return Array.isArray(draft.pax) && draft.pax.length >= 1 && draft.pax.every((p) => p && p.name && String(p.age).trim());
}

export function formatDraftSummary(draft) {
  const parts = [];
  if (draft.from_code || draft.to_code) parts.push(`${draft.from_code || '?'}→${draft.to_code || '?'}`);
  if (draft.travel_class) parts.push(draft.travel_class);
  if (draft.quota) parts.push(draft.quota);
  if (draft.date) parts.push(formatShortDate(draft.date));
  if (draft.train_number) parts.push(`#${draft.train_number}`);
  if (draft.pax && draft.pax.length) {
    parts.push(draft.pax.map((p) => `${String(p.name || '').split(/\s+/)[0]} ${p.age || ''}${p.gender || ''}`).join(', '));
  }
  return parts.join(' · ');
}

export const STEP_LABELS = {
  launching: 'Booking your ticket...',
  captured: 'Logging in...',
  searching: 'Finding your train...',
  'fetching-fare': 'Checking availability...',
  'fare-result': 'Checking availability...',
  'boarding-check': 'Checking availability...',
  'submitting-passengers': 'Reserving your seat...',
  'submitting-captcha': 'Reserving your seat...',
  'addon-result': 'Reserving your seat...',
  'payment-init': 'Processing payment...',
  'bank-response': 'Waiting for your payment...',
};

export function formatTicketDateDMY(raw) {
  const s = String(raw || '').slice(0, 10);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : s;
}

export function classifyAvlStatus(raw) {
  const s = String(raw || '').toUpperCase();
  if (!s) return 'unknown';
  if (/RAC/.test(s)) return 'rac';
  if (/WL|REGRET|NOT\s*AVAIL|NO\s*ROOM|CHART/.test(s)) return 'wl';
  if (/AVAIL|AVBL/.test(s)) return 'avail';
  return 'unknown';
}

export function formatCountdownMmSs(ms) {
  const totalSec = Math.max(0, Math.ceil(Number(ms) / 1000));
  return `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, '0')}`;
}

export function sanitizeUserError(raw) {
  let s = String(raw || '').trim();
  if (!s) return 'Something went wrong with the booking. Please try again.';
  return s
    .replace(/app[\s-]*premium/gi, 'PNR AI')
    .replace(/app[\s-]*backend/gi, 'PNR AI')
    .replace(/\bbackend\b/gi, 'PNR AI')
    .replace(/\bpremium\b/gi, 'PNR AI')
    .replace(/\bserver\b/gi, 'service');
}

export function matchOptionByInput(options, input) {
  if (!Array.isArray(options) || !options.length) return null;
  const q = String(input || '').trim().toLowerCase();
  if (!q) return null;
  const digits = q.replace(/\D/g, '');
  const norm = (v) => String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const partial = [];
  for (const opt of options) {
    const lbl = String(opt.label || '').toLowerCase();
    const val = opt.value;
    let exact = lbl === q;
    if (!exact && typeof val === 'string' && val.toLowerCase() === q) exact = true;
    if (
      !exact &&
      val &&
      typeof val === 'object' &&
      ((val.code && String(val.code).toLowerCase() === q) ||
        (val.number && (String(val.number) === digits || String(val.number).toLowerCase() === q)) ||
        (val.username && String(val.username).toLowerCase() === q))
    ) {
      exact = true;
    }
    if (exact) return opt;
    if (lbl.includes(q) || (q.length >= 2 && norm(lbl).includes(norm(q)))) {
      partial.push(opt);
    }
  }
  if (partial.length === 1) return partial[0];
  if (digits) {
    const byNum = options.filter((o) => o.value && o.value.number && String(o.value.number).startsWith(digits));
    if (byNum.length === 1) return byNum[0];
  }
  return null;
}
