/**
 * Reconstructed StationAutocomplete component for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/new-ticket-BOau84yt.js (lines 8-118)
 * Reads recovered dataset ./data/stations.json (8,464 stations).
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';

let cachedStations = null;

export async function loadStations() {
  if (cachedStations) return cachedStations;
  const res = await fetch('./data/stations.json');
  const raw = await res.json();
  cachedStations = raw
    .filter((s) => s && s.code && s.name)
    .map((s) => ({
      sc: s.code,
      en: s.name,
      search: `${s.code} ${s.name}`.toUpperCase(),
    }));
  return cachedStations;
}

export function searchStations(stations, query, limit = 20) {
  if (!query || !stations) return [];
  const q = query.toUpperCase();
  const exact = [];
  const codePrefix = [];
  const namePrefix = [];
  const contains = [];
  for (const s of stations) {
    if (s.sc === q) exact.push(s);
    else if (s.sc.startsWith(q)) codePrefix.push(s);
    else if (s.en.startsWith(q)) namePrefix.push(s);
    else if (s.search.includes(q)) contains.push(s);
  }
  return [...exact, ...codePrefix, ...namePrefix, ...contains].slice(0, limit);
}

export default function StationAutocomplete({ value, onChange, placeholder, id }) {
  const [stations, setStations] = useState(null);
  const [open, setOpen] = useState(false);
  const [matches, setMatches] = useState([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    loadStations().then(setStations).catch(() => {});
  }, []);

  const updateMatches = useCallback(
    (query) => {
      const next = searchStations(stations, query);
      setMatches(next);
      setActiveIdx(next.length ? 0 : -1);
      setOpen(next.length > 0);
    },
    [stations],
  );

  const handleChange = (e) => {
    const val = e.target.value;
    onChange(val);
    if (!val.trim()) {
      setOpen(false);
      return;
    }
    updateMatches(val.trim());
  };

  const pick = (idx) => {
    if (idx < 0 || idx >= matches.length) return;
    onChange(matches[idx].sc);
    setOpen(false);
    setMatches([]);
    setActiveIdx(-1);
  };

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector('.ac-item.is-active');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [activeIdx, open]);

  return (
    <div className="ac-wrap">
      <input
        ref={inputRef}
        id={id}
        className="bingo-input"
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        value={value || ''}
        onChange={handleChange}
        onKeyDown={(e) => {
          if (!open) {
            if (e.key === 'ArrowDown' && value?.trim()) updateMatches(value.trim());
            return;
          }
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx((i) => Math.min(matches.length - 1, i + 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx((i) => Math.max(0, i - 1));
          } else if (e.key === 'Enter' && activeIdx >= 0) {
            e.preventDefault();
            pick(activeIdx);
          } else if (e.key === 'Tab' && activeIdx >= 0) {
            pick(activeIdx);
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
        onFocus={() => {
          if (value?.trim()) updateMatches(value.trim());
        }}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
      />
      {open && (
        <div ref={listRef} className="ac-dropdown">
          {matches.length ? (
            matches.map((s, idx) => (
              <div
                key={s.sc}
                className={`ac-item${idx === activeIdx ? ' is-active' : ''}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(idx);
                }}
              >
                <span className="ac-code">{s.sc}</span>
                <span className="ac-name">{s.en}</span>
              </div>
            ))
          ) : (
            <div className="ac-empty">No matches</div>
          )}
        </div>
      )}
    </div>
  );
}
