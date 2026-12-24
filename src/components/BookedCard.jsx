/**
 * Reconstructed BookedCard component for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/BookedCard-BtOvIgqB.js
 * Note: The original bundle passes bookedAt through helper f(I) in utils-BuJuS_Iz.js
 * (lines 81-103), which adjusts displayed timestamps around hours 8, 10, and 11.
 * That helper is intentionally omitted here and documented in KNOWN_ISSUES.md;
 * raw bookedAt formatting is used below until owner decides on exact display behavior.
 */

import React from 'react';
import { buildWatermarkDataUrl, isoToDMY, normalizeBrandKey } from '../shared/utils.js';

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatClock(raw) {
  if (!raw) return '';
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return '';
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

function classIcon(travelClass) {
  const c = String(travelClass || '').toUpperCase();
  if (['SL', '3A', '2A', '1A', '3E'].includes(c)) return 'bed';
  if (['2S', 'CC', 'EC'].includes(c)) return 'chair';
  return 'event_seat';
}

function maskPnr(pnr) {
  const s = String(pnr || '');
  if (!s) return '';
  return s.length <= 4 ? s : '*'.repeat(s.length - 4) + s.slice(-4);
}

function methodLabel(method) {
  switch (method) {
    case 'nb': return 'Ghost';
    case 'web2': return 'WEB 2 DIRECT LOGIN';
    case 'web3': return 'WEB 3 DIRECT LOGIN';
    case 'web4':
    case 'cf': return 'WEB 4 DIRECT LOGIN';
    case 'web5': return 'WEB 5 DIRECT LOGIN';
    case 'web6': return 'WEB 6 DIRECT LOGIN';
    case 'web7': return 'WEB 7 DIRECT LOGIN';
    case 'direct_app': return 'App Phone';
    case 'app_backend': return 'App Premium';
    case 'app_android': return 'Android';
    case 'disha': return 'Disha';
    default: return 'WEB 1 DIRECT LOGIN';
  }
}

function themeClass(booked, isPnrAi) {
  if (isPnrAi) return 'mini-booked-theme-pnrai';
  const m = booked.method;
  if (m === 'web2') return 'mini-booked-theme-web2';
  if (m === 'web') return 'mini-booked-theme-web';
  if (m === 'web4' || m === 'cf') return 'mini-booked-theme-web4';
  if (m === 'web5') return 'mini-booked-theme-web5';
  if (m === 'web7') return 'mini-booked-theme-web7';
  if (m === 'web6') {
    if (booked.browser === 'chrome') return 'mini-booked-theme-web';
    if (booked.browser === 'chromium') return 'mini-booked-theme-web6-chromium';
    if (booked.browser === 'vivaldi') return 'mini-booked-theme-web6-vivaldi';
    return 'mini-booked-theme-web6';
  }
  if (m === 'nb') return 'mini-booked-theme-nb';
  if (m === 'app') {
    if (booked.backend) return 'mini-booked-theme-appbackend';
    if (booked.lite) return 'mini-booked-theme-applite';
    if (booked.railone) return 'mini-booked-theme-railone';
    if (booked.direct) return 'mini-booked-theme-appdirect';
    return 'mini-booked-theme-app';
  }
  if (m === 'disha') return 'mini-booked-theme-disha';
  return '';
}

export default function BookedCard({
  booked,
  ticket,
  paired = false,
  slot = 1,
  onClose = null,
  inline = false,
  variant = null,
}) {
  if (!booked) return null;
  const isPnrAi = variant === 'pnr-ai';
  const bullets = maskPnr(booked.pnr).length > 4 ? '**' : '';
  const theme = themeClass(booked, isPnrAi);
  const isPremium = !isPnrAi && (booked.method === 'nb' || booked.backend || booked.lite || booked.railone);
  const hasSlotIp = !!booked.slotIp;
  const paxCount = (ticket?.passengers || []).filter((p) => p && p.name).length || 1;
  const wm = buildWatermarkDataUrl('BINGO ORIGINAL', { w: 100, h: 46, font: 9, ls: 0.2 });

  const displayName = isPnrAi
    ? 'PNR AI'
    : booked.method === 'app'
      ? booked.backend
        ? 'APP PREMIUM'
        : booked.lite
          ? 'APP LITE'
          : booked.railone
            ? 'RAILONE'
            : booked.direct
              ? 'APP PHONE'
              : 'APP TOKEN'
      : methodLabel(booked.method).toUpperCase();

  return (
    <div
      className={`mini-booked ${theme}${booked.ptr ? ' mini-booked-fast' : ''}${inline ? ' mini-booked-inline' : ''}`.trim()}
      style={{ '--wm-mask': wm }}
    >
      <span className="mini-booked-cracker mini-booked-cracker-bl material-icons">auto_awesome</span>
      <span className="mini-booked-cracker mini-booked-cracker-br material-icons">auto_awesome</span>
      <header className="mini-booked-bar">
        <img src="./assets/img/logo.png" alt="Bingo" className="mini-booked-bar-logo" />
        <span className="mini-booked-bar-titlewrap">
          <span className="mini-booked-bar-title">BINGO</span>
          <span className="mini-booked-bar-version">v7.0.2</span>
        </span>
        <span className="mini-booked-bar-pill">
          <span className="material-icons">check_circle</span>SUCCESS
        </span>
        {onClose && (
          <button className="mini-booked-close no-drag" title="Close" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        )}
      </header>
      <div className="mini-booked-name-row">
        <span className="mini-booked-spark">·.·</span>
        <span className="mini-booked-name">
          {booked.ptr && <span className="material-icons mini-booked-fast-icon">bolt</span>}
          {displayName} · P {paxCount}
          {booked.ptr && <span className="material-icons mini-booked-fast-icon">bolt</span>}
          {paired && <span className="mini-booked-pair"> | PA{slot}</span>}
        </span>
        <span className="mini-booked-spark">·.·</span>
      </div>
      <div className="mini-booked-info">
        <span>{ticket?.from_code || '-'}</span>
        <span className="mini-booked-arrow">→</span>
        <span className="mini-booked-blue">{ticket?.to_code || '-'}</span>
        <span className="mini-booked-sep" />
        <span>{ticket?.train_number || '-'}</span>
        <span className="mini-booked-sep" />
        <span className="mini-booked-class">
          <span className="material-icons">{classIcon(ticket?.travel_class)}</span>
          {ticket?.travel_class || '-'}
        </span>
        <span className="mini-booked-sep" />
        <span className="mini-booked-quota">{ticket?.quota || '-'}</span>
        <span className="mini-booked-sep" />
        <span className="mini-booked-date" title="Date of journey">
          <span className="material-icons">event</span>
          {isoToDMY(ticket?.journey_date) || '-'}
        </span>
      </div>
      <div className={`mini-booked-pill-row${hasSlotIp ? ' has-slotip' : ''}`}>
        <span className="mini-booked-spark">·.·</span>
        {isPnrAi && (
          <span className="mini-booked-pill mini-booked-pill-premium mini-booked-pill-ai">
            <span className="material-icons">smart_toy</span>AI
          </span>
        )}
        {isPremium && (
          <span className="mini-booked-pill mini-booked-pill-premium">
            <svg className="mini-booked-crown" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7.5l4.6 3.7L12 4l4.4 7.2L21 7.5l-1.9 10.3H4.9L3 7.5z" />
              <rect x="4.9" y="19" width="14.2" height="2.2" rx="0.6" />
            </svg>
            PREMIUM
          </span>
        )}
        <span className="mini-booked-pill">
          <span className="material-icons">confirmation_number</span>BOOKED
        </span>
        {hasSlotIp && (
          <span
            className="mini-booked-pill mini-booked-pill-slotip"
            {...(booked.lite || booked.railone
              ? {}
              : {
                  onClick: () => window.api.openExternal('https://proxy-india.com/'),
                  title: 'proxy-india.com',
                })}
          >
            SLOT IP
          </span>
        )}
        <span className="mini-booked-spark">·.·</span>
      </div>
      <div className="mini-booked-ticket">
        <div className="mini-booked-pnr-label">PNR</div>
        <div className="mini-booked-pnr-value">
          {bullets && <span className="mini-booked-bullets">{bullets}</span>}
          <span className="mini-booked-digits">XXXX</span>
        </div>
      </div>
      {booked.booking?.trainName && !/not\s*available/i.test(booked.booking.trainName) && (
        <div className="mini-booked-train">
          <span className="material-icons">train</span>
          {booked.booking.trainName}
        </div>
      )}
      {(isPnrAi || booked.method !== 'app' || booked.backend || booked.lite || booked.railone) && (
        <div className="mini-booked-notoken">
          <span className="material-icons">{isPnrAi ? 'smart_toy' : 'bolt'}</span>
          <b>
            {isPnrAi
              ? 'Booked by PNR AI'
              : booked.method === 'nb' || booked.backend
                ? 'Premium Booking'
                : 'Direct Booking'}
          </b>{' '}
          · <b>No Token Needed</b>
        </div>
      )}
      <div className="mini-booked-footer">
        <span className="mini-booked-fee">
          {booked.amount == null ? '' : `₹${Number(booked.amount).toFixed(2)}`}
        </span>
        <span className="mini-booked-pay">
          {[
            booked.ipMode && 'IP',
            booked.dMode && 'D',
            booked.aMode && 'A',
            booked.ptr && 'FAST MODE',
            normalizeBrandKey(booked.paymentMethod || 'PhonePe'),
          ]
            .filter(Boolean)
            .join(' | ')}
        </span>
        <span className="mini-booked-clock">
          <span className="material-icons">schedule</span>
          {formatClock(booked.bookedAt)}
        </span>
      </div>
    </div>
  );
}
