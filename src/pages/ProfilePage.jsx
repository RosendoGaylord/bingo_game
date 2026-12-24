/**
 * Reconstructed IRCTC Accounts (Profile) page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/profile-H13IExZy.js
 * IPC contract: window.api.irctc.{list, onChanged, create, update, remove, removeMany, removeInactive, verify, verifyAndAdd, bulkImport}, window.api.history.{countsByIrctcId, open}, window.api.profile.closeMe
 */

import React, { useEffect, useState } from 'react';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

const VERIFY_BADGES = {
  verified: { cls: 'ok', icon: 'check_circle', label: 'Verified' },
  unverified: { cls: 'no', icon: 'cancel', label: 'Not verified' },
  error: { cls: 'err', icon: 'help', label: 'Check failed' },
};

function formatCheckedAt(raw) {
  if (!raw) return '';
  const d = new Date(String(raw).replace(' ', 'T') + 'Z');
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString();
}

export default function ProfilePage() {
  const [tab, setTab] = useState('single');
  const [accounts, setAccounts] = useState([]);
  const [bookingCounts, setBookingCounts] = useState({});
  const [search, setSearch] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [importing, setImporting] = useState(false);
  const [verifyingNew, setVerifyingNew] = useState(false);
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [verifyingIds, setVerifyingIds] = useState(() => new Set());
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const toast = useToast();
  const confirmModal = useConfirmModal();

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortIcon = (key) => (
    <span className={`pf-sort-ico${sortKey === key ? ' is-active' : ''}`}>
      {sortKey === key ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}
    </span>
  );

  const loadAccounts = async () => {
    try {
      const list = await window.api.irctc.list();
      setAccounts(list);
      const validIds = new Set(list.map((a) => a.id));
      setSelectedIds((prev) => new Set([...prev].filter((id) => validIds.has(id))));
    } catch {
      toast.show('Failed to load accounts.', 'error');
    }
  };

  const loadCounts = async () => {
    try {
      setBookingCounts(await window.api.history.countsByIrctcId());
    } catch {}
  };

  useEffect(() => {
    loadAccounts();
    loadCounts();
    const unsub = window.api.irctc.onChanged(loadAccounts);
    return () => unsub?.();
  }, []);

  const resetForm = () => {
    setUsername('');
    setPassword('');
    setEditingId(null);
  };

  const startEdit = (acc) => {
    setEditingId(acc.id);
    setUsername(acc.username || '');
    setPassword(acc.password || '');
    setTab('single');
  };

  async function handleSave() {
    if (!username.trim()) return toast.show('Username is required.', 'error');
    if (!password) return toast.show('Password is required.', 'error');
    setSaving(true);
    try {
      const payload = { username: username.trim(), password };
      if (editingId) {
        await window.api.irctc.update(editingId, payload);
        toast.show(`Updated ${payload.username}`, 'success');
      } else {
        await window.api.irctc.create(payload);
        toast.show(`Added ${payload.username}`, 'success');
      }
      resetForm();
    } catch (err) {
      const msg = err?.message || String(err);
      toast.show(/UNIQUE constraint/i.test(msg) ? 'That username already exists.' : `Save failed: ${msg}`, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(acc) {
    if (await confirmModal.ask(`Delete account "${acc.username}"?`)) {
      await window.api.irctc.remove(acc.id);
      if (editingId === acc.id) resetForm();
      toast.show(`Deleted ${acc.username}`, 'success');
    }
  }

  async function handleToggleActive(acc) {
    await window.api.irctc.update(acc.id, { is_active: +!acc.is_active });
  }

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = (ids, checked) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)));
      return next;
    });
  };

  async function handleVerify(acc) {
    if (verifyingIds.has(acc.id)) return;
    setVerifyingIds((prev) => new Set(prev).add(acc.id));
    try {
      const res = await window.api.irctc.verify(acc.id);
      if (res.stopped) toast.show('Verification stopped.', '');
      else if (res.ok && res.verified) toast.show(`${acc.username} is verified`, 'success');
      else if (res.verifyId) toast.show(`${acc.username} is not verified - disabled`, 'error');
      else toast.show(`Could not verify ${acc.username}: ${res.error || 'failed'}`, 'error');
    } catch (err) {
      toast.show(`Verify failed: ${err?.message || err}`, 'error');
    } finally {
      setVerifyingIds((prev) => {
        const next = new Set(prev);
        next.delete(acc.id);
        return next;
      });
    }
  }

  async function handleDeleteSelected() {
    const ids = [...selectedIds];
    if (!ids.length || !(await confirmModal.ask(`Delete ${ids.length} selected account${ids.length > 1 ? 's' : ''}?`))) {
      return;
    }
    const deleted = await window.api.irctc.removeMany(ids);
    setSelectedIds(new Set());
    if (editingId && ids.includes(editingId)) resetForm();
    toast.show(`Deleted ${deleted} account${deleted === 1 ? '' : 's'}`, 'success');
  }

  async function handleDeleteInactive() {
    const count = accounts.filter((a) => !a.is_active).length;
    if (!count) return toast.show('No inactive accounts to delete.', '');
    if (!(await confirmModal.ask(`Delete all ${count} inactive account${count > 1 ? 's' : ''}?`))) return;
    const deleted = await window.api.irctc.removeInactive();
    toast.show(`Deleted ${deleted} inactive account${deleted === 1 ? '' : 's'}`, 'success');
  }

  async function handleVerifyAndAdd() {
    if (!username.trim()) return toast.show('Username is required.', 'error');
    if (!password) return toast.show('Password is required.', 'error');
    setVerifyingNew(true);
    try {
      const res = await window.api.irctc.verifyAndAdd({ username: username.trim(), password });
      if (res.stopped) toast.show('Verification stopped - not added.', '');
      else if (res.ok && res.verified) {
        toast.show(`Verified and added ${username.trim()}`, 'success');
        resetForm();
      } else {
        toast.show(res.error || 'Verification failed - not added.', 'error');
      }
    } catch (err) {
      toast.show(`Verify failed: ${err?.message || err}`, 'error');
    } finally {
      setVerifyingNew(false);
    }
  }

  async function handleBulkImport() {
    if (!bulkText.trim()) return toast.show('Paste at least one line.', 'error');
    setImporting(true);
    try {
      const { added, skipped } = await window.api.irctc.bulkImport(bulkText);
      toast.show(`Added ${added}, skipped ${skipped}`, added > 0 ? 'success' : '');
      if (added > 0) setBulkText('');
    } catch (err) {
      toast.show(`Import failed: ${err?.message || err}`, 'error');
    } finally {
      setImporting(false);
    }
  }

  const filtered = search.trim()
    ? accounts.filter((a) => a.username.toLowerCase().includes(search.toLowerCase()))
    : accounts;

  const visible = sortKey
    ? [...filtered].sort((a, b) => {
        const cmp =
          sortKey === 'username'
            ? String(a.username || '').localeCompare(String(b.username || ''), undefined, { sensitivity: 'base' })
            : sortKey === 'bookings'
              ? (bookingCounts[a.id] || 0) - (bookingCounts[b.id] || 0)
              : Number(!!a.is_active) - Number(!!b.is_active);
        return sortDir === 'asc' ? cmp : -cmp;
      })
    : filtered;

  const inactiveCount = accounts.filter((a) => !a.is_active).length;
  const visibleIds = visible.map((a) => a.id);
  const allSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));
  const someSelected = visibleIds.some((id) => selectedIds.has(id));

  const renderVerifyBadge = (acc) => {
    if (verifyingIds.has(acc.id)) {
      return (
        <span className="pf-badge pf-badge-checking" title="Checking...">
          <span className="material-icons">hourglass_empty</span>Checking
        </span>
      );
    }
    const badge = VERIFY_BADGES[acc.verified_status];
    if (badge) {
      return (
        <span
          className={`pf-badge pf-badge-${badge.cls}`}
          title={acc.verified_at ? `${badge.label} - checked ${formatCheckedAt(acc.verified_at)}` : badge.label}
        >
          <span className="material-icons">{badge.icon}</span>
          {badge.label}
        </span>
      );
    }
    return <span className="pf-badge pf-badge-none" title="Not checked yet">Not checked</span>;
  };

  return (
    <div className="pf-shell">
      <header className="pf-header drag-region">
        <div className="window-brand no-drag">
          <img src="./assets/img/logo.png" alt="Bingo" />
        </div>
        <div className="pf-title">
          <span className="material-icons">badge</span>IRCTC Accounts
        </div>
        <div className="pf-tabs no-drag">
          <button className={`pf-tab${tab === 'single' ? ' is-active' : ''}`} onClick={() => setTab('single')}>
            Single
          </button>
          <button className={`pf-tab${tab === 'bulk' ? ' is-active' : ''}`} onClick={() => setTab('bulk')}>
            Bulk import
          </button>
        </div>
        <button className="pf-close no-drag" title="Close" onClick={() => window.api.profile.closeMe()}>
          <span className="material-icons">close</span>
        </button>
      </header>
      <section className="pf-add">
        {tab === 'single' ? (
          <div className="pf-form-row">
            <div className="field">
              <label>IRCTC Username</label>
              <input
                className="bingo-input"
                autoComplete="off"
                spellCheck={false}
                placeholder="myaccount99"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="field">
              <label>Password</label>
              <div className="pf-password-wrap">
                <input
                  className="bingo-input"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="off"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="pf-pw-toggle"
                  tabIndex={-1}
                  title={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  <span className="material-icons">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>
            <div className="pf-add-actions">
              <button className="btn btn-primary pf-add-btn" disabled={saving || verifyingNew} onClick={handleSave}>
                <span className="material-icons">{editingId ? 'save' : 'add'}</span>
                {editingId ? 'Update account' : 'Add account'}
              </button>
              {!editingId && (
                <button
                  className="btn btn-secondary pf-add-btn"
                  disabled={saving || verifyingNew}
                  onClick={handleVerifyAndAdd}
                >
                  <span className="material-icons">{verifyingNew ? 'hourglass_empty' : 'verified_user'}</span>
                  {verifyingNew ? 'Verifying...' : 'Verify & add'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <p className="pf-bulk-intro">
              Paste accounts, one per line. Use <code>username:password</code> or <code>username,password</code>.
            </p>
            <textarea
              className="pf-bulk"
              placeholder={'account1:pass1\naccount2:pass2\naccount3,pass3'}
              spellCheck={false}
              autoComplete="off"
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
            />
            <div className="pf-form-actions">
              <span className="pf-hint">Bad lines are skipped. Existing usernames stay unchanged.</span>
              <button className="btn btn-primary" disabled={importing} onClick={handleBulkImport}>
                <span className="material-icons">upload</span>Import
              </button>
            </div>
          </>
        )}
      </section>
      <section className="pf-list-wrap">
        <div className="pf-list-head">
          <div className="pf-head-left">
            <span className="pf-list-title">
              All accounts <span className="pf-count">{accounts.length}</span>
            </span>
            <button className="btn btn-danger pf-bulk-btn" disabled={selectedIds.size === 0} onClick={handleDeleteSelected}>
              <span className="material-icons">delete_sweep</span>
              Delete selected{selectedIds.size ? ` (${selectedIds.size})` : ''}
            </button>
            <button className="btn btn-ghost pf-bulk-btn" disabled={inactiveCount === 0} onClick={handleDeleteInactive}>
              <span className="material-icons">person_off</span>
              Delete inactive{inactiveCount ? ` (${inactiveCount})` : ''}
            </button>
          </div>
          <input
            className="pf-search"
            placeholder="Search username..."
            autoComplete="off"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="pf-row pf-row-head">
          <div className="pf-col-check">
            <input
              type="checkbox"
              className="pf-check"
              aria-label="Select all"
              ref={(el) => {
                if (el) el.indeterminate = someSelected && !allSelected;
              }}
              checked={allSelected}
              onChange={(e) => toggleSelectAll(visibleIds, e.target.checked)}
            />
          </div>
          <div>#</div>
          <div className="pf-th-sort" onClick={() => toggleSort('username')}>Username{sortIcon('username')}</div>
          <div className="pf-th-sort" onClick={() => toggleSort('bookings')}>Bookings{sortIcon('bookings')}</div>
          <div>Verified</div>
          <div className="pf-th-sort" onClick={() => toggleSort('active')}>Active{sortIcon('active')}</div>
          <div />
        </div>
        <div className="pf-rows">
          {filtered.length === 0 ? (
            <div className="pf-empty">
              {accounts.length ? 'No accounts match your search.' : 'No accounts yet. Add one above to begin.'}
            </div>
          ) : (
            visible.map((acc, idx) => (
              <div className={`pf-row${selectedIds.has(acc.id) ? ' is-selected' : ''}`} key={acc.id}>
                <div className="pf-col-check">
                  <input
                    type="checkbox"
                    className="pf-check"
                    aria-label={`Select ${acc.username}`}
                    checked={selectedIds.has(acc.id)}
                    onChange={() => toggleSelect(acc.id)}
                  />
                </div>
                <div className="pf-col-sno">{idx + 1}</div>
                <div className="pf-col-username" title={acc.username}>{acc.username}</div>
                <div className="pf-col-bookings">
                  <button
                    className="pf-booking-count"
                    title="View this account's booking history"
                    onClick={() => window.api.history.open({ irctcId: acc.id, username: acc.username })}
                  >
                    <span className="material-icons">receipt_long</span>
                    {bookingCounts[acc.id] || 0}
                  </button>
                </div>
                <div className="pf-col-verify">
                  {renderVerifyBadge(acc)}
                  <button
                    className="pf-icon-btn"
                    title="Check if this IRCTC ID is verified"
                    disabled={verifyingIds.has(acc.id)}
                    onClick={() => handleVerify(acc)}
                  >
                    <span className="material-icons">fact_check</span>
                  </button>
                </div>
                <div className="pf-col-active">
                  <button
                    className={`pf-toggle${acc.is_active ? ' is-on' : ''}`}
                    aria-pressed={acc.is_active ? 'true' : 'false'}
                    title={acc.is_active ? 'Active - click to disable' : 'Inactive - click to enable'}
                    onClick={() => handleToggleActive(acc)}
                  />
                </div>
                <div className="pf-col-actions">
                  <button className="pf-icon-btn" title="Edit" onClick={() => startEdit(acc)}>
                    <span className="material-icons">edit</span>
                  </button>
                  <button className="pf-icon-btn is-danger" title="Delete" onClick={() => handleDelete(acc)}>
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
      {toast.element}
      {confirmModal.element}
    </div>
  );
}
