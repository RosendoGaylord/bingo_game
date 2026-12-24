/**
 * Reconstructed Export / Import page for Bingo Game v7.0.2.
 * Evidence: recovery/deobfuscated/dist-renderer/assets/transfer-iQ3ZTvl9.js
 * IPC contract: window.api.data.{exportCounts, export, pickImportFile, importPreview, import}, window.api.transfer.closeMe
 */

import React, { useEffect, useState } from 'react';
import { useConfirmModal } from '../components/ConfirmModal.jsx';
import { useToast } from '../components/Toast.jsx';

const MIN_PASSWORD_LEN = 4;

function CountsSummary({ counts }) {
  if (!counts) return null;
  const items = [
    ['confirmation_number', 'Tickets', counts.tickets],
    ['badge', 'IRCTC IDs', counts.irctc_ids],
    ['credit_card', 'Banks', counts.banks],
    ['lan', 'Proxies', counts.proxies],
  ];
  return (
    <div className="tr-counts">
      {items.map(([icon, label, value]) => (
        <div className="tr-count" key={label}>
          <span className="material-icons">{icon}</span>
          <b>{value}</b>
          <span className="tr-count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function ExportPane() {
  const toast = useToast();
  const [counts, setCounts] = useState(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.api.data
      .exportCounts()
      .then((res) => {
        if (res?.ok) setCounts(res.counts);
      })
      .catch(() => {});
  }, []);

  const totalItems = counts
    ? counts.tickets + counts.irctc_ids + counts.banks + counts.proxies
    : 0;

  async function handleExport() {
    if (password.length < MIN_PASSWORD_LEN) {
      toast.show(`File password must be at least ${MIN_PASSWORD_LEN} characters.`, 'error');
      return;
    }
    if (password !== confirmPassword) {
      toast.show('Passwords do not match.', 'error');
      return;
    }
    setBusy(true);
    try {
      const res = await window.api.data.export(password);
      if (res?.canceled) return;
      if (!res?.ok) {
        toast.show(res?.error || 'Export failed.', 'error');
        return;
      }
      toast.show('Exported successfully.', 'success');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      toast.show(err?.message || 'Export failed.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="tr-pane">
      <p className="tr-lead">
        Saves your tickets, IRCTC IDs, banks and proxies to one encrypted file. Booking history is
        not included.
      </p>
      <CountsSummary counts={counts} />
      <div className="tr-fields">
        <div className="field">
          <label>File password</label>
          <input
            type="password"
            className="bingo-input"
            placeholder={`At least ${MIN_PASSWORD_LEN} characters`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Confirm password</label>
          <input
            type="password"
            className="bingo-input"
            placeholder="Re-type the password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleExport();
            }}
          />
        </div>
      </div>
      <div className="tr-warn">
        <span className="material-icons">lock</span>
        <span>
          This password is <b>not stored anywhere</b>. Without it the file cannot be imported - not
          even by us. Keep it safe.
        </span>
      </div>
      <div className="tr-actions">
        <button className="btn btn-primary tr-go" disabled={busy || !totalItems} onClick={handleExport}>
          <span className="material-icons">{busy ? 'hourglass_top' : 'file_download'}</span>
          {busy ? 'Exporting...' : 'Export Data'}
        </button>
      </div>
      {toast.element}
    </div>
  );
}

function ImportPane() {
  const toast = useToast();
  const confirmModal = useConfirmModal();
  const [filePath, setFilePath] = useState('');
  const [password, setPassword] = useState('');
  const [preview, setPreview] = useState(null);
  const [mode, setMode] = useState('merge');
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    setPreview(null);
  }, [filePath, password]);

  function selectFile(candidate) {
    if (!candidate) return;
    if (!/\.bingo$/i.test(candidate)) {
      toast.show('Select a .bingo export file.', 'error');
      return;
    }
    setFilePath(candidate);
  }

  async function handleBrowse() {
    const res = await window.api.data.pickImportFile();
    if (res?.ok) selectFile(res.filePath);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    if (!file.path) {
      toast.show('Could not read the dropped file - use click-to-browse instead.', 'error');
      return;
    }
    selectFile(file.path);
  }

  async function handleUnlock() {
    if (!filePath) {
      toast.show('Select an export file first.', 'error');
      return;
    }
    if (!password) {
      toast.show('Enter the file password.', 'error');
      return;
    }
    setBusy(true);
    try {
      const res = await window.api.data.importPreview(filePath, password);
      if (!res?.ok) {
        toast.show(res?.error || 'Could not read the file.', 'error');
        return;
      }
      setPreview({ counts: res.counts, exportedAt: res.exportedAt });
      toast.show('Password accepted.', 'success');
    } finally {
      setBusy(false);
    }
  }

  async function handleImport() {
    if (!preview) {
      await handleUnlock();
      return;
    }
    if (
      mode === 'replace' &&
      !(await confirmModal.ask(
        'Replace all data? This deletes every ticket, IRCTC ID, bank and proxy in this profile, then imports the file. This cannot be undone.',
        'Replace everything',
      ))
    ) {
      return;
    }
    setBusy(true);
    try {
      const res = await window.api.data.import(filePath, password, mode);
      if (!res?.ok) {
        toast.show(res?.error || 'Import failed.', 'error');
        return;
      }
      const { added, skipped } = res.result;
      const addedCount = added.tickets + added.irctc_ids + added.banks + added.proxies;
      const skippedCount = skipped.tickets + skipped.irctc_ids + skipped.banks + skipped.proxies;
      toast.show(
        `Imported ${addedCount} item${addedCount === 1 ? '' : 's'}${skippedCount ? ` · ${skippedCount} already existed` : ''}.`,
        'success',
      );
      setPreview(null);
      setPassword('');
      setFilePath('');
    } catch (err) {
      toast.show(err?.message || 'Import failed.', 'error');
    } finally {
      setBusy(false);
    }
  }

  const fileName = filePath ? filePath.split(/[\\/]/).pop() : '';

  return (
    <div className="tr-pane">
      <p className="tr-lead">
        Import a <code>.bingo</code> file exported from another machine. You'll need the password it
        was exported with.
      </p>
      <div
        className={`tr-drop ${dragOver ? 'is-over' : ''} ${filePath ? 'has-file' : ''}`}
        onClick={handleBrowse}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <span className="material-icons">{filePath ? 'description' : 'cloud_upload'}</span>
        {filePath ? (
          <>
            <b>{fileName}</b>
            <span className="tr-drop-hint">Click to choose a different file</span>
          </>
        ) : (
          <>
            <b>Drop your .bingo file here</b>
            <span className="tr-drop-hint">or click to browse</span>
          </>
        )}
      </div>
      <div className="tr-fields">
        <div className="field">
          <label>File password</label>
          <input
            type="password"
            className="bingo-input"
            placeholder="Password used at export"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleImport();
            }}
          />
        </div>
        <div className="field">
          <label>If data already exists</label>
          <select className="bingo-input" value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="merge">Merge - add new, keep existing</option>
            <option value="replace">Replace all - wipe, then import</option>
          </select>
        </div>
      </div>
      {preview && (
        <div className="tr-preview">
          <div className="tr-preview-head">
            <span className="material-icons">lock_open</span>
            File unlocked
            {preview.exportedAt ? ` · exported ${String(preview.exportedAt).slice(0, 10)}` : ''}
          </div>
          <CountsSummary counts={preview.counts} />
        </div>
      )}
      {mode === 'replace' && (
        <div className="tr-warn tr-warn--danger">
          <span className="material-icons">warning</span>
          <span>
            <b>Replace all</b> deletes this profile's tickets, IDs, banks and proxies before
            importing. This cannot be undone.
          </span>
        </div>
      )}
      <div className="tr-actions">
        <button
          className="btn btn-primary tr-go"
          disabled={busy || !filePath || !password}
          onClick={handleImport}
        >
          <span className="material-icons">
            {busy ? 'hourglass_top' : preview ? 'file_upload' : 'lock_open'}
          </span>
          {busy ? 'Working...' : preview ? 'Import Data' : 'Unlock File'}
        </button>
      </div>
      {confirmModal.element}
      {toast.element}
    </div>
  );
}

export default function TransferPage() {
  const [tab, setTab] = useState('export');
  return (
    <div className="tr-shell">
      <header className="tr-header drag-region">
        <div className="window-brand no-drag">
          <img src="./assets/img/logo.png" alt="Bingo" />
        </div>
        <div className="tr-title">
          <span className="material-icons">swap_vert</span>Export / Import
        </div>
        <div className="tr-tabs no-drag">
          <button
            className={`tr-tab ${tab === 'export' ? 'is-active' : ''}`}
            onClick={() => setTab('export')}
          >
            Export
          </button>
          <button
            className={`tr-tab ${tab === 'import' ? 'is-active' : ''}`}
            onClick={() => setTab('import')}
          >
            Import
          </button>
        </div>
        <button
          className="tr-close no-drag"
          title="Close"
          onClick={() => window.api.transfer.closeMe()}
        >
          <span className="material-icons">close</span>
        </button>
      </header>
      <main className="tr-body">{tab === 'export' ? <ExportPane /> : <ImportPane />}</main>
    </div>
  );
}
