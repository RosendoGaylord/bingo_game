/**
 * Reconstructed shared helper utilities and constants for Mini Booking Window (Bingo Game v7.0.2).
 * Evidence: recovery/deobfuscated/dist-renderer/assets/mini-DgjoUSrK.js (lines 3775-4197)
 */

const MAX_RECORD_EVENTS = 20000;
let recordedEvents = [];
let activeRecorderStop = null;
let recordingSessionKey = null;

export async function isRecordingEnabled() {
  return false;
}

export async function startSessionRecording(sessionKey) {
  try {
    if (activeRecorderStop || !(await isRecordingEnabled())) return;
    recordingSessionKey = sessionKey;
    recordedEvents = [];
    // Original bundle embeds rrweb; omitted from offline renderer harness until main.jsc/backend upload is restored.
  } catch {
    activeRecorderStop = null;
  }
}

export function stopSessionRecording() {
  try {
    if (activeRecorderStop) activeRecorderStop();
  } catch {}
  activeRecorderStop = null;
}

export function flushSessionRecording({ booked = false, outcome = '', msg = '' } = {}) {
  try {
    stopSessionRecording();
    const events = recordedEvents;
    const sessionKey = recordingSessionKey;
    recordedEvents = [];
    recordingSessionKey = null;
    if (!sessionKey || events.length < 2) return;
    window.api?.sessionRecording?.upload?.({
      sessionKey,
      events,
      booked,
      outcome,
      msg,
    });
  } catch {}
}

export const IST_OFFSET_MS = 19800000;
const AC_CLASSES = new Set(['1A', '2A', '3A', '3E', 'CC', 'EC', 'EA', 'EV']);
const TATKAL_QUOTAS = new Set(['TQ', 'PT', 'CK']);
const GENERAL_ADVANCE_DAYS = 60;
const GENERAL_OPEN_HOUR = 8;

export function tatkalOpenHourForClass(cls) {
  return AC_CLASSES.has(String(cls || '').toUpperCase()) ? 10 : 11;
}

export function daysUntilJourneyIST(journeyDate, nowMs) {
  const raw = String(journeyDate || '').trim();
  const m = /^(\d{4})-?(\d{2})-?(\d{2})$/.exec(raw);
  if (!m) return null;
  const targetUtc = Date.parse(`${m[1]}-${m[2]}-${m[3]}T00:00:00Z`);
  if (!Number.isFinite(targetUtc)) return null;
  const nowIst = new Date(nowMs + IST_OFFSET_MS);
  const todayUtc = Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate());
  return Math.round((targetUtc - todayUtc) / 86400000);
}

export function openingHourForTicket(ticket, nowMs = Date.now()) {
  if (!ticket) return null;
  const quota = String(ticket.quota || '').toUpperCase();
  if (TATKAL_QUOTAS.has(quota)) {
    return tatkalOpenHourForClass(ticket.travel_class);
  }
  if (ticket.is_8am_booking) return 8;
  const days = daysUntilJourneyIST(ticket.journey_date, nowMs);
  if (days != null && days >= GENERAL_ADVANCE_DAYS && new Date(nowMs + IST_OFFSET_MS).getUTCHours() < GENERAL_OPEN_HOUR) {
    return GENERAL_OPEN_HOUR;
  }
  return null;
}

export function openingTimestampForTicket(ticket, nowMs = Date.now()) {
  const hour = openingHourForTicket(ticket, nowMs);
  if (hour == null) return null;
  const nowIst = new Date(nowMs + IST_OFFSET_MS);
  return Date.UTC(nowIst.getUTCFullYear(), nowIst.getUTCMonth(), nowIst.getUTCDate(), hour, 0, 0, 0) - IST_OFFSET_MS;
}

export const TERMINAL_OR_ACTIVE_STATUSES = new Set([
  'captured',
  'searching',
  'waiting-trains',
  'fetching-fare',
  'submitting-passengers',
  'booked',
  'error',
  'aborted',
  'closed',
]);

export const MINI_METHODS = [
  { key: 'web', label: 'W1', icon: 'language', tone: 'chrome' },
  { key: 'web2', label: 'W2', icon: 'language', tone: 'edge' },
  { key: 'web3', label: 'W3', icon: 'rocket_launch', tone: 'brave' },
  { key: 'web4', label: 'W4', icon: 'shield', tone: 'camoufox' },
  { key: 'web5', label: 'W5', icon: 'rocket_launch', tone: 'opera' },
  { key: 'web6', label: 'W6', icon: 'auto_awesome', tone: 'comet' },
  { key: 'web7', label: 'W7', icon: 'sports_esports', tone: 'operagx' },
  { key: 'app', label: 'App Token', menuLabel: 'Token', icon: 'smartphone', tone: 'app' },
  { key: 'app_lite', label: 'App Lite', menuLabel: 'App Lite', icon: 'flash_on', tone: 'applite' },
  { key: 'railone', label: 'RailOne', menuLabel: 'RailOne', icon: 'train', tone: 'railone' },
  { key: 'direct_app', label: 'App Phone', menuLabel: 'Phone', icon: 'phonelink_ring', tone: 'appdirect' },
  { key: 'nb', label: 'Ghost', menuLabel: 'Ghost', icon: 'offline_bolt', tone: 'nb' },
  { key: 'app_backend', label: 'App Premium', menuLabel: 'App Premium', icon: 'bolt', tone: 'appbackend' },
  { key: 'app_android', label: 'Android', menuLabel: 'Android', icon: 'android', tone: 'android' },
  { key: 'disha', label: 'TLS', icon: 'smart_toy', tone: 'disha' },
];

export const WEB_METHOD_KEYS = new Set(['web', 'web2', 'web3', 'web4', 'web5', 'web6', 'web7']);
export const TOKEN_METHOD_KEYS = new Set(['app', 'direct_app']);
export const APP_METHOD_HINTS = {
  app: 'Books with your checked tokens',
  app_lite: 'Books on your device - no tokens needed',
  railone: 'Books via RailOne on your device',
  direct_app: 'Books with live tokens from your phone',
};

export const EXTRA_METHOD_KEYS = new Set(['nb', 'app_backend', 'app_android', 'railone']);
export const EXTRA_METHOD_HINTS = {
  nb: 'Ghost - no-browser web booking',
  app_backend: 'App booking without tokens',
  app_android: 'Android app booking',
  railone: 'RailOne booking without tokens',
};

export const BROWSER_DISPLAY_NAMES = {
  web: 'Chrome',
  web2: 'Edge',
  web3: 'Brave',
  web4: 'Firefox',
  web5: 'Opera',
  web6: 'Comet',
  web7: 'Opera GX',
  nb: 'Ghost',
};

export const METHOD_TO_ICON_KEY = {
  nb: 'nb',
  web: 'chrome',
  web2: 'edge',
  web3: 'brave',
  web4: 'camoufox',
  cf: 'camoufox',
  web5: 'opera',
  web7: 'operagx',
  web6: 'comet',
  app: 'app',
  app_lite: 'applite',
  railone: 'railone',
  app_backend: 'appbackend',
  app_android: 'android',
  direct_app: 'appdirect',
  disha: 'disha',
};

export const BOOKING_WINDOW_NOTICE = 'Bookings open only 7:30-8:15 AM & 9:30-11:15 AM';

export function isBookingWindowOpenIST() {
  const nowIst = new Date(Date.now() + IST_OFFSET_MS);
  const mins = nowIst.getUTCHours() * 60 + nowIst.getUTCMinutes();
  return (mins >= 450 && mins <= 495) || (mins >= 570 && mins <= 675);
}

export function formatRelativeAge(ms) {
  if (ms == null) return '';
  const mins = Math.floor(ms / 60000);
  if (mins < 1) return 'less than a min';
  if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'}`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs === 1 ? '' : 's'}`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days === 1 ? '' : 's'}`;
}

export const MINI_QUOTAS = [
  { v: 'GN', label: 'GN' },
  { v: 'TQ', label: 'TQ' },
  { v: 'PT', label: 'PT' },
  { v: 'LD', label: 'LD' },
  { v: 'SS', label: 'SS' },
  { v: 'DP', label: 'DP' },
  { v: 'HP', label: 'HP' },
];

export const MINI_CLASSES = [
  { v: '2S', label: '2S' },
  { v: 'SL', label: 'SL' },
  { v: 'CC', label: 'CC' },
  { v: '3E', label: '3E' },
  { v: '3A', label: '3A' },
  { v: '2A', label: '2A' },
  { v: '1A', label: '1A' },
  { v: 'EC', label: 'EC' },
  { v: 'FC', label: 'FC' },
];

export const SLOT_ACCENTS = [
  '#2563eb',
  '#16a34a',
  '#d97706',
  '#dc2626',
  '#7c3aed',
  '#0d9488',
  '#db2777',
  '#4338ca',
  '#65a30d',
  '#ea580c',
];

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function formatClockNow() {
  const d = new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

export function formatElapsedMs(ms) {
  const clamped = Math.max(0, ms);
  const secs = Math.floor(clamped / 1000);
  const millis = Math.floor(clamped % 1000);
  return `${Math.floor(secs / 60)}:${pad2(secs % 60)}.${String(millis).padStart(3, '0')}`;
}

export function maskUsername(name) {
  const s = String(name || '');
  return s.length <= 2 ? s : `${s.slice(0, 2)}****`;
}

export function maskMobileInLog(text) {
  return String(text || '').replace(/(?<!\d)(\d{2})\d{6}(\d{2})(?!\d)/g, '$1****$2');
}

export function classifyMiniAvlStatus(label, status) {
  const s = String(status || label || '').toUpperCase().trim();
  if (!s) return 'unknown';
  if (/NOT\s*AVAILABLE|REGRET|TRAIN\s*CANCELLED|\bNA\b/.test(s)) return 'unavailable';
  if (/^(AVL|AVAILABLE|CURR)/.test(s)) return 'available';
  if (/^RAC\b|\bRAC\s*\d/.test(s)) return 'rac';
  if (/^(WL|GNWL|RLWL|PQWL|RSWL)\b|\bWL\s*\d|\bWL-/.test(s)) return 'wl';
  return 'unknown';
}

export function formatMiniBankLabel(b) {
  if (!b) return '';
  if (b.label) return b.label;
  return [b.gateway || b.kind?.toUpperCase(), b.upi_id].filter(Boolean).join(' · ');
}

export const FREECHARGE_VIA_LABELS = {
  phonepe: 'PhonePe UPI',
  ipay: 'iPay UPI',
  paytm: 'Paytm UPI',
  razorpay: 'Razorpay UPI',
  mobikwik: 'Mobikwik UPI',
  railone: 'RailOne UPI',
};

export function parseBankExtra(bank) {
  try {
    return JSON.parse((bank && bank.extra) || '{}');
  } catch {
    return {};
  }
}

export function isFreechargeBank(bank) {
  return (
    !!bank &&
    (bank.kind === 'freecharge' || String((bank && bank.upi_id) || '').toLowerCase().endsWith('@freecharge'))
  );
}

export function freechargeViaGateway(bank) {
  const via = parseBankExtra(bank).freechargeVia;
  if (via === 'paytm' || via === 'razorpay' || via === 'mobikwik' || via === 'phonepe' || via === 'railone') {
    return via;
  }
  return 'ipay';
}

export function freechargeDisplayPhone(bank) {
  return parseBankExtra(bank).freechargeMobile || String((bank && bank.upi_id) || '').split('@')[0] || 'Freecharge';
}

export function maskSecretDigits(raw) {
  const s = String(raw || '');
  if (/^\d{5,}$/.test(s)) {
    return `${s.slice(0, 2)}${'*'.repeat(s.length - 4)}${s.slice(-2)}`;
  }
  return s;
}

export function normalizeGatewayKey(raw) {
  const s = String(raw || '').trim().toLowerCase();
  return s === 'ippayupi' ? 'ipayupi' : s;
}

export function freechargeEffectiveGateway(bank) {
  return `${freechargeViaGateway(bank)}upi`;
}
