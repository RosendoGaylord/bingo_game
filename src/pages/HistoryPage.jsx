/**
 * Reconstructed Booking History page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/history-BH_ggK_o.js
 * IPC contract: window.api.history.{list, remove, removeAll, getPendingFilter, onApplyFilter, closeMe}
 */

import React, { useEffect, useMemo, useState } from 'react';
import { isoToDMY } from '../shared/utils.js';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatBookedAt(raw) {
  if (!raw) return '—';
  const d = new Date(raw.includes('Z') || raw.includes('+') ? raw : raw.replace(' ', 'T') + 'Z');
  if (Number.isNaN(d.getTime())) return raw;
  return `${pad2(d.getDate())} ${MONTHS[d.getMonth()]} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function parseBookedAtMs(raw) {
  if (!raw) return null;
  const d = new Date(raw.includes('Z') || raw.includes('+') ? raw : raw.replace(' ', 'T') + 'Z');
  return Number.isNaN(d.getTime()) ? null : d.getTime();
}

function todayIST() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

function cutoffMs(filterKey) {
  if (filterKey === 'all') return -Infinity;
  const today = todayIST();
  if (filterKey === 'today') return new Date(`${today}T00:00:00+05:30`).getTime();
  if (filterKey === '7d') return Date.now() - 604800000;
  if (filterKey === '30d') return Date.now() - 2592000000;
  if (filterKey === 'month') {
    const [y, m] = today.split('-');
    return new Date(`${y}-${m}-01T00:00:00+05:30`).getTime();
  }
  return -Infinity;
}

export function matchesHistoryFilter(entry, filterKey, today) {
  if (filterKey === 'all') return true;
  if (filterKey === 'upcoming') return !!entry.journey_date && entry.journey_date >= today;
  if (filterKey === 'past') return !!entry.journey_date && entry.journey_date < today;
  const ms = parseBookedAtMs(entry.booked_at);
  return ms !== null && ms >= cutoffMs(filterKey);
}

export const HISTORY_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming Journey' },
  { key: 'past', label: 'Past Journey' },
  { key: 'today', label: 'Today' },
  { key: '7d', label: 'Last 7 days' },
  { key: '30d', label: 'Last 30 days' },
  { key: 'month', label: 'This month' },
];

export default function HistoryPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [irctcFilter, setIrctcFilter] = useState(null);
  const toast = useToast();
  const confirmModal = useConfirmModal();

  const loadHistory = async () => {
    setLoading(true);
    try {
      const list = await window.api.history.list();
      setEntries(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error(err);
      toast.show('Failed to load history.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
    (async () => {
      const pending = await window.api.history.getPendingFilter();
      if (pending) setIrctcFilter(pending);
    })();
    const unsub = window.api.history.onApplyFilter((next) => setIrctcFilter(next || null));
    return () => unsub?.();
  }, []);

  const handleDelete = async (entry) => {
    if (await confirmModal.ask(`Delete history entry for PNR ${entry.pnr_masked}?`)) {
      await window.api.history.remove(entry.id);
      toast.show('Deleted', 'success');
      loadHistory();
    }
  };

  const handleClearAll = async () => {
    if (
      entries.length &&
      (await confirmModal.ask(
        `Delete ALL ${entries.length} history entries? This cannot be undone.`,
        'Clear History',
      ))
    ) {
      await window.api.history.removeAll();
      toast.show('History cleared.', 'success');
      loadHistory();
    }
  };

  const byIrctc = useMemo(
    () => (irctcFilter ? entries.filter((e) => e.irctc_id === irctcFilter.irctcId) : entries),
    [entries, irctcFilter],
  );

  const visible = useMemo(() => {
    if (filter === 'all') return byIrctc;
    const today = todayIST();
    const filtered = byIrctc.filter((e) => matchesHistoryFilter(e, filter, today));
    if (filter === 'upcoming' || filter === 'past') {
      const dir = filter === 'upcoming' ? 1 : -1;
      filtered.sort(
        (a, b) => dir * String(a.journey_date || '').localeCompare(String(b.journey_date || '')),
      );
    }
    return filtered;
  }, [byIrctc, filter]);

  const today = todayIST();

  return (
    <div className="hist-shell">
      <header className="hist-header drag-region">
        <div className="window-brand no-drag">
          <img src="./assets/img/logo.png" alt="Bingo" />
        </div>
        <div className="hist-title">
          <span className="material-icons">history</span>Booking History
        </div>
        <button
          className="hist-close no-drag"
          title="Close"
          onClick={() => window.api.history.closeMe()}
        >
          <span className="material-icons">close</span>
        </button>
      </header>
      {irctcFilter && (
        <div className="hist-irctc-chip no-drag">
          <span className="material-icons">badge</span>
          Showing bookings for <strong>{irctcFilter.username}</strong>
          <button
            className="hist-irctc-chip-clear"
            title="Clear this filter"
            onClick={() => setIrctcFilter(null)}
          >
            <span className="material-icons">close</span>
          </button>
        </div>
      )}
      <div className="hist-filters no-drag">
        {HISTORY_FILTERS.map((f) => {
          const count =
            f.key === 'all'
              ? byIrctc.length
              : byIrctc.filter((e) => matchesHistoryFilter(e, f.key, today)).length;
          return (
            <button
              key={f.key}
              className={`hist-filter-pill ${filter === f.key ? 'is-active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              <span className="hist-filter-count">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="hist-table-wrap">
        <div className="hist-row hist-head">
          <div>#</div><div>PNR</div><div>Ticket</div><div>IRCTC ID</div>
          <div>Train</div><div>Route</div><div>Class</div><div>Date</div>
          <div>Gateway</div><div>Amount</div><div>Booked</div><div />
        </div>
        <div className="hist-rows">
          {loading ? (
            <div className="hist-empty">Loading…</div>
          ) : visible.length === 0 ? (
            <div className="hist-empty">
              {entries.length === 0 ? (
                'No booking history yet. Bookings appear here once a PNR is generated.'
              ) : (
                <>
                  No entries match the{' '}
                  <strong>{HISTORY_FILTERS.find((f) => f.key === filter)?.label}</strong> filter.
                </>
              )}
            </div>
          ) : (
            visible.map((entry, idx) => (
              <div className="hist-row" key={entry.id}>
                <div className="hist-col-sno">{idx + 1}</div>
                <div className="hist-col-pnr" title={entry.pnr_masked}>{entry.pnr_masked || '—'}</div>
                <div className="hist-col-name" title={entry.ticket_name}>{entry.ticket_name || '—'}</div>
                <div className="hist-col-irctc" title={entry.irctc_username}>{entry.irctc_username || '—'}</div>
                <div className="hist-col-train" title={entry.train_name || ''}>
                  <div className="hist-train-no">{entry.train_number || '—'}</div>
                  {entry.train_name && <div className="hist-train-name">{entry.train_name}</div>}
                </div>
                <div className="hist-col-route">{entry.from_code || '?'} → {entry.to_code || '?'}</div>
                <div className="hist-col-class"><span className="pill">{entry.travel_class || '—'}</span></div>
                <div className="hist-col-date">{isoToDMY(entry.journey_date)}</div>
                <div className="hist-col-gw">{entry.gateway || '—'}</div>
                <div className="hist-col-amt">{entry.amount ? `₹${entry.amount}` : '—'}</div>
                <div className="hist-col-when">{formatBookedAt(entry.booked_at)}</div>
                <div className="hist-col-actions">
                  <button className="hist-del" title="Delete" onClick={() => handleDelete(entry)}>
                    <span className="material-icons">delete_outline</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <footer className="hist-footer no-drag">
        <span className="hist-count">
          {filter === 'all'
            ? `${byIrctc.length} ${byIrctc.length === 1 ? 'entry' : 'entries'}`
            : `${visible.length} of ${byIrctc.length} ${byIrctc.length === 1 ? 'entry' : 'entries'}`}
        </span>
        <div className="hist-footer-actions">
          <button className="btn hist-btn-refresh" onClick={loadHistory}>
            <span className="material-icons">refresh</span>Refresh
          </button>
          <button className="btn hist-btn-clear" disabled={!entries.length} onClick={handleClearAll}>
            <span className="material-icons">delete_sweep</span>Clear all
          </button>
        </div>
      </footer>
      {toast.element}
      {confirmModal.element}
    </div>
  );
}
