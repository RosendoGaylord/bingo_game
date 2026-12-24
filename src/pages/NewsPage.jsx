/**
 * Reconstructed News & Browser Versions page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/news-yFPlL3wC.js
 * IPC contract: window.api.{getNews, newsAcknowledged, openExternal}
 */

import React, { useEffect, useState } from 'react';
import { COMMUNITY_LINKS } from '../shared/community.js';

const FOOTER_SOCIALS = COMMUNITY_LINKS.filter((item) =>
  ['videos', 'whatsapp', 'telegram'].includes(item.key),
);

const BROWSER_GUIDES = [
  {
    method: 'Web 5 · Opera',
    color: '#FF1B2D',
    icon: 'travel_explore',
    version: 'Opera 133 (Chromium 149)',
    url: 'https://get.geo.opera.com/ftp/pub/opera/desktop/133.0.5932.34/win/Opera_133.0.5932.34_Setup_x64.exe',
    steps: [
      'Install Opera 133 from the Download button above.',
      'Close Opera fully — if it sits in the system tray (bottom-right), right-click it → Exit.',
      'Press Win + R, paste  %LOCALAPPDATA%\\Programs\\Opera\\autoupdate  and press Enter.',
      'Rename  opera_autoupdate.exe  to  opera_autoupdate.exe.off  (or delete it).',
      'Reopen Opera — it now stays on version 133 and won’t update to 151.',
    ],
  },
  {
    method: 'Web 2 · Edge',
    color: '#0EA5E9',
    icon: 'travel_explore',
    version: 'Microsoft Edge 149',
    url: 'https://www.microsoft.com/en-us/edge/business/download',
    steps: [
      'On the page, pick version 149.x, channel Stable, x64 — download & install.',
      'Close Edge. Press Win + R, type  regedit , press Enter (click Yes on the prompt).',
      'Go to  HKEY_LOCAL_MACHINE\\SOFTWARE\\Policies\\Microsoft\\EdgeUpdate  — right-click to create the Microsoft, then EdgeUpdate, keys if they’re missing.',
      'Inside EdgeUpdate: right-click → New → DWORD (32-bit) Value, name it  UpdateDefault , set its value to  0 .',
      'Restart the PC — Edge stays on 149 and won’t update to 151.',
    ],
  },
];

const SEPARATOR_RE = /^[\s\-_=─═━–—*·.]{4,}$/;
const EMOJI_START_RE = /^\s*\p{Extended_Pictographic}/u;
const KV_RE = /^\s*([A-Z][A-Z0-9 ._-]{1,22}?)\s*[:：]\s*(\S.*)$/;
const LINK_RE = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/;
const BULLET_RE = /^[-•*]\s+(.+)$/;
const ORDERED_RE = /^\d+[.)]\s+(.+)$/;
const QUOTE_RE = /^>\s+(.+)$/;

function isMostlyUppercase(str) {
  const letters = str.replace(/[^A-Za-z]/g, '');
  if (letters.length < 2) return false;
  return str.replace(/[^A-Z]/g, '').length / letters.length > 0.7;
}

function isEyebrow(str) {
  if (/^\d{1,2}[-/ ][A-Za-z]{3,9}[-/ ]\d{2,4}\b/.test(str)) return true;
  return str.length <= 40 && /^[A-Z0-9]/.test(str) && /[A-Z]/.test(str) && !/[a-z]/.test(str);
}

function renderInlineBold(text, keyPrefix) {
  const nodes = [];
  const re = /\*\*(.+?)\*\*/g;
  let lastIdx = 0;
  let match;
  let count = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIdx) nodes.push(text.slice(lastIdx, match.index));
    nodes.push(<b key={`${keyPrefix}b${count++}`}>{match[1]}</b>);
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < text.length) nodes.push(text.slice(lastIdx));
  return nodes.length ? nodes : text;
}

function renderSection(lines, sectionIdx) {
  const blocks = [];
  let para = [];
  let list = null;
  let kvGroup = null;

  const flushPara = (k) => {
    if (para.length) {
      blocks.push(<p className="news-p" key={`p${k}`}>{renderInlineBold(para.join(' '), `p${k}`)}</p>);
      para = [];
    }
  };
  const flushList = (k) => {
    if (!list) return;
    const Tag = list.type;
    blocks.push(
      <Tag className={`news-list news-${list.type}`} key={`l${k}`}>
        {list.items.map((item, i) => (
          <li key={i}>{renderInlineBold(item, `l${k}i${i}`)}</li>
        ))}
      </Tag>,
    );
    list = null;
  };
  const flushKv = (k) => {
    if (!kvGroup) return;
    blocks.push(
      <div className="news-kv-group" key={`kvg${k}`}>
        {kvGroup.map(([label, val], i) => (
          <div className="news-kv" key={i}>
            <span className="news-kv-label">{label}</span>
            <span className="news-kv-val">{renderInlineBold(val, `kvg${k}r${i}`)}</span>
          </div>
        ))}
      </div>,
    );
    kvGroup = null;
  };
  const flushAll = (k) => {
    flushPara(k);
    flushList(k);
    flushKv(k);
  };

  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) {
      flushAll(idx);
      return;
    }
    const bullet = BULLET_RE.exec(line);
    const ordered = ORDERED_RE.exec(line);
    if (bullet) {
      flushPara(idx);
      flushKv(idx);
      if (!list || list.type !== 'ul') {
        flushList(idx);
        list = { type: 'ul', items: [] };
      }
      list.items.push(bullet[1]);
      return;
    }
    if (ordered) {
      flushPara(idx);
      flushKv(idx);
      if (!list || list.type !== 'ol') {
        flushList(idx);
        list = { type: 'ol', items: [] };
      }
      list.items.push(ordered[1]);
      return;
    }
    flushList(idx);
    const link = LINK_RE.exec(line);
    const kv = KV_RE.exec(line);
    const quote = QUOTE_RE.exec(line);
    const hasEmoji = EMOJI_START_RE.test(line);
    if (kv) {
      flushPara(idx);
      kvGroup ||= [];
      kvGroup.push([kv[1].trim(), kv[2].trim()]);
      return;
    }
    flushKv(idx);
    if (link) {
      flushPara(idx);
      blocks.push(
        <button className="news-btn" onClick={() => window.api.openExternal(link[2])} key={`btn${idx}`}>
          <span className="material-icons">open_in_new</span>
          {link[1]}
        </button>,
      );
    } else if (hasEmoji && (line.length <= 46 || isMostlyUppercase(line))) {
      flushPara(idx);
      blocks.push(<h4 className="news-h" key={`h${idx}`}>{line}</h4>);
    } else if (!hasEmoji && isEyebrow(line)) {
      flushPara(idx);
      blocks.push(<div className="news-eyebrow" key={`e${idx}`}>{line}</div>);
    } else if (quote || hasEmoji) {
      flushPara(idx);
      blocks.push(
        <p className="news-callout" key={`c${idx}`}>
          {renderInlineBold(quote ? quote[1] : line, `c${idx}`)}
        </p>,
      );
    } else {
      para.push(line);
    }
  });

  flushAll('end');
  return (
    <section className="news-sec" style={{ animationDelay: `${sectionIdx * 0.06}s` }} key={sectionIdx}>
      {blocks}
    </section>
  );
}

function renderNewsBody(raw) {
  const str = String(raw || '');
  if (/<\/?[a-z][\s\S]*>/i.test(str)) {
    return <div dangerouslySetInnerHTML={{ __html: str }} />;
  }
  const lines = str.replace(/\r\n/g, '\n').split('\n');
  const sections = [];
  let current = [];
  const pushCurrent = () => {
    if (current.some((l) => l.trim())) sections.push(current);
    current = [];
  };
  for (const line of lines) {
    if (SEPARATOR_RE.test(line.trim())) {
      pushCurrent();
      continue;
    }
    current.push(line);
  }
  pushCurrent();
  return sections.length ? (
    <div className="news-rich">{sections.map((sec, idx) => renderSection(sec, idx))}</div>
  ) : (
    <div className="news-plain">{str}</div>
  );
}

function SocialButtons() {
  return (
    <div className="news-foot-socials">
      {FOOTER_SOCIALS.map((item) => (
        <button
          key={item.url}
          className={`btn btn-secondary social-btn${item.variant ? ` social-btn-${item.variant}` : ''}`}
          onClick={() => window.api.openExternal(item.url)}
        >
          <span className="material-icons">{item.icon}</span>
          {item.label}
        </button>
      ))}
    </div>
  );
}

function VersionsView({ onContinue }) {
  const [countdown, setCountdown] = useState(5);
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);
  const ready = countdown <= 0;
  return (
    <div className="news-card">
      <header className="news-header drag-region ver-head">
        <img src="./assets/img/logo.png" alt="Bingo" className="news-logo" />
        <div className="news-brand-block">
          <div className="news-brand">BINGO</div>
          <div className="news-tagline">Important · browser versions</div>
        </div>
      </header>
      <div className="news-body">
        <div className="ver-banner">
          <span className="material-icons ver-banner-icon">bolt</span>
          <div className="ver-banner-text">
            <b>Use these browser versions for the best booking success.</b>
            <span>The newest browsers (Chromium 151) are being flagged at the gate and book far less reliably.</span>
          </div>
        </div>
        <div className="ver-list">
          {BROWSER_GUIDES.map((guide) => (
            <div className="ver-item" style={{ borderLeftColor: guide.color }} key={guide.method}>
              <div className="ver-item-top">
                <span className="ver-icon" style={{ background: guide.color }}>
                  <span className="material-icons">{guide.icon}</span>
                </span>
                <div className="ver-item-info">
                  <div className="ver-item-method" style={{ color: guide.color }}>{guide.method}</div>
                  <div className="ver-item-version">{guide.version}</div>
                </div>
                <button
                  className="btn ver-dl"
                  style={{ background: guide.color }}
                  onClick={() => window.api.openExternal(guide.url)}
                >
                  <span className="material-icons">download</span>Download
                </button>
              </div>
              <details className="ver-steps">
                <summary>
                  <span className="material-icons">tune</span>How to stop auto-update (so it stays on 149)
                </summary>
                <ol>{guide.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </details>
            </div>
          ))}
        </div>
        <div className="ver-brave-note">
          <span className="material-icons">check_circle</span>
          Web 3 (Brave) is handled automatically inside Bingo — nothing to do there.
        </div>
      </div>
      <footer className="news-footer no-drag">
        <SocialButtons />
        <button className="btn btn-primary news-ok" onClick={onContinue} disabled={!ready}>
          {ready ? (
            <>Continue<span className="material-icons">arrow_forward</span></>
          ) : (
            <>Please read… {countdown}s</>
          )}
        </button>
      </footer>
    </div>
  );
}

const DEFAULT_NEWS = (
  <>
    <h3>Welcome to Bingo</h3>
    <p>Thanks for using Bingo. Join our community for tips, support, and updates.</p>
    <h3>What's new</h3>
    <ul>
      <li>Multi-account booking with isolated browser profiles</li>
      <li>Per-ticket browser selection (Chrome, Brave, Edge)</li>
      <li>Live status feed for every active booking</li>
    </ul>
    <h3>Need help?</h3>
    <p>Join the WhatsApp or Telegram channel below to talk to other users and the team.</p>
  </>
);

export default function NewsPage() {
  const [view, setView] = useState('news');
  const [newsText, setNewsText] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve(window.api.getNews?.())
      .then((res) => {
        const text = res && res.success ? String(res.news || '').trim() : '';
        if (active && text) setNewsText(text);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (view === 'versions') {
    return <VersionsView onContinue={() => setView('news')} />;
  }

  const trainingLink = COMMUNITY_LINKS.find((item) => item.key === 'training');

  return (
    <div className="news-card">
      <header className="news-header drag-region">
        <img src="./assets/img/logo.png" alt="Bingo" className="news-logo" />
        <div className="news-brand-block">
          <div className="news-brand">BINGO</div>
          <div className="news-tagline">Latest news &amp; updates</div>
        </div>
        {trainingLink && (
          <button
            type="button"
            className="news-training no-drag"
            onClick={() => window.api.openExternal(trainingLink.url)}
            title="BINGO TRAINING CENTER - learn how to use Bingo (Telegram)"
          >
            <span className="material-icons news-training-icon">school</span>
            <span className="news-training-text">
              <span className="news-training-title">BINGO TRAINING CENTER</span>
              <span className="news-training-sub">Learn how to use Bingo</span>
            </span>
            <span className="material-icons news-training-arrow">arrow_forward</span>
          </button>
        )}
      </header>
      <div className="news-body">
        <div className="news-content">
          {loaded ? (newsText == null ? DEFAULT_NEWS : renderNewsBody(newsText)) : null}
        </div>
      </div>
      <footer className="news-footer no-drag">
        <SocialButtons />
        <button className="btn btn-primary news-ok" onClick={() => window.api.newsAcknowledged()}>
          <span className="material-icons">check_circle</span>OK · Open Software
        </button>
      </footer>
    </div>
  );
}
