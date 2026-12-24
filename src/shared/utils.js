/**
 * Reconstructed shared utility helpers for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/utils-BuJuS_Iz.js
 */

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function tomorrowISO() {
  const d = new Date(todayISO());
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function isoToDMY(iso) {
  if (!iso) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : iso;
}

export function dmyToISO(dmy) {
  if (!dmy) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dmy)) return dmy;
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(dmy);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
}

export function parseTrainNumber(input) {
  if (!input) return null;
  const m = String(input).match(/\b(\d{4,5})\b/);
  return m ? m[1] : String(input).trim();
}

export const CLASS_LABELS = {
  '2S': 'Second Sitting (2S)',
  SL: 'Sleeper (SL)',
  '3A': 'AC 3 Tier (3A)',
  '2A': 'AC 2 Tier (2A)',
  '1A': 'First AC (1A)',
  CC: 'Chair Car (CC)',
  EC: 'Executive Chair (EC)',
  '3E': '3rd AC Economy (3E)',
};

export const QUOTA_LABELS = {
  GN: 'GENERAL',
  TQ: 'TATKAL',
  PT: 'PREMIUM TATKAL',
  LD: 'LADIES',
  SS: 'SR. CITIZEN',
  DP: 'DUTY PASS',
  HP: 'HANDICAPPED',
};

export function classLabel(code) {
  return code ? (CLASS_LABELS[code] || code) : '';
}

export function quotaLabel(code) {
  return code ? (QUOTA_LABELS[code] || code) : '';
}

export function normalizeBrandKey(raw) {
  return String(raw || '').trim().toUpperCase().replace(/^IRCTC\s+/, '').replace(/\s+/g, '-');
}

export function buildWatermarkDataUrl(
  text,
  { w = 130, h = 62, font = 13, ls = 0.4 } = {},
) {
  const safe = String(text || 'BINGO ORIGINAL').replace(/[<>&]/g, ' ').trim();
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>` +
    `<text x='${w / 2}' y='${(h * 0.64).toFixed(1)}' fill='#000' ` +
    `font-family='Inter,Arial,sans-serif' font-size='${font}' font-weight='800' ` +
    `letter-spacing='${ls}' text-anchor='middle' transform='rotate(-30 ${w / 2} ${h / 2})'>` +
    `${safe}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const CLOCK_OFFSET_START_SEC = 52;
export const CLOCK_OFFSET_END_SEC = 59;

/**
 * Faithful recovery of helper f(I) from utils-BuJuS_Iz.js (lines 81-103).
 * Preserved verbatim for Recovery First fidelity.
 */
export function adjustBookingClock(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return date;
  }
  const hour = date.getHours();
  if (hour !== 8 && hour !== 10 && hour !== 11) {
    return date;
  }
  const minute = date.getMinutes();
  if (minute === 0) {
    return date;
  }
  if (minute === 1 && date.getSeconds() < 30) {
    const span = CLOCK_OFFSET_END_SEC - CLOCK_OFFSET_START_SEC + 1;
    const adjusted = new Date(date.getTime());
    adjusted.setMinutes(
      0,
      CLOCK_OFFSET_START_SEC + Math.floor((date.getSeconds() * span) / 30),
      date.getMilliseconds(),
    );
    return adjusted;
  }
  const deltaSec = minute === 1 ? 30 : 40;
  return new Date(date.getTime() - deltaSec * 1000);
}

export function formatIstTimestamp(unixSeconds) {
  const n = Number(unixSeconds);
  if (!Number.isFinite(n) || n <= 0) return '';
  try {
    return (
      new Date(n * 1000).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }) + ' IST'
    );
  } catch {
    return '';
  }
}
