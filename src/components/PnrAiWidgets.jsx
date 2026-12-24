/**
 * Reconstructed PNR AI inline chat widgets for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/pnr-ai-BZ7Hy7OG.js (lines 426-482, 499-540, 593-642)
 */

import React, { useEffect, useState } from 'react';
import { formatTicketDateDMY, normalizeGender, todayLocalISO } from '../shared/pnrAiHelpers.js';

function renderInlineMarkdown(text) {
  const nodes = [];
  const re = /\*\*([^*\n]+)\*\*|`([^`\n]+)`/g;
  let last = 0;
  let m;
  let key = 0;
  const src = String(text || '');
  while ((m = re.exec(src)) !== null) {
    if (m.index > last) nodes.push(src.slice(last, m.index));
    nodes.push(
      m[1] == null ? (
        <code className="ai-code" key={key++}>
          {m[2]}
        </code>
      ) : (
        <b key={key++}>{m[1]}</b>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < src.length) nodes.push(src.slice(last));
  return nodes;
}

export function AiMessageBubble({ text, variant, animate, listRef, onDone }) {
  const full = String(text ?? '');
  const [shown, setShown] = useState(animate ? '' : full);

  useEffect(() => {
    if (!animate) {
      setShown(full);
      if (onDone) onDone();
      return;
    }
    let idx = 0;
    const step = Math.max(1, Math.ceil(full.length / 50));
    const timer = setInterval(() => {
      idx = Math.min(full.length, idx + step);
      setShown(full.slice(0, idx));
      const el = listRef && listRef.current;
      if (el) el.scrollTop = el.scrollHeight;
      if (idx >= full.length) {
        clearInterval(timer);
        if (onDone) onDone();
      }
    }, 16);
    return () => clearInterval(timer);
  }, [full, animate]);

  const typing = animate && shown.length < full.length;
  return (
    <div
      className={`ai-bubble ${variant === 'info' ? 'is-info' : ''} ${variant === 'error' ? 'is-error' : ''} ${typing ? 'is-typing' : ''}`.trim()}
    >
      {renderInlineMarkdown(shown)}
      {typing && <span className="ai-caret" />}
    </div>
  );
}

export function AiAvailabilityCard({ avail }) {
  const a = avail || {};
  const status = a.status || 'unknown';
  const word =
    status === 'avail' ? 'Available' : status === 'rac' ? 'RAC' : status === 'wl' ? 'Waitlist / Regret' : 'Checked';
  return (
    <div className={`ai-avail is-${status}`}>
      <div className="ai-avail-top">
        <span className="material-icons ai-avail-ico">event_seat</span>
        <div className="ai-avail-head">
          <div className="ai-avail-train">
            {a.train}
            {a.name ? ` - ${a.name}` : ''}
          </div>
          <div className="ai-avail-meta">
            {a.from} → {a.to} · {a.cls}/{a.quota}
            {a.date ? ` · ${formatTicketDateDMY(a.date)}` : ''}
          </div>
        </div>
      </div>
      <div className="ai-avail-row">
        <span className="ai-avail-word">{word}</span>
        <span className="ai-avail-badge">{a.label}</span>
        {a.fare != null && <span className="ai-avail-fare">₹{a.fare}</span>}
      </div>
    </div>
  );
}

export function AiSecretForm({ mode, username, mobile, onSave, onCancel }) {
  const [user, setUser] = useState(username || '');
  const [password, setPassword] = useState('');
  const [mob, setMob] = useState(mobile || '');
  const [showPw, setShowPw] = useState(false);
  const isAdd = mode === 'add';
  const canSave = (!isAdd || user.trim()) && password.length > 0;

  return (
    <div className="ai-secret">
      {isAdd && (
        <input
          className="ai-secret-in"
          placeholder="IRCTC username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          autoFocus
        />
      )}
      <div className="ai-secret-pw">
        <input
          className="ai-secret-in"
          type={showPw ? 'text' : 'password'}
          placeholder={isAdd ? 'Password' : 'New password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus={!isAdd}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && canSave) onSave({ username: user, password, mobile: mob });
          }}
        />
        <button
          type="button"
          className="ai-secret-eye"
          title={showPw ? 'Hide' : 'Show'}
          onClick={() => setShowPw((v) => !v)}
        >
          <span className="material-icons">{showPw ? 'visibility_off' : 'visibility'}</span>
        </button>
      </div>
      {isAdd && (
        <input
          className="ai-secret-in"
          placeholder="Mobile (optional)"
          value={mob}
          onChange={(e) => setMob(e.target.value)}
        />
      )}
      <div className="ai-secret-note">
        <span className="material-icons">lock</span>Saved on this PC only - the password is not sent to the AI.
      </div>
      <div className="ai-secret-btns">
        <button
          type="button"
          className="ai-secret-save"
          disabled={!canSave}
          onClick={() => onSave({ username: user, password, mobile: mob })}
        >
          {isAdd ? 'Save IRCTC ID' : 'Update password'}
        </button>
        <button type="button" className="ai-secret-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export function AiTicketCard({ t }) {
  const ticket = t || {};
  const rows = [
    ['Route', `${ticket.from || '?'} → ${ticket.to || '?'}`],
    ['Date', ticket.date ? formatTicketDateDMY(ticket.date) : '-'],
    ['Train', ticket.train || '-'],
    ['Class / Quota', `${ticket.class || '-'} / ${ticket.quota || '-'}`],
    [
      'Passengers',
      (ticket.passengers || []).map((p) => `${p.name} ${p.age}${p.gender || ''}`).join(', ') || '-',
    ],
    ['IRCTC ID', ticket.irctc_account || '-'],
    ['Payment', ticket.payment || '-'],
    ['IP', ticket.ip || 'Home IP'],
  ];
  return (
    <div className="ai-tkt">
      <div className="ai-tkt-head">
        <span className="material-icons">confirmation_number</span>
        {ticket.name || 'Ticket'}
      </div>
      {rows.map(([k, v]) => (
        <div className="ai-tkt-row" key={k}>
          <span className="ai-tkt-k">{k}</span>
          <span className="ai-tkt-v">{v}</span>
        </div>
      ))}
    </div>
  );
}

export function AiPassengerEditor({ initial, onDone }) {
  const [list, setList] = useState(
    Array.isArray(initial)
      ? initial
          .filter((p) => p && p.name && String(p.age).trim())
          .map((p) => ({
            name: String(p.name).trim(),
            age: String(p.age).trim(),
            gender: normalizeGender(p.gender),
          }))
      : [],
  );
  const [name, setName] = useState(() => {
    const partial = Array.isArray(initial) && initial.find((p) => p && p.name && !String(p.age || '').trim());
    return partial ? String(partial.name) : '';
  });
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('M');

  const addOne = () => {
    const n = name.trim();
    const a = String(age).trim();
    if (!n || !a) return;
    setList((prev) => [...prev, { name: n, age: a, gender }]);
    setName('');
    setAge('');
    setGender('M');
  };

  return (
    <div className="ai-pax">
      {list.length > 0 && (
        <div className="ai-pax-list">
          {list.map((p, idx) => (
            <span className="ai-pax-tag" key={idx}>
              {p.name} · {p.age} · {p.gender}
              <button onClick={() => setList((prev) => prev.filter((_, i) => i !== idx))} title="Remove">
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="ai-pax-form">
        <input
          className="ai-pax-name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addOne();
          }}
        />
        <input
          className="ai-pax-age"
          type="number"
          min="1"
          max="120"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addOne();
          }}
        />
        <div className="ai-pax-gender">
          {['M', 'F', 'T'].map((g) => (
            <button className={gender === g ? 'on' : ''} onClick={() => setGender(g)} key={g}>
              {g}
            </button>
          ))}
        </div>
        <button className="ai-pax-add" onClick={addOne} disabled={!name.trim() || !String(age).trim()}>
          + Add
        </button>
      </div>
      <button className="ai-pax-done" disabled={!list.length} onClick={() => onDone(list)}>
        Done ({list.length})
      </button>
    </div>
  );
}

export function AiDatePicker({ onSet, min }) {
  const [val, setVal] = useState('');
  return (
    <div className="ai-datepick">
      <input type="date" min={min || todayLocalISO()} value={val} onChange={(e) => setVal(e.target.value)} />
      <button disabled={!val} onClick={() => onSet(val)}>
        Set
      </button>
    </div>
  );
}
