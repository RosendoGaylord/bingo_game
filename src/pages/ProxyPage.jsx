/**
 * Reconstructed Proxies management page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/proxy-mrYiIsn3.js
 * IPC contract: window.api.proxies.{list, onChanged, test, create, update, remove}, window.api.proxy.closeMe
 */

import React, { useEffect, useState } from 'react';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

export function emptyProxy() {
  return { host: '', port: '', username: '', password: '' };
}

export function parseProxyString(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  const parts = [];
  let rest = trimmed;
  for (let i = 0; i < 3; i++) {
    const idx = rest.indexOf(':');
    if (idx === -1) {
      parts.push(rest);
      rest = '';
      break;
    }
    parts.push(rest.slice(0, idx));
    rest = rest.slice(idx + 1);
  }
  if (rest) parts.push(rest);
  const [host = '', port = '', username = '', password = ''] = parts;
  return {
    host: host.trim(),
    port: port.trim(),
    username: username.trim(),
    password,
  };
}

export function validateProxy(proxy) {
  if (!proxy) return 'Enter proxy details.';
  if (!proxy.host) return 'Host (IP or domain) is required.';
  if (!proxy.port) return 'Port is required.';
  const port = Number(proxy.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return 'Port must be 1-65535.';
  return null;
}

export default function ProxyPage() {
  const [mode, setMode] = useState('combined');
  const [label, setLabel] = useState('');
  const [combined, setCombined] = useState('');
  const [fields, setFields] = useState(emptyProxy);
  const [busy, setBusy] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [proxies, setProxies] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [rowTest, setRowTest] = useState({});
  const toast = useToast();
  const confirmModal = useConfirmModal();

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sortIcon = (key) => (
    <span className={`px-sort-ico${sortKey === key ? ' is-active' : ''}`}>
      {sortKey === key ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}
    </span>
  );

  const loadProxies = async () => {
    try {
      setProxies(await window.api.proxies.list());
    } catch {
      toast.show('Failed to load proxies.', 'error');
    }
  };

  useEffect(() => {
    loadProxies();
    const unsub = window.api.proxies.onChanged(loadProxies);
    return () => unsub?.();
  }, []);

  const currentInput = () => (mode === 'combined' ? parseProxyString(combined) : { ...fields });

  const resetForm = () => {
    setLabel('');
    setCombined('');
    setFields(emptyProxy());
    setTestResult(null);
  };

  async function runTest({ silent = false } = {}) {
    const input = currentInput();
    const err = validateProxy(input);
    if (err) {
      if (!silent) toast.show(err, 'error');
      return { ok: false, error: err };
    }
    setBusy(true);
    setTestResult({ pending: true });
    try {
      const res = await window.api.proxies.test({ ...input, port: Number(input.port) });
      setTestResult(res);
      return res;
    } catch (e) {
      const fail = { ok: false, error: e?.message || String(e) };
      setTestResult(fail);
      return fail;
    } finally {
      setBusy(false);
    }
  }

  async function handleAdd({ requireTestPass = false } = {}) {
    const input = currentInput();
    const err = validateProxy(input);
    if (err) return toast.show(err, 'error');
    if (requireTestPass) {
      const res = await runTest({ silent: true });
      if (!res.ok) {
        toast.show(`Test failed: ${res.error || 'Unknown error'}`, 'error');
        return;
      }
    }
    setBusy(true);
    try {
      const port = Number(input.port);
      const name = label.trim();
      await window.api.proxies.create({
        host: input.host,
        port,
        username: input.username || null,
        password: input.password || null,
        label: name || `${input.host}:${port}`,
      });
      toast.show('Proxy added.', 'success');
      resetForm();
    } catch (e) {
      toast.show(`Save failed: ${e?.message || e}`, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(item) {
    if (await confirmModal.ask(`Delete proxy ${item.host}:${item.port}?`)) {
      await window.api.proxies.remove(item.id);
      toast.show('Deleted.', 'success');
    }
  }

  function startEdit(item) {
    setEditingId(item.id);
    setMode('separate');
    setLabel(item.label && item.label !== `${item.host}:${item.port}` ? item.label : '');
    setFields({
      host: item.host || '',
      port: String(item.port || ''),
      username: item.username || '',
      password: item.password || '',
    });
    setTestResult(null);
  }

  function cancelEdit() {
    setEditingId(null);
    resetForm();
  }

  async function handleUpdate() {
    const input = currentInput();
    const err = validateProxy(input);
    if (err) return toast.show(err, 'error');
    setBusy(true);
    try {
      const port = Number(input.port);
      await window.api.proxies.update(editingId, {
        host: input.host,
        port,
        username: input.username || null,
        password: input.password || null,
        label: label.trim() || `${input.host}:${port}`,
      });
      toast.show('Proxy updated.', 'success');
      cancelEdit();
    } catch (e) {
      toast.show(`Update failed: ${e?.message || e}`, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function testRow(item) {
    setRowTest((prev) => ({ ...prev, [item.id]: 'pending' }));
    try {
      const res = await window.api.proxies.test({
        host: item.host,
        port: Number(item.port),
        username: item.username || '',
        password: item.password || '',
      });
      setRowTest((prev) => ({ ...prev, [item.id]: res }));
      toast.show(
        res.ok
          ? `${item.host}:${item.port} is reachable`
          : `Test failed: ${res.error || 'unreachable'}`,
        res.ok ? 'success' : 'error',
      );
    } catch (e) {
      setRowTest((prev) => ({
        ...prev,
        [item.id]: { ok: false, error: e?.message || String(e) },
      }));
    }
  }

  const sorted = sortKey
    ? [...proxies].sort((a, b) => {
        let cmp;
        if (sortKey === 'port') {
          cmp = (Number(a.port) || 0) - (Number(b.port) || 0);
        } else {
          const field = sortKey === 'name' ? 'label' : sortKey;
          cmp = String(a[field] || '').localeCompare(String(b[field] || ''), undefined, {
            sensitivity: 'base',
          });
        }
        return sortDir === 'asc' ? cmp : -cmp;
      })
    : proxies;

  return (
    <div className="px-shell">
      <header className="px-header drag-region">
        <div className="window-brand no-drag">
          <img src="./assets/img/logo.png" alt="Bingo" />
        </div>
        <div className="px-title">
          <span className="material-icons">lan</span>Proxies
        </div>
        <div className="px-mode-tabs no-drag">
          <button
            className={`px-mode-tab${mode === 'combined' ? ' is-active' : ''}`}
            onClick={() => setMode('combined')}
          >
            Combined
          </button>
          <button
            className={`px-mode-tab${mode === 'separate' ? ' is-active' : ''}`}
            onClick={() => setMode('separate')}
          >
            Separate
          </button>
        </div>
        <button
          className="px-close no-drag"
          title="Close"
          onClick={() => window.api.proxy.closeMe()}
        >
          <span className="material-icons">close</span>
        </button>
      </header>
      <section className="px-add">
        <div className="field px-name-field">
          <label>
            Name <span className="px-helper-inline">(optional - shown in the Mini IP dropdown)</span>
          </label>
          <input
            className="bingo-input"
            autoComplete="off"
            placeholder="e.g. Mumbai-1, Datacenter EU, ..."
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>
        {mode === 'combined' ? (
          <div className="field">
            <label>Proxy string</label>
            <input
              className="bingo-input px-combined"
              autoComplete="off"
              spellCheck={false}
              placeholder="ip:port  or  ip:port:username:password"
              value={combined}
              onChange={(e) => {
                setCombined(e.target.value);
                setTestResult(null);
              }}
            />
            <p className="px-helper">
              Username and password are optional. The first three colons split the fields; anything
              after stays in the password.
            </p>
          </div>
        ) : (
          <div className="px-form-grid">
            <div className="field">
              <label>IP / Host</label>
              <input
                className="bingo-input"
                autoComplete="off"
                placeholder="123.45.67.89"
                value={fields.host}
                onChange={(e) => {
                  setFields((prev) => ({ ...prev, host: e.target.value }));
                  setTestResult(null);
                }}
              />
            </div>
            <div className="field">
              <label>Port</label>
              <input
                className="bingo-input"
                autoComplete="off"
                inputMode="numeric"
                placeholder="8080"
                value={fields.port}
                onChange={(e) => {
                  setFields((prev) => ({ ...prev, port: e.target.value }));
                  setTestResult(null);
                }}
              />
            </div>
            <div className="field">
              <label>Username (optional)</label>
              <input
                className="bingo-input"
                autoComplete="off"
                placeholder="user"
                value={fields.username}
                onChange={(e) => {
                  setFields((prev) => ({ ...prev, username: e.target.value }));
                  setTestResult(null);
                }}
              />
            </div>
            <div className="field">
              <label>Password (optional)</label>
              <div className="px-secret-wrap">
                <input
                  className="bingo-input"
                  autoComplete="off"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={fields.password}
                  onChange={(e) => {
                    setFields((prev) => ({ ...prev, password: e.target.value }));
                    setTestResult(null);
                  }}
                />
                <button
                  type="button"
                  className="px-secret-toggle"
                  tabIndex={-1}
                  title={showPassword ? 'Hide' : 'Show'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  <span className="material-icons">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
        <div className="px-form-row-bottom">
          <div className="px-test-status">
            {testResult?.pending && (
              <span className="px-test-pending">
                <span className="material-icons spinning">autorenew</span> Testing...
              </span>
            )}
            {testResult && !testResult.pending && testResult.ok && (
              <span className="px-test-ok">
                <span className="material-icons">check_circle</span> Proxy is reachable
              </span>
            )}
            {testResult && !testResult.pending && testResult.ok === false && (
              <span className="px-test-fail">
                <span className="material-icons">error_outline</span> {testResult.error}
              </span>
            )}
          </div>
          <div className="px-buttons">
            <button className="btn btn-secondary" disabled={busy} onClick={() => runTest()}>
              <span className="material-icons">network_check</span>Test
            </button>
            {editingId ? (
              <>
                <button className="btn btn-primary" disabled={busy} onClick={handleUpdate}>
                  <span className="material-icons">save</span>Update
                </button>
                <button className="btn btn-secondary" disabled={busy} onClick={cancelEdit}>
                  <span className="material-icons">close</span>Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-secondary"
                  disabled={busy}
                  onClick={() => handleAdd({ requireTestPass: false })}
                >
                  <span className="material-icons">add</span>Add
                </button>
                <button
                  className="btn btn-primary"
                  disabled={busy}
                  onClick={() => handleAdd({ requireTestPass: true })}
                >
                  <span className="material-icons">verified</span>Test &amp; Add
                </button>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="px-list-wrap">
        <div className="px-list-head">
          <span className="px-list-title">
            All proxies <span className="px-count">{proxies.length}</span>
          </span>
        </div>
        <div className="px-row px-row-head">
          <div>#</div>
          <div className="px-th-sort" onClick={() => toggleSort('name')}>Name{sortIcon('name')}</div>
          <div className="px-th-sort" onClick={() => toggleSort('host')}>Host{sortIcon('host')}</div>
          <div className="px-th-sort" onClick={() => toggleSort('port')}>Port{sortIcon('port')}</div>
          <div className="px-th-sort" onClick={() => toggleSort('username')}>Username{sortIcon('username')}</div>
          <div />
        </div>
        <div className="px-rows">
          {proxies.length === 0 ? (
            <div className="px-empty">No proxies yet. Add one above to begin.</div>
          ) : (
            sorted.map((item, idx) => {
              const hasName = item.label && item.label !== `${item.host}:${item.port}`;
              const status = rowTest[item.id];
              return (
                <div className="px-row" key={item.id}>
                  <div className="px-col-sno">{idx + 1}</div>
                  <div className="px-col-name" title={item.label || ''}>
                    {hasName ? item.label : <span className="px-no-name">-</span>}
                  </div>
                  <div className="px-col-host" title={item.host}>{item.host}</div>
                  <div className="px-col-port">{item.port}</div>
                  <div className="px-col-user">{item.username || '-'}</div>
                  <div className="px-col-actions">
                    {status === 'pending' ? (
                      <span className="material-icons spinning" title="Testing…">autorenew</span>
                    ) : status ? (
                      <span
                        className="material-icons"
                        title={status.ok ? 'Reachable' : status.error || 'Unreachable'}
                        style={{ color: status.ok ? '#22a559' : '#d64545' }}
                      >
                        {status.ok ? 'check_circle' : 'error_outline'}
                      </span>
                    ) : null}
                    <button className="px-icon-btn" title="Test this proxy" onClick={() => testRow(item)}>
                      <span className="material-icons">network_check</span>
                    </button>
                    <button className="px-icon-btn" title="Edit" onClick={() => startEdit(item)}>
                      <span className="material-icons">edit</span>
                    </button>
                    <button className="px-icon-btn is-danger" title="Delete" onClick={() => handleDelete(item)}>
                      <span className="material-icons">delete</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
      {toast.element}
      {confirmModal.element}
    </div>
  );
}
