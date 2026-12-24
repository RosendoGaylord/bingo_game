/**
 * Reconstructed PNR summary page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/pnr-BSkpkp-N.js
 * IPC contract: window.api.pnr.{getData, close}, window.api.openExternal
 * Note: The original bundle passes the clock through helper f(I) in utils-BuJuS_Iz.js
 * (lines 81-103), which adjusts displayed timestamps around hours 8, 10, and 11.
 * That helper is intentionally omitted here and documented in KNOWN_ISSUES.md.
 */

import React, { useEffect, useState } from 'react';
import { buildWatermarkDataUrl, isoToDMY, normalizeBrandKey } from '../shared/utils.js';

function methodLabel(method) {
  switch (method) {
    case 'web2': return 'WEB 2 DIRECT LOGIN';
    case 'web3': return 'WEB 3 DIRECT LOGIN';
    case 'web4':
    case 'cf': return 'WEB 4 DIRECT LOGIN';
    case 'web5': return 'WEB 5 DIRECT LOGIN';
    case 'web6': return 'WEB 6 DIRECT LOGIN';
    case 'web7': return 'WEB 7 DIRECT LOGIN';
    case 'nb': return 'NB';
    case 'app': return 'App';
    default: return 'WEB 1 DIRECT LOGIN';
  }
}

function maskPnr(pnr) {
  const s = String(pnr || '');
  if (!s) return '';
  return s.length <= 4 ? s : '•'.repeat(s.length - 4) + s.slice(-4);
}

function formatTime(date = new Date()) {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export default function PnrPage() {
  const [data, setData] = useState(null);
  const [now] = useState(() => new Date());

  useEffect(() => {
    window.api.pnr.getData().then(setData).catch(() => setData({}));
  }, []);

  if (!data) {
    return (
      <div className="pnr-shell">
        <div className="pnr-loading">Loading…</div>
      </div>
    );
  }

  const {
    ticket, pnr, booking, amount, method, ipMode, dMode, aMode,
    paymentMethod, qrCode, slot, paired, browser, direct, slotIp,
  } = data;

  const paxCount = (ticket?.passengers || []).filter((p) => p && p.name).length || 1;
  const theme =
    method === 'web2' ? 'pnr-theme-web2'
    : method === 'web' ? 'pnr-theme-web'
    : method === 'web4' || method === 'cf' ? 'pnr-theme-web4'
    : method === 'web5' ? 'pnr-theme-web5'
    : method === 'web7' ? 'pnr-theme-web7'
    : method === 'web6'
      ? browser === 'chrome' ? 'pnr-theme-web'
      : browser === 'chromium' ? 'pnr-theme-web6-chromium'
      : browser === 'vivaldi' ? 'pnr-theme-web6-vivaldi'
      : 'pnr-theme-web6'
    : method === 'app'
      ? direct ? 'pnr-theme-appdirect' : 'pnr-theme-app'
    : '';

  const cleanName = (s) => (s && !/not\s*available/i.test(s) ? s : '');
  const trainName = cleanName(booking?.trainName) || cleanName(ticket?.train_name);
  const masked = maskPnr(pnr);
  const pnrBullets = masked.slice(0, -4);
  const pnrDigits = masked.slice(-4);
  const todayFormatted = isoToDMY(new Date().toISOString().slice(0, 10));
  const wm = buildWatermarkDataUrl('BINGO ORIGINAL');

  return (
    <div className={`pnr-shell ${theme}`.trim()} style={{ '--wm-mask': wm }}>
      <header className="pnr-header drag-region">
        <div className="pnr-brand">
          <img src="./assets/img/logo.png" alt="Bingo" className="pnr-logo" />
          <div className="pnr-brand-text">
            <div className="pnr-brand-title">BINGO</div>
            <div className="pnr-brand-subtitle">
              {method === 'app' ? 'App' : 'Web'} Success by <span className="pnr-brand-accent">Bingo</span>
            </div>
          </div>
        </div>
        <div className="pnr-success-pill">
          <span className="material-icons">check_circle</span>SUCCESS
        </div>
        <button className="pnr-close no-drag" title="Close" onClick={() => window.api.pnr.close()}>
          <span className="material-icons">close</span>
        </button>
        <div className="pnr-header-wave" />
      </header>
      <div className="pnr-name-row">
        <span className="pnr-name-dots">·.·</span>
        <h1 className="pnr-ticket-name">
          {method === 'app' && direct ? 'Direct App' : methodLabel(method)} · P {paxCount}
          {paired && <span className="pnr-pair-mark"> | PA{slot}</span>}
        </h1>
        <span className="pnr-name-dots">·.·</span>
      </div>
      <div className="pnr-info">
        <span className="pnr-info-cell">{ticket?.from_code || '—'}</span>
        <span className="pnr-info-arrow">→</span>
        <span className="pnr-info-cell pnr-info-accent">{ticket?.to_code || '—'}</span>
        <span className="pnr-info-sep" />
        <span className="pnr-info-cell">{ticket?.train_number || '—'}</span>
        <span className="pnr-info-sep" />
        <span className="pnr-info-cell">{ticket?.travel_class || '—'}</span>
        <span className="pnr-info-sep" />
        <span className="pnr-info-cell">{isoToDMY(ticket?.journey_date)}</span>
      </div>
      <div className="pnr-booked-row">
        <span className="pnr-spark">·.·</span>
        <div className="pnr-booked-pill">
          <span className="material-icons">confirmation_number</span>BOOKED
        </div>
        {slotIp && (
          <div
            className="pnr-booked-pill pnr-booked-pill-slotip"
            onClick={() => window.api.openExternal('https://proxy-india.com/')}
            title="proxy-india.com"
          >
            <span className="material-icons">router</span>SLOT IP
          </div>
        )}
        <span className="pnr-spark">·.·</span>
      </div>
      <div className="pnr-ticket">
        <div className="pnr-ticket-label">
          <span className="pnr-ticket-line" /><span className="pnr-ticket-dot" />
          <span className="pnr-ticket-label-text">PNR</span>
          <span className="pnr-ticket-dot" /><span className="pnr-ticket-line" />
        </div>
        <div className="pnr-ticket-value">
          {pnrBullets && <span className="pnr-bullets">{pnrBullets}</span>}
          <span className="pnr-digits">{pnrDigits}</span>
        </div>
      </div>
      {trainName && (
        <div className="pnr-train-row">
          <span className="pnr-train-line" /><span className="pnr-train-dot" />
          <span className="material-icons pnr-train-icon">train</span>
          <span className="pnr-train-name">{trainName}</span>
          <span className="pnr-train-dot" /><span className="pnr-train-line" />
        </div>
      )}
      {method !== 'app' && (
        <div className="pnr-notoken-row">
          <span className="pnr-notoken">
            <span className="material-icons">bolt</span>
            <b>Direct Booking</b> · <b>No Token Needed</b>
          </span>
        </div>
      )}
      <div className="pnr-version-stamp">v7.0.2</div>
      <footer className="pnr-footer">
        <div className="pnr-pay-cell">
          <div className="pnr-pay-icon"><span className="material-icons">smartphone</span></div>
          <div>
            <div className="pnr-pay-title">
              {[ipMode && 'IP', dMode && 'D', aMode && 'A', normalizeBrandKey(paymentMethod || 'PhonePe QR')]
                .filter(Boolean)
                .join(' | ')}
            </div>
            <div className="pnr-pay-sub">Scan &amp; Pay</div>
          </div>
        </div>
        <div className="pnr-qr-cell">
          {qrCode ? (
            <img src={`data:image/png;base64,${qrCode}`} alt="QR" className="pnr-qr-img" />
          ) : (
            <div className="pnr-qr-placeholder" />
          )}
          <div className="pnr-qr-text">
            <div className="pnr-qr-title">Scan to pay</div>
            <div className="pnr-qr-sub">using PhonePe</div>
          </div>
        </div>
        <div className="pnr-time-cell">
          <div className="pnr-pay-icon pnr-pay-icon-time">
            <span className="material-icons">schedule</span>
          </div>
          <div>
            <div className="pnr-time-value">{formatTime(now)}</div>
            <div className="pnr-time-sub">{todayFormatted}</div>
          </div>
        </div>
        {amount != null && <div className="pnr-amount-stamp">₹{amount}</div>}
      </footer>
    </div>
  );
}
