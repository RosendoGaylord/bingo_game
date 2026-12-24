/**
 * Reconstructed Open Tickets page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/open-ticket-BW2IrsRb.js
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BraveColorIcon,
  ChromeColorIcon,
  CometColorIcon,
  EdgeColorIcon,
  IrctcAppIcon,
  OperaColorIcon,
  RailOneIcon,
} from '../components/BrowserIcons.jsx';
import { classLabel, isoToDMY, quotaLabel } from '../shared/utils.js';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

const WEB6_BROWSERS = [
  { id: 'chrome', name: 'Chrome', Logo: ChromeColorIcon },
  { id: 'comet', name: 'Comet', Logo: CometColorIcon },
];

const METHOD_META = {
  web2: { label: 'Web 2', browser: 'Edge', logos: [EdgeColorIcon] },
  web3: { label: 'Web 3', browser: 'Brave', logos: [BraveColorIcon] },
  web5: { label: 'Web 5', browser: 'Opera', logos: [OperaColorIcon] },
  web7: { label: 'Web 7', browser: 'Opera GX', logos: [OperaColorIcon] },
  web6: { label: 'Web 6', web6: true },
  app_lite: {
    label: 'App Lite',
    browser: 'No tokens required',
    app: true,
    hint: 'open any number of Pairs - each a different IP',
  },
  app_premium: { label: 'App Premium', browser: 'No tokens required', app: true, premium: true },
  railone: { label: 'RailOne', browser: 'No tokens required', app: true, railone: true },
};

const WEB_METHODS = ['web2', 'web3', 'web5', 'web6', 'web7'];
const PAIR_APP_LITE = { pair: 'Pair 3', mkey: 'app_lite', note: 'With IP' };
const PAIR_APP_PREMIUM = { pair: 'Pair 4', mkey: 'app_premium' };
const PAIR_RAILONE = { pair: 'Pair 5', mkey: 'railone' };
const AC_PAIRS = [{ pair: 'Pair 1', mkey: 'web2' }, { pair: 'Pair 2', mkey: 'web3' }, PAIR_APP_LITE, PAIR_APP_PREMIUM];
const SL_PAIRS = [{ pair: 'Pair 1', mkey: 'web5' }, { pair: 'Pair 2', mkey: 'web6' }, PAIR_APP_LITE, PAIR_APP_PREMIUM];

const REC_WINDOW_START_MIN = 570; // 09:30 IST
const REC_WINDOW_END_MIN = 675; // 11:15 IST

export const DATE_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'today', label: 'Today' },
  { key: 'tomorrow', label: 'Tomorrow' },
  { key: 'in2', label: 'In 2 days' },
  { key: 'in3', label: 'In 3 days' },
  { key: 'week', label: 'This week' },
];

export const TRAVEL_CLASSES = ['2S', 'SL', '3A', '2A', '1A', 'CC', 'EC', '3E'];
export const TRAVEL_QUOTAS = ['TQ', 'PT', 'GN', 'LD', 'SS', 'DP', 'HP'];

function istDateOffset(days) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(
    new Date(Date.now() + days * 86400000),
  );
}

function istMinutesNow() {
  const d = new Date(Date.now() + 19800000);
  return d.getUTCHours() * 60 + d.getUTCMinutes();
}

export function matchesDateFilter(dateStr, filterKey) {
  const d = String(dateStr || '').slice(0, 10);
  if (!d) return false;
  if (filterKey === 'today') return d === istDateOffset(0);
  if (filterKey === 'tomorrow') return d === istDateOffset(1);
  if (filterKey === 'in2') return d === istDateOffset(2);
  if (filterKey === 'in3') return d === istDateOffset(3);
  if (filterKey === 'week') return d >= istDateOffset(0) && d <= istDateOffset(6);
  return true;
}

export function availabilityBadgeClass(label) {
  const s = String(label || '').toUpperCase();
  if (/AVAILABLE|AVBL|\bAVL\b|CURR_AVBL/.test(s)) return 'avl-ok';
  if (/\bRAC\b/.test(s)) return 'avl-rac';
  if (/WL|WAIT|GNWL|PQWL|RLWL|TQWL/.test(s)) return 'avl-wl';
  if (/REGRET|NOT AVAIL|CHART|DEPART/.test(s)) return 'avl-no';
  return 'avl-unk';
}

export default function OpenTicketPage() {
  const [tickets, setTickets] = useState([]);
  const ticketsRef = useRef(tickets);
  ticketsRef.current = tickets;

  const [dateFilter, setDateFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const [importing, setImporting] = useState(false);
  const [selected, setSelected] = useState(() => new Set());
  const [deletingPast, setDeletingPast] = useState(false);
  const deletingPastRef = useRef(false);
  const [recState, setRecState] = useState(null);
  const [avlState, setAvlState] = useState({});
  const [tokenStatus, setTokenStatus] = useState(null);
  const [hasPremium, setHasPremium] = useState(null);
  const [hasDirectApp, setHasDirectApp] = useState(false);
  const [hasApp, setHasApp] = useState(false);
  const [hasRailOne, setHasRailOne] = useState(false);
  const [pairStatus, setPairStatus] = useState(null);
  const rowsRef = useRef(null);
  const toast = useToast();
  const confirmModal = useConfirmModal();

  const toggleSort = (col) =>
    setSort((prev) =>
      !prev || prev.col !== col
        ? { col, dir: 'asc' }
        : prev.dir === 'asc'
          ? { col, dir: 'desc' }
          : null,
    );

  const sortHeader = (col, label, align) => {
    const active = sort?.col === col;
    const ascDesc = col === 'date' ? 'oldest first' : col === 'trainno' ? 'low to high' : 'A to Z';
    const descDesc = col === 'date' ? 'newest first' : col === 'trainno' ? 'high to low' : 'Z to A';
    const title = active
      ? sort.dir === 'asc'
        ? `${label}: ${ascDesc} (click for ${descDesc})`
        : `${label}: ${descDesc} (click to clear)`
      : `Sort by ${label.toLowerCase()}`;
    return (
      <div
        className={`ot-sort-th${active ? ' is-active' : ''}${align === 'left' ? ' ot-sort-th-left' : ''}`}
        onClick={() => toggleSort(col)}
        title={title}
      >
        {label}
        <span className="ot-sort-ico">{active ? (sort.dir === 'asc' ? '↑' : '↓') : '⇅'}</span>
      </div>
    );
  };

  const loadTickets = async () => {
    try {
      setTickets(await window.api.tickets.list());
    } catch (err) {
      console.error(err);
      toast.show('Failed to load tickets.', 'error');
    }
  };

  useEffect(() => {
    loadTickets();
    const unsub = window.api.openTicket.onTicketsChanged(loadTickets);
    return () => unsub?.();
  }, []);

  useEffect(() => {
    let alive = true;
    const check = async () => {
      try {
        const res = await window.api.dailyPass.status();
        if (alive) setHasPremium(res ? !!res.paid : null);
      } catch {
        if (alive) setHasPremium(null);
      }
    };
    check();
    const id = setInterval(check, 60000);
    const unsub = window.api.dailyPass.onChanged?.(check);
    window.addEventListener('focus', check);
    return () => {
      alive = false;
      clearInterval(id);
      unsub?.();
      window.removeEventListener('focus', check);
    };
  }, []);

  useEffect(() => {
    const apply = (s) => {
      const m = Array.isArray(s?.methods) ? s.methods : null;
      const dm = Array.isArray(s?.demo_methods) ? s.demo_methods : null;
      setHasDirectApp((!!m && m.includes('direct_app')) || (!!s?.is_demo && !!dm && dm.includes('direct_app')));
      setHasApp((!!m && m.includes('app')) || (!!s?.is_demo && !!dm && dm.includes('app')));
      setHasRailOne((!!m && m.includes('railone')) || (!!s?.is_demo && !!dm && dm.includes('railone')));
    };
    window.api.settings.get().then(apply).catch(() => {});
    return window.api.settings.onChanged(apply);
  }, []);

  useEffect(() => {
    let alive = true;
    const checkPair = async () => {
      try {
        const res = await window.api.app.pairStatus();
        const now = Date.now();
        const devices = res?.ok && Array.isArray(res.devices) ? res.devices : [];
        const live = devices.find((d) => d.connected || (d.lastSeenAt && now - d.lastSeenAt < 60000));
        if (alive) {
          setPairStatus({
            live: !!live,
            label: live ? live.label || 'Your phone' : null,
            paired: devices.length > 0,
          });
        }
      } catch {
        if (alive) setPairStatus(null);
      }
    };
    checkPair();
    const id = setInterval(checkPair, 10000);
    const unsub = window.api.app.onPairEvent?.(() => checkPair());
    window.addEventListener('focus', checkPair);
    return () => {
      alive = false;
      clearInterval(id);
      unsub?.();
      window.removeEventListener('focus', checkPair);
    };
  }, []);

  useEffect(() => {
    let alive = true;
    const checkTokens = async () => {
      try {
        const res = await window.api.app.tokenStatus();
        if (alive) setTokenStatus(res || null);
      } catch {
        if (alive) setTokenStatus(null);
      }
    };
    checkTokens();
    const id = setInterval(checkTokens, 12000);
    window.addEventListener('focus', checkTokens);
    return () => {
      alive = false;
      clearInterval(id);
      window.removeEventListener('focus', checkTokens);
    };
  }, []);

  const isExpired = (ticket) => {
    const d = String(ticket.journey_date || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
    const today = istDateOffset(0);
    if (['TQ', 'PT', 'CK'].includes(String(ticket.quota || '').toUpperCase())) {
      return d <= today || (d === istDateOffset(1) && istMinutesNow() >= 690);
    }
    return d < today;
  };

  const checkAvailability = async (ticket) => {
    const current = ticketsRef.current.find((t) => t.id === ticket.id) || ticket;
    setAvlState((prev) => ({ ...prev, [current.id]: { loading: true } }));
    const route = `${current.from_code}→${current.to_code}`;
    const quota = (current.quota || 'GN').toUpperCase();
    try {
      const res = await window.api.openTicket.checkAvailability({
        trainNumber: current.train_number,
        klass: current.travel_class,
        quota,
        from: current.from_code,
        to: current.to_code,
        journeyDate: current.journey_date,
      });
      setAvlState((prev) => ({ ...prev, [current.id]: { loading: false } }));
      if (res?.label) {
        toast.show(
          <span className="ot-avl-toast">
            <span className="ot-avl-toast-ctx">{route} · {current.travel_class} · {quota}</span>
            <span className={`ot-avl-badge ${availabilityBadgeClass(res.label)}`}>{res.label}</span>
          </span>,
          'accent',
        );
      } else {
        toast.show(`${route} · ${current.travel_class} — availability not available right now`, 'error');
      }
    } catch {
      setAvlState((prev) => ({ ...prev, [current.id]: { loading: false } }));
      toast.show('Could not fetch availability', 'error');
    }
  };

  const updateField = async (ticket, field, value, errMsg) => {
    if (!value || value === ticket[field]) return;
    const prevVal = ticket[field];
    setTickets((list) => list.map((t) => (t.id === ticket.id ? { ...t, [field]: value } : t)));
    try {
      await window.api.tickets.update(ticket.id, { [field]: value });
    } catch {
      setTickets((list) => list.map((t) => (t.id === ticket.id ? { ...t, [field]: prevVal } : t)));
      toast.show(errMsg, 'error');
    }
  };

  const handleOpen = async (ticket) => {
    const mins = istMinutesNow();
    if (mins < REC_WINDOW_START_MIN || mins > REC_WINDOW_END_MIN) {
      window.api.tickets.open(ticket.id);
      toast.show(`Launching ${ticket.name}...`);
      return;
    }
    let used = [];
    try {
      used = await window.api.tickets.methodsUsedToday();
    } catch {}
    setRecState({ ticket, used: Array.isArray(used) ? used : [] });
  };

  const confirmOpen = () => {
    const ticket = recState?.ticket;
    setRecState(null);
    if (ticket) {
      window.api.tickets.open(ticket.id);
      toast.show(`Launching ${ticket.name}...`);
    }
  };

  const handleDuplicate = async (ticket) => {
    try {
      const dup = await window.api.tickets.duplicate(ticket.id);
      toast.show(`Duplicated as "${dup?.name || ticket.name}"`, 'success');
      loadTickets();
    } catch (err) {
      console.error(err);
      toast.show('Failed to duplicate ticket.', 'error');
    }
  };

  const copyTicketCodes = async (ids) => {
    try {
      const res = await window.api.tickets.exportCode(ids && ids.length ? ids : null);
      if (!res?.ok) return toast.show(res?.error || 'Nothing to copy.', 'error');
      await navigator.clipboard.writeText(res.code);
      toast.show(
        `Copied ${res.count} ticket${res.count === 1 ? '' : 's'} - paste on another PC via Import.`,
        'success',
      );
    } catch (err) {
      console.error(err);
      toast.show('Could not copy tickets.', 'error');
    }
  };

  const handleImport = async () => {
    const code = importText.trim();
    if (!code || importing) return;
    setImporting(true);
    try {
      const res = await window.api.tickets.importCode(code);
      if (!res?.ok) {
        toast.show(res?.error || 'Import failed.', 'error');
        setImporting(false);
        return;
      }
      const added = res.result?.added?.tickets || 0;
      const skipped = res.result?.skipped?.tickets || 0;
      if (added) {
        toast.show(
          `Imported ${added} ticket${added === 1 ? '' : 's'}${skipped ? `, ${skipped} already existed` : ''}.`,
          'success',
        );
      } else {
        toast.show(skipped ? `All ${skipped} ticket${skipped === 1 ? '' : 's'} already existed.` : 'Nothing to import.', 'info');
      }
      setImportText('');
      setShowImport(false);
      loadTickets();
    } catch (err) {
      console.error(err);
      toast.show('Import failed.', 'error');
    }
    setImporting(false);
  };

  const handleDelete = async (ticket) => {
    if (await confirmModal.ask(`Delete ticket "${ticket.name}"?`)) {
      await window.api.tickets.remove(ticket.id);
      toast.show(`Deleted ${ticket.name}`, 'success');
      loadTickets();
    }
  };

  const handleDeleteAll = async () => {
    if (
      tickets.length &&
      (await confirmModal.ask(`Delete ALL ${tickets.length} saved tickets? This cannot be undone.`, 'Delete All'))
    ) {
      await window.api.tickets.removeAll();
      toast.show('All tickets deleted.', 'success');
      loadTickets();
    }
  };

  const expiredCount = tickets.filter(isExpired).length;

  const handleDeletePast = async () => {
    if (deletingPastRef.current || !expiredCount) return;
    deletingPastRef.current = true;
    setDeletingPast(true);
    try {
      const ok = await confirmModal.ask(
        "Delete all saved tickets that can no longer be booked - journey dates before today (IST), plus today's Tatkal tickets (their booking window has passed)? This cannot be undone.",
        'Delete past tickets',
      );
      if (!ok) return;
      const removed = await window.api.tickets.removeOutdated();
      await loadTickets();
      toast.show(
        removed ? `${removed} past ticket${removed === 1 ? '' : 's'} deleted.` : 'No past tickets to delete.',
        'success',
      );
    } catch {
      toast.show('Could not delete past tickets. Please try again.', 'error');
    } finally {
      deletingPastRef.current = false;
      setDeletingPast(false);
    }
  };

  const visible = useMemo(() => {
    let list = dateFilter === 'all' ? tickets : tickets.filter((t) => matchesDateFilter(t.journey_date, dateFilter));
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((t) =>
        [t.name, t.from_code, t.to_code, t.train_number, t.journey_date, t.quota, t.travel_class].some((v) =>
          String(v ?? '').toLowerCase().includes(q),
        ),
      );
    }
    if (sort) {
      const dir = sort.dir === 'asc' ? 1 : -1;
      const getters = {
        name: (t) => String(t.name || ''),
        from: (t) => String(t.from_code || ''),
        to: (t) => String(t.to_code || ''),
        trainno: (t) => String(t.train_number || ''),
        date: (t) => String(t.journey_date || '').slice(0, 10),
      };
      const get = getters[sort.col];
      list = [...list].sort((a, b) => dir * get(a).localeCompare(get(b), undefined, { numeric: true, sensitivity: 'base' }));
    }
    return list;
  }, [tickets, dateFilter, search, sort]);

  useEffect(() => {
    setSelected((prev) => {
      if (!prev.size) return prev;
      const valid = new Set(tickets.map((t) => t.id));
      const next = new Set([...prev].filter((id) => valid.has(id)));
      return next.size === prev.size ? prev : next;
    });
  }, [tickets]);

  const selectedIds = useMemo(() => tickets.filter((t) => selected.has(t.id)).map((t) => t.id), [tickets, selected]);
  const hasSelection = selectedIds.length > 0;
  const allVisibleSelected = visible.length > 0 && visible.every((t) => selected.has(t.id));

  const toggleSelect = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="ot-shell">
      <header className="ot-header drag-region">
        <div className="window-brand no-drag"><img src="./assets/img/logo.png" alt="Bingo" /></div>
        <div className="ot-title"><span className="material-icons">confirmation_number</span>Tickets</div>
        <div className="ot-header-actions no-drag">
          <div className="ot-header-search">
            <span className="material-icons">search</span>
            <input
              type="text"
              placeholder="Search name, station, train..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="ot-search-clear" title="Clear" onClick={() => setSearch('')}>
                <span className="material-icons">close</span>
              </button>
            )}
          </div>
          <button className="ot-header-history-btn" title="Booking history" onClick={() => window.api.openTicket.openHistory()}>
            <span className="material-icons">history</span>History
          </button>
          <button className="ot-close" title="Close" onClick={() => window.api.openTicket.closeMe()}>
            <span className="material-icons">close</span>
          </button>
        </div>
      </header>
      {hasDirectApp && pairStatus && (
        pairStatus.live ? (
          <button type="button" className="ot-direct-ready no-drag" onClick={() => window.api.tokens.openWindow('live')}>
            <span className="material-icons ot-direct-ready-icon">rocket_launch</span>
            <span className="ot-token-alert-text">
              <b>DIRECT APP</b> is ready! <b>{pairStatus.label}</b> is connected - live tokens stream straight from your phone. You're all set!
            </span>
            <span className="material-icons ot-direct-ready-spark">auto_awesome</span>
          </button>
        ) : (
          <button type="button" className="ot-token-alert ot-direct-alert no-drag" onClick={() => window.api.tokens.openWindow('live')}>
            <span className="material-icons ot-token-alert-bell">phonelink_off</span>
            <span className="ot-token-alert-text">
              <b>DIRECT APP</b> - Phone not connected. Open the Live Token app on your phone{pairStatus.paired ? '' : ' and pair it'} to use Direct App. <u>Connect phone</u>
            </span>
            <span className="material-icons ot-token-alert-arrow">open_in_new</span>
          </button>
        )
      )}
      {hasApp && tokenStatus?.license && (tokenStatus.cached === false || (Number(tokenStatus.freshRemaining) || 0) === 0) && (
        <div className="ot-token-alert ot-token-alert-row">
          <span className="material-icons ot-token-alert-bell" aria-hidden="true">notifications_active</span>
          <div className="ot-token-alert-content">
            <button type="button" className="ot-token-alert-main no-drag" onClick={() => window.api.tokens.openWindow('server')}>
              <span className="ot-token-alert-text">
                {tokenStatus.gate ? (
                  <><b>APP</b> - No fresh tokens for the {tokenStatus.gate.gateLabel} Tatkal time - generate after {tokenStatus.gate.cutoffLabel}. </>
                ) : (
                  <><b>APP</b> - No tokens, bookings will fail at Tatkal time. </>
                )}
                <span className="ot-token-alert-link">
                  <u>Generate tokens</u>
                  <span className="material-icons ot-token-alert-arrow" aria-hidden="true">open_in_new</span>
                </span>
              </span>
            </button>
            {hasPremium === false && (
              <>
                <span className="ot-premium-or">OR</span>
                <button type="button" className="ot-premium-upgrade no-drag" onClick={() => window.api.tokens.openWindow('notoken')}>
                  Upgrade to Premium
                </button>
              </>
            )}
          </div>
        </div>
      )}
      <div className="ot-table-wrap">
        <div className="ot-row ot-head">
          <div className="ot-col-check">
            <input
              type="checkbox"
              className="ot-check"
              checked={allVisibleSelected}
              ref={(el) => {
                if (el) el.indeterminate = !allVisibleSelected && visible.some((t) => selected.has(t.id));
              }}
              onChange={() =>
                setSelected((prev) => {
                  const next = new Set(prev);
                  visible.forEach((t) => (allVisibleSelected ? next.delete(t.id) : next.add(t.id)));
                  return next;
                })
              }
              disabled={!visible.length}
              title="Select all"
              aria-label="Select all tickets"
            />
          </div>
          <div>#</div>
          {sortHeader('name', 'Ticket', 'left')}
          {sortHeader('from', 'From')}
          {sortHeader('to', 'To')}
          {sortHeader('trainno', 'Train No')}
          {sortHeader('date', 'Date')}
          <div>Quota</div>
          <div>Class</div>
          <div>Actions</div>
        </div>
        <div ref={rowsRef} className="ot-rows">
          {visible.length === 0 ? (
            <div className="ot-empty">
              {tickets.length === 0 ? (
                <>No saved tickets yet. Click <strong>Book</strong> on the toolbar.</>
              ) : search.trim() ? (
                <>No tickets match <strong>"{search.trim()}"</strong>.</>
              ) : (
                <>No tickets match the <strong>{DATE_FILTERS.find((f) => f.key === dateFilter)?.label}</strong> filter.</>
              )}
            </div>
          ) : (
            visible.map((t, idx) => (
              <div className={`ot-row${isExpired(t) ? ' is-expired' : ''}${selected.has(t.id) ? ' is-selected' : ''}`} key={t.id}>
                <div className="ot-col-check">
                  <input type="checkbox" className="ot-check" checked={selected.has(t.id)} onChange={() => toggleSelect(t.id)} aria-label={`Select ${t.name}`} />
                </div>
                <div className="ot-col-sno">{idx + 1}</div>
                <div className="ot-col-name" title={t.name}>{t.name}</div>
                <div className="ot-col-from">{t.from_code}</div>
                <div className="ot-col-to">{t.to_code}</div>
                <div className="ot-col-train">{t.train_number || '-'}</div>
                <div className="ot-col-date">{isoToDMY(t.journey_date)}</div>
                <div className="ot-col-quota">
                  <select
                    className="ot-class-select"
                    value={(t.quota || '').toUpperCase()}
                    title={`${quotaLabel(t.quota)} — click to change quota`}
                    onChange={(e) => updateField(t, 'quota', e.target.value, 'Could not change quota.')}
                  >
                    {!TRAVEL_QUOTAS.includes((t.quota || '').toUpperCase()) && t.quota ? (
                      <option value={(t.quota || '').toUpperCase()}>{(t.quota || '').toUpperCase()}</option>
                    ) : null}
                    {TRAVEL_QUOTAS.map((q) => <option value={q} key={q}>{q}</option>)}
                  </select>
                </div>
                <div className="ot-col-class">
                  <select
                    className="ot-class-select"
                    value={t.travel_class || ''}
                    title={`${classLabel(t.travel_class)} — click to change class`}
                    onChange={(e) => updateField(t, 'travel_class', e.target.value, 'Could not change class.')}
                  >
                    {!TRAVEL_CLASSES.includes(t.travel_class) && t.travel_class ? (
                      <option value={t.travel_class}>{t.travel_class}</option>
                    ) : null}
                    {TRAVEL_CLASSES.map((c) => <option value={c} key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="ot-col-actions">
                  <button className="ot-open" onClick={() => handleOpen(t)}><span className="material-icons">flash_on</span>Open</button>
                  <button className="ot-icon-btn is-avl" title="Check availability" onClick={() => checkAvailability(t)} disabled={avlState[t.id]?.loading}>
                    <span className={`material-icons${avlState[t.id]?.loading ? ' spin' : ''}`}>autorenew</span>
                  </button>
                  <button className="ot-icon-btn is-edit" title="Edit ticket" onClick={() => window.api.openTicket.edit(t.id)}>
                    <span className="material-icons">edit</span>
                  </button>
                  <button className="ot-icon-btn is-duplicate" title="Duplicate ticket" onClick={() => handleDuplicate(t)}>
                    <span className="material-icons">content_copy</span>
                  </button>
                  <button className="ot-icon-btn is-share" title="Copy ticket code" onClick={() => copyTicketCodes([t.id])}>
                    <span className="material-icons">ios_share</span>
                  </button>
                  <button className="ot-icon-btn is-danger" title="Delete ticket" onClick={() => handleDelete(t)}>
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <footer className="ot-footer no-drag">
        <div className="ot-footer-left">
          <span className="ot-count">
            {dateFilter === 'all'
              ? `${tickets.length} ticket${tickets.length === 1 ? '' : 's'}`
              : `${visible.length} of ${tickets.length} ticket${tickets.length === 1 ? '' : 's'}`}
          </span>
          <button className="btn btn-sm ot-btn-transfer" disabled={!tickets.length} onClick={() => copyTicketCodes(hasSelection ? selectedIds : null)}>
            <span className="material-icons">ios_share</span>
            {hasSelection ? `Copy ${selectedIds.length}` : 'Copy all'}
          </button>
          <button className="btn btn-sm ot-btn-transfer" onClick={() => setShowImport(true)}>
            <span className="material-icons">content_paste</span>Import
          </button>
        </div>
        <div className="ot-footer-actions">
          <button
            className="btn btn-sm ot-btn-open-all"
            disabled={hasSelection ? false : !visible.length}
            onClick={() => {
              if (hasSelection) {
                selectedIds.forEach((id) => window.api.tickets.open(id));
                toast.show(`Launching ${selectedIds.length} ticket${selectedIds.length === 1 ? '' : 's'}...`);
              } else if (visible.length) {
                window.api.tickets.openAll();
                toast.show(`Launching ${visible.length} tickets...`);
              }
            }}
          >
            <span className="material-icons">flash_on</span>
            {hasSelection ? `Launch ${selectedIds.length}` : 'Launch all'}
          </button>
          <button className="btn btn-sm ot-btn-delete-all" disabled={!expiredCount || deletingPast} onClick={handleDeletePast}>
            <span className="material-icons">event_busy</span>Delete past tickets
          </button>
          <button
            className="btn btn-sm ot-btn-delete-all"
            disabled={hasSelection ? false : !tickets.length}
            onClick={
              hasSelection
                ? async () => {
                    if (await confirmModal.ask(`Delete ${selectedIds.length} selected ticket${selectedIds.length === 1 ? '' : 's'}? This cannot be undone.`, 'Delete Selected')) {
                      for (const id of selectedIds) await window.api.tickets.remove(id);
                      toast.show(`Deleted ${selectedIds.length} ticket${selectedIds.length === 1 ? '' : 's'}.`, 'success');
                      setSelected(new Set());
                      loadTickets();
                    }
                  }
                : handleDeleteAll
            }
          >
            <span className="material-icons">delete_sweep</span>
            {hasSelection ? `Delete ${selectedIds.length}` : 'Delete all'}
          </button>
        </div>
      </footer>
      {showImport && (
        <div className="rec-overlay" onClick={() => !importing && setShowImport(false)}>
          <div className="imp-card" onClick={(e) => e.stopPropagation()}>
            <button className="rec-close" title="Cancel" onClick={() => !importing && setShowImport(false)}>
              <span className="material-icons">close</span>
            </button>
            <div className="imp-title">Import tickets</div>
            <div className="imp-sub">Paste a ticket code copied from another PC. The login, UPI and any Freecharge account travel with it.</div>
            <textarea
              className="imp-textarea"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="BINGO-TKT1:..."
              spellCheck={false}
              autoFocus
            />
            <div className="imp-actions">
              <button className="btn" onClick={() => setShowImport(false)} disabled={importing}>Cancel</button>
              <button className="btn ot-btn-open-all" onClick={handleImport} disabled={importing || !importText.trim()}>
                <span className="material-icons">{importing ? 'hourglass_empty' : 'content_paste'}</span>
                {importing ? 'Importing...' : 'Import'}
              </button>
            </div>
          </div>
        </div>
      )}
      {recState && (() => {
        const used = new Set(recState.used || []);
        const availWeb6 = WEB6_BROWSERS.filter((b) => !used.has(`web6:${b.id}`));
        const isUsed = (m) => (m === 'web6' ? availWeb6.length === 0 : used.has(m));
        const freshWeb = WEB_METHODS.filter((m) => !isUsed(m));
        const usedLabels = [];
        for (const m of ['web2', 'web3', 'web5']) {
          if (used.has(m)) usedLabels.push(METHOD_META[m].label);
        }
        for (const b of WEB6_BROWSERS) {
          if (used.has(`web6:${b.id}`)) usedLabels.push(`Web 6 (${b.name})`);
        }
        const istHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }).format(new Date()));
        const acList = hasRailOne ? [...AC_PAIRS, PAIR_RAILONE] : AC_PAIRS;
        const slList = hasRailOne ? [...SL_PAIRS, PAIR_RAILONE] : SL_PAIRS;
        const renderRow = (gate, list, active, entry, idx, adaptive) => {
          const meta = METHOD_META[entry.mkey];
          return (
            <tr className={`rec-row-${entry.pair.replace(/\D/g, '')}${active ? ' rec-tr-now' : ''}`} key={`${gate || 'n'}${entry.pair}`}>
              {!adaptive && idx === 0 && (
                <td className="rec-td-gate" rowSpan={list.length}>
                  <div className={`rec-gate${active ? ' is-now' : ''}`}>
                    <span className="rec-gate-h">{gate}</span>
                    <span className="rec-gate-ampm">AM</span>
                    <span className="rec-gate-kind">{gate === '10:00' ? 'AC' : 'SL'}</span>
                  </div>
                </td>
              )}
              <td className="rec-td-pair"><span className={`rec-pair rec-pair-${entry.pair.replace(/\D/g, '')}`}>{entry.pair}</span></td>
              <td className="rec-td-method">
                <span className="rec-method-name">{meta.label}</span>
                {entry.note && <span className="rec-note">{entry.note}</span>}
              </td>
              <td className="rec-td-browser">
                <span className="rec-chip-logos">
                  {meta.railone ? (
                    <span className="rec-app-logo rec-railone-logo"><RailOneIcon size={22} /></span>
                  ) : meta.premium ? (
                    <span className="material-icons rec-premium-logo" aria-hidden="true">workspace_premium</span>
                  ) : meta.app ? (
                    <span className="rec-app-logo"><IrctcAppIcon size={22} /></span>
                  ) : meta.web6 ? (
                    (availWeb6.length ? availWeb6 : WEB6_BROWSERS).map((b, i) => <b.Logo size={20} key={i} />)
                  ) : (
                    meta.logos.map((Logo, i) => <Logo size={meta.logos.length > 1 ? 20 : 26} key={i} />)
                  )}
                </span>
                {meta.premium && hasPremium === false ? (
                  <button type="button" className="ot-premium-upgrade rec-premium-upgrade no-drag" onClick={() => window.api.tokens.openWindow('notoken')}>
                    Upgrade to Premium
                  </button>
                ) : (
                  <span className="rec-browser-name">
                    {meta.app ? meta.browser : meta.web6 ? (availWeb6.length ? availWeb6 : WEB6_BROWSERS).map((b) => b.name).join(' · ') : meta.browser}
                  </span>
                )}
                {meta.hint && <span className="rec-app-hint">· {meta.hint}</span>}
              </td>
            </tr>
          );
        };
        return (
          <div className="rec-overlay" onClick={() => setRecState(null)}>
            <div className="rec-card" onClick={(e) => e.stopPropagation()}>
              <button className="rec-close" title="Cancel" onClick={() => setRecState(null)}><span className="material-icons">close</span></button>
              <div className="rec-head">
                <div className="rec-title">Methods Recommendation</div>
                <div className="rec-sub">Open all {acList.length} pairs at once - a <b>fresh browser</b> at each Tatkal time</div>
              </div>
              <div className="rec-body">
                {!usedLabels.length ? (
                  <table className="rec-table">
                    <thead><tr><th>Tatkal</th><th>Pair</th><th>Method</th><th>Browser</th></tr></thead>
                    <tbody>
                      {[['10:00', acList, istHour === 10], ['11:00', slList, istHour === 11]].map(([gate, list, active]) =>
                        list.map((entry, idx) => renderRow(gate, list, active, entry, idx, false)),
                      )}
                    </tbody>
                  </table>
                ) : (
                  <div className="rec-adaptive">
                    <div className="rec-used-note">
                      <span className="material-icons">check_circle</span>
                      <span>You've already used <b>{usedLabels.join(usedLabels.length > 2 ? ', ' : ' and ')}</b> today.</span>
                    </div>
                    <div className="rec-fresh-label">For your next Tatkal time, run these fresh pairs:</div>
                    <table className="rec-table">
                      <thead><tr><th>Pair</th><th>Method</th><th>Browser</th></tr></thead>
                      <tbody>
                        {[
                          ...freshWeb.slice(0, 2).map((m, i) => ({ pair: `Pair ${i + 1}`, mkey: m })),
                          PAIR_APP_LITE,
                          PAIR_APP_PREMIUM,
                          ...(hasRailOne ? [PAIR_RAILONE] : []),
                        ].map((entry) => renderRow(null, null, false, entry, 0, true))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
              <div className="rec-actions">
                <button className="btn rec-btn-ghost" onClick={() => setRecState(null)}>Cancel</button>
                <button className="btn btn-primary rec-btn-go" onClick={confirmOpen}>
                  Continue<span className="material-icons">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}
      {toast.element}
      {confirmModal.element}
    </div>
  );
}
